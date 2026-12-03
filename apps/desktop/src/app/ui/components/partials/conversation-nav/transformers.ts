import type {u53} from '@threema/ts-utils/integer/u53';
import {tag} from '@threema/ts-utils/meta/newtype';

import type {
    ContextMenuItemHandlerProps,
    ConversationPreviewListId,
} from '~/app/ui/components/partials/conversation-nav/types';
import type {ConversationPreviewListProps} from '~/app/ui/components/partials/conversation-preview-list/props';
import {transformMessageSenderProps} from '~/app/ui/utils/sender';
import {ConversationCategory, ConversationVisibility} from '~/common/enum';
import {conversationCompareFn} from '~/common/model/utils/conversation';
import {unreachable} from '~/common/utils/assert';
import type {Remote} from '~/common/utils/endpoint';
import type {IQueryableStore} from '~/common/utils/store';
import {derive} from '~/common/utils/store/derived-store';
import type {RemoteSetStore} from '~/common/utils/store/set-store';
import type {ConversationListItemViewModelBundle} from '~/common/viewmodel/conversation/list/item';

/**
 * Transforms the `SetStore` of {@link ConversationListItemViewModelBundle}s, which is sent by the
 * ViewModel, to a new store compatible with the shape of props expected by
 * `ConversationPreviewList` component.
 */
export function conversationListItemSetStoreToConversationPreviewListPropsStore(
    conversationListItemSetStore: RemoteSetStore<Remote<ConversationListItemViewModelBundle>>,
): IQueryableStore<Pick<ConversationPreviewListProps<ContextMenuItemHandlerProps>, 'items'>> {
    // Cache the item store of each conversation, so that it is not recreated (and therefore
    // resubscribed by rendered items) each time the list is derived again. Note: The values of a
    // `RemoteSetStore` keep their identity for as long as they are part of the set.
    const itemStores = new WeakMap<
        Remote<ConversationListItemViewModelBundle>,
        ConversationPreviewListItemStore
    >();
    function getItemStore(
        viewModelBundle: Remote<ConversationListItemViewModelBundle>,
    ): ConversationPreviewListItemStore {
        let itemStore = itemStores.get(viewModelBundle);
        if (itemStore === undefined) {
            itemStore = createItemStore(viewModelBundle);
            itemStores.set(viewModelBundle, itemStore);
        }
        return itemStore;
    }

    return derive(
        [conversationListItemSetStore],
        ([{currentValue: conversationListItemSet}], getAndSubscribe) => ({
            items: [...conversationListItemSet]
                .map((viewModelBundle) => {
                    // Note: The ID and the receiver lookup never change, so there is no need to
                    // subscribe to them.
                    const {id, receiver} = viewModelBundle.viewModelStore.get();
                    return {
                        viewModelBundle,
                        id,
                        receiver,
                        sortableViewModel: getAndSubscribe(viewModelBundle.viewModelStore, [
                            'lastUpdate',
                            'visibility',
                            'totalMessageCount',
                            // Not needed for filtering or sorting, but part of each entry.
                            'unreadMessageCount',
                        ]),
                    };
                })
                // Remove deleted / hidden conversations.
                .filter(
                    ({receiver, sortableViewModel}) =>
                        sortableViewModel.lastUpdate !== undefined &&
                        // This is a sanity check. When a contact is deleted, last updated is set to
                        // undefined anyway.
                        !(
                            receiver.type === 'contact' &&
                            receiver.acquaintanceLevel === 'group-or-deleted'
                        ),
                )
                .sort((a, b) => conversationCompareFn(a.sortableViewModel, b.sortableViewModel))
                .map(({viewModelBundle, id, receiver, sortableViewModel}) => ({
                    id: tag<ConversationPreviewListId>(id),
                    receiverLookup: receiver.lookup,
                    unreadMessageCount: sortableViewModel.unreadMessageCount,
                    store: getItemStore(viewModelBundle),
                })),
        }),
    );
}

type ConversationPreviewListItemStore =
    ConversationPreviewListProps<ContextMenuItemHandlerProps>['items'][u53]['store'];

/**
 * Creates the store of a single `ConversationPreviewList` item for the given conversation.
 */
function createItemStore(
    viewModelBundle: Remote<ConversationListItemViewModelBundle>,
): ConversationPreviewListItemStore {
    return derive(
        [viewModelBundle.viewModelStore],
        ([{currentValue: viewModel}], getAndSubscribe) => {
            const lastMessageViewModelStore = viewModel.lastMessage?.viewModelStore;
            const lastMessageViewModel =
                lastMessageViewModelStore === undefined
                    ? undefined
                    : getAndSubscribe(lastMessageViewModelStore);
            let lastMessage: ReturnType<ConversationPreviewListItemStore['get']>['lastMessage'] =
                undefined;
            if (lastMessageViewModel !== undefined) {
                switch (lastMessageViewModel.type) {
                    case 'deleted-message':
                        lastMessage = {
                            sender: transformMessageSenderProps(lastMessageViewModel),
                            status: lastMessageViewModel.status,
                            direction: lastMessageViewModel.direction,
                        };
                        break;

                    case 'regular-message':
                        lastMessage = {
                            file: lastMessageViewModel.file,
                            sender: transformMessageSenderProps(lastMessageViewModel),
                            status: lastMessageViewModel.status,
                            text: lastMessageViewModel.text,
                            direction: lastMessageViewModel.direction,
                            pollData: lastMessageViewModel.pollData,
                        };
                        break;

                    case 'status-message':
                        throw new Error(
                            'TODO(DESK-1517): Implement status messages in last message previews',
                        );

                    default:
                        unreachable(lastMessageViewModel);
                }
            }

            return {
                call: viewModel.call,
                handlerProps: {
                    viewModelBundle,
                },
                id: tag<ConversationPreviewListId>(viewModel.id),
                isArchived: viewModel.visibility === ConversationVisibility.ARCHIVED,
                isPinned: viewModel.visibility === ConversationVisibility.PINNED,
                isPrivate: viewModel.category === ConversationCategory.PROTECTED,
                isTyping: viewModel.isTyping,
                lastMessage,
                receiver: viewModel.receiver,
                totalMessageCount: viewModel.totalMessageCount,
                unreadMessageCount: viewModel.unreadMessageCount,
            };
        },
    );
}
