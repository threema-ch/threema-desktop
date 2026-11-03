import type {I18nType} from '~/app/ui/i18n-types';
import {unreachable} from '~/common/utils/assert';
import type {AnyReceiverDataOrSelf, ContactReceiverData} from '~/common/viewmodel/utils/receiver';

/**
 * Determine whether or not a receiver is a notes group.
 */
export function isNotesGroup(receiver: AnyReceiverDataOrSelf): boolean {
    return (
        receiver.type === 'group' &&
        !receiver.isLeft &&
        receiver.creator.type === 'self' &&
        receiver.members.length === 0
    );
}

export interface ContactTypeIconInfo {
    /** Translated description of the contact type, e.g. to use as the icon's accessible label. */
    readonly description: string;
    readonly icon: string;
    readonly type: 'consumer' | 'work';
}

/**
 * Returns the icon (along with its description) which represents the contact type (i.e., whether
 * the contact uses the consumer or the work app) of the given contact, or `undefined` if the contact
 * has no contact type badge.
 */
export function getReceiverContactTypeIconInfo(
    receiver: ContactReceiverData,
    i18n: I18nType,
): ContactTypeIconInfo | undefined {
    switch (receiver.badge) {
        case 'contact-consumer':
            return {
                description: i18n.t(
                    'contacts.hint--badge-consumer',
                    'This contact uses {shortAppName}’s consumer version.',
                    {
                        shortAppName: import.meta.env.SHORT_APP_NAME,
                    },
                ),
                icon: 'threema_consumer_contact',
                type: 'consumer',
            };

        case 'contact-work':
            return {
                description: i18n.t(
                    'contacts.hint--badge-work',
                    'This contact uses the business app {fullAppName}.',
                    {
                        fullAppName: import.meta.env.APP_NAME,
                    },
                ),
                icon: 'threema_work_contact',
                type: 'work',
            };

        case undefined:
            return undefined;

        default:
            return unreachable(receiver.badge);
    }
}
