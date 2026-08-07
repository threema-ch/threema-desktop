/**
 * Convert screenshot data into a format that can be consumed directly by Desktop.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'process';

const OWN_IDENTITY_TOKEN = 'me';

function printUsage() {
    const [node, script] = process.argv;
    console.info(`Usage: ${node} ${script} <path-to-screenshots-dir>`);
}

/**
 * Convert the conversation messages of a contact or group into the format expected by Desktop.
 *
 * @param {any[]} messages The raw conversation messages to convert.
 * @param {string} currentDir The directory containing the message's referenced media files.
 * @param {'contact' | 'group'} conversationType The type of conversation the messages belong to.
 * @param {string} senderIdentity The identity to use as the sender of any reactions.
 * @returns {any[]} The converted conversation messages.
 * @throws {Error} If an image message's content does not reference a `.jpg` file, or if a
 *   message has an unsupported reaction state.
 */
function convertConversationMessages(messages, currentDir, conversationType, senderIdentity) {
    const converted = [];

    for (const message of messages) {
        const convertedMessage = {
            minutesAgo: -message.date,
            type: message.type,
            direction: message.out ? 'OUTGOING' : 'INCOMING',
        };

        if (message.messageId !== undefined) {
            convertedMessage.messageId = message.messageId;
        }

        if (conversationType === 'group' && convertedMessage.direction === 'INCOMING') {
            convertedMessage.identity = message.identity;
        }

        if (message.state !== undefined) {
            convertedMessage.reactions = [{}];
            if (message.state === 'USERACK') {
                convertedMessage.reactions[0].reaction = 'ACKNOWLEDGE';
            } else if (message.state === 'USERDEC') {
                convertedMessage.reactions[0].reaction = 'DECLINE';
            } else {
                throw new Error(`Unsupported message state: ${message.state}`);
            }
            convertedMessage.reactions[0].senderIdentity = senderIdentity;
        }
        if (convertedMessage.type === 'IMAGE') {
            if (!message.content.default.endsWith('.jpg')) {
                throw new Error(
                    `Expected image content to end with '.jpg': ${message.content.default}`,
                );
            }
            const mediaType = 'image/jpeg';
            const image = fs.readFileSync(path.join(currentDir, message.content.default));
            convertedMessage.content = {
                imageBytes: image.toString('base64'),
                mediaType,
            };
            if (message.caption !== undefined) {
                convertedMessage.content.caption = message.caption;
            }
        } else if (convertedMessage.type === 'FILE') {
            const file = fs.readFileSync(path.join(currentDir, message.content.default));
            convertedMessage.content = {
                fileName: message.content.default,
                fileBytes: file.toString('base64'),
                mediaType: message['mime-type'],
            };
        } else if (convertedMessage.type === 'AUDIO') {
            const audio = fs.readFileSync(path.join(currentDir, message.content.default));
            convertedMessage.content = {
                audioBytes: audio.toString('base64'),
            };
        } else if (convertedMessage.type === 'LOCATION') {
            convertedMessage.content = {
                lat: message.content.default[0],
                lon: message.content.default[1],
                description: message.content.default[3],
            };
        } else if (message.content !== undefined) {
            convertedMessage.content = message.content;
            if (message.contentQuoteV2 !== undefined) {
                convertedMessage.contentQuoteV2 = message.contentQuoteV2;
            }
        }

        if (convertedMessage.direction === 'INCOMING') {
            convertedMessage.isRead = message.read ?? true;
        }

        converted.push(convertedMessage);
    }

    return converted;
}

/**
 * Convert the contacts of the screenshot data into the format expected by Desktop.
 *
 * @param {Record<string, any>} contacts The raw contacts, keyed by identity.
 * @param {string} currentDir The directory containing the contacts' referenced media files.
 * @returns {any[]} The converted contacts.
 * @throws {Error} If a contact's public key does not have a length of 64.
 */
function convertContacts(contacts, currentDir) {
    const converted = [];
    for (const [identity, data] of Object.entries(contacts)) {
        // Basic data
        const contact = {
            identity,
            publicKey: data.pk,
            name: Object.fromEntries(
                Object.entries(data.name).map(([language, [first, last]]) => [
                    language,
                    {first, last},
                ]),
            ),
            // Note: Desktop uses 0-2, not 1-3
            verificationLevel: (data.verification ?? 1) - 1,
            acquaintanceLevel: data.hidden === true ? 'GROUP_OR_DELETED' : 'DIRECT',
            identityType: data.isWork === true ? 'WORK' : 'REGULAR',
        };
        if (contact.publicKey.length !== 64) {
            throw new Error(`Expected public key of ${identity} to have a length of 64`);
        }

        // Inline avatar
        if (data.avatar !== undefined) {
            const avatar = fs.readFileSync(path.join(currentDir, data.avatar.default));
            contact.avatar = avatar.toString('base64');
        }

        // Conversation messages
        contact.conversation = convertConversationMessages(
            data.conversation ?? [],
            currentDir,
            'contact',
            identity,
        );

        converted.push(contact);
    }
    return converted;
}

/**
 * Convert the groups of the screenshot data into the format expected by Desktop.
 *
 * @param {any[]} groups The raw groups to convert.
 * @param {string} currentDir The directory containing the groups' referenced media files.
 * @param {string[]} contactListIdentities The identities of all known contacts, used to validate
 *   group members and creators.
 * @param {string} ownIdentity The identity of the own user.
 * @returns {any[]} The converted groups.
 * @throws {Error} If a group's member or creator is not in the contact list.
 */
function convertGroups(groups, currentDir, contactListIdentities, ownIdentity) {
    const converted = [];
    for (const data of groups) {
        // Validate members
        for (const member of data.members) {
            if (!contactListIdentities.includes(member) && member !== ownIdentity) {
                throw new Error(
                    `Group "${data.name.default}" contains member ${member} who is not in the contact list`,
                );
            }
        }
        if (!contactListIdentities.includes(data.creator) && data.creator !== ownIdentity) {
            throw new Error(
                `Group "${data.name.default}" has creator ${data.creator} who is not in the contact list`,
            );
        }

        // Basic data
        const group = {
            id: data.id,
            creator: [ownIdentity, '$'].includes(data.creator) ? OWN_IDENTITY_TOKEN : data.creator,
            name: data.name,
            members: data.members.filter(
                (/** @type {string} */ id) => ![ownIdentity, '$'].includes(id),
            ),
            createdMinutesAgo: -data.created_at,
        };

        // Inline avatar
        if (data.avatar !== undefined) {
            const avatar = fs.readFileSync(path.join(currentDir, data.avatar.default));
            group.avatar = avatar.toString('base64');
        }

        // Conversation messages
        group.conversation = convertConversationMessages(
            data.conversation ?? [],
            currentDir,
            'group',
            ownIdentity,
        );

        converted.push(group);
    }
    return converted;
}

/**
 * Convert the screenshot data of a single build variant and write it to disk.
 *
 * @param {'work' | 'consumer' | 'onprem'} variant The build variant to convert the data for.
 * @param {string} screenshotsDir The directory containing the raw screenshot data.
 * @param {string} rootDir The root directory of the desktop app, used to determine where to write
 *   the converted data.
 */
function convert(variant, screenshotsDir, rootDir) {
    // Read JSON
    const dataDir = path.join(screenshotsDir, 'chat_data', variant);
    const chatData = JSON.parse(fs.readFileSync(path.join(dataDir, 'data.json'), 'utf-8'));

    // Determine own identity
    const ownIdentity = chatData.myIdentity;
    const ownProfilePicture = fs.readFileSync(path.join(dataDir, 'me.jpg')).toString('base64');

    // Prepare output JSON
    const contacts = convertContacts(chatData.contacts, dataDir);
    const contactListIdentities = contacts.map((contact) => contact.identity);
    const groups = convertGroups(chatData.groups, dataDir, contactListIdentities, ownIdentity);
    const out = {
        profile: {
            identity: ownIdentity,
            nickname: chatData.nickname,
            profilePicture: ownProfilePicture,
        },
        contacts,
        groups,
    };

    // Write converted JSON
    console.info(`Writing ${variant} data`);
    fs.writeFileSync(
        path.join(rootDir, 'src', 'common', 'dom', 'debug', `screenshot-data-${variant}.json`),
        `${JSON.stringify(out, undefined, 2)}\n`,
    );
}

function main() {
    // Parse args
    const screenshotsDir = process.argv[2];
    if (screenshotsDir === undefined) {
        printUsage();
        process.exit(1);
    }
    const rootDir = path.resolve(import.meta.dirname, '..');
    console.info(rootDir);
    convert('work', screenshotsDir, rootDir);
    convert('consumer', screenshotsDir, rootDir);
    console.info('Done!');
}

main();
