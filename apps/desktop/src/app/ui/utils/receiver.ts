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
    readonly icon: string;
    readonly type: 'consumer' | 'work';
}

export function getReceiverContactTypeIconInfo(
    receiver: ContactReceiverData,
): ContactTypeIconInfo | undefined {
    switch (receiver.badge) {
        case 'contact-consumer':
            return {icon: 'threema_consumer_contact', type: 'consumer'};
        case 'contact-work':
            return {icon: 'threema_work_contact', type: 'work'};
        default:
            return undefined;
    }
}
