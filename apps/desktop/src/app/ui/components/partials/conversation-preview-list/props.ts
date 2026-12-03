import type {u53} from '@threema/ts-utils/integer/u53';

import type {AppServicesForSvelte} from '~/app/types';
import type {
    ContextMenuDivider,
    ContextMenuOption,
} from '~/app/ui/components/hocs/context-menu-provider/types';
import type {MessageProps} from '~/app/ui/components/molecules/message/props';
import type {MessageSender} from '~/app/ui/components/partials/conversation/internal/message-list/types';
import type {ConversationPreviewListId} from '~/app/ui/components/partials/conversation-nav/types';
import type {ConversationPreviewProps} from '~/app/ui/components/partials/conversation-preview-list/internal/conversation-preview/props';
import type {CharmsProps} from '~/app/ui/components/partials/receiver-card/internal/content-item/internal/charms/props';
import type {IndicatorProps} from '~/app/ui/components/partials/receiver-card/internal/content-item/internal/indicator/props';
import type {ReceiverCardProps} from '~/app/ui/components/partials/receiver-card/props';
import type {SanitizeAndParseTextToHtmlOptions} from '~/app/ui/utils/text';
import type {DbContactReceiverLookup, DbReceiverLookup} from '~/common/db';
import type {IQueryableStore} from '~/common/utils/store';
import type {AnyReceiverData} from '~/common/viewmodel/utils/receiver';

/**
 * Props accepted by the `ConversationPreviewList` component.
 */
export interface ConversationPreviewListProps<THandlerProps = undefined> {
    readonly actions?: {
        readonly ensureContactAcquaintanceLevelDirect: (
            receiverLookup: DbContactReceiverLookup,
        ) => Promise<void>;
    };
    readonly contextMenuItems?:
        | ContextMenuItemWithHandlerProps<THandlerProps>[]
        | ((
              item: ConversationPreviewListItem<THandlerProps>,
          ) => ContextMenuItemWithHandlerProps<THandlerProps>[]);
    /**
     * Optional substring(s) to highlight in conversation preview text fields.
     */
    readonly highlights?: string | readonly string[];
    readonly items: ConversationPreviewListEntry<THandlerProps>[];

    readonly services: AppServicesForSvelte;
    /**
     * Whether the list is virtualized. If `false`, all items are rendered and the list sizes itself
     * to its content, e.g. for short lists inside a parent which scrolls itself. See
     * `VirtualList.virtualized`. Defaults to `true`.
     */
    readonly virtualized?: boolean;
}

/**
 * An entry of the `ConversationPreviewList`.
 *
 * Data which the list needs for all of its entries (e.g. to find an entry or to sum up unread
 * messages) is provided as plain values, so that it can be read cheaply even for entries which are
 * not rendered. The data needed to render an entry is provided by {@link store}, which should only
 * be read when the entry is rendered, because reading a store without subscribers may require a
 * full derivation.
 */
export interface ConversationPreviewListEntry<THandlerProps> {
    /**
     * A unique ID for the entry to be identified in the list. Same as the `id` of the item in
     * {@link store}.
     */
    readonly id: ConversationPreviewListId;
    /**
     * Lookup of the conversation's receiver. Same as `receiver.lookup` of the item in
     * {@link store}.
     */
    readonly receiverLookup: DbReceiverLookup;
    /**
     * Unread message count of the conversation. Same as `unreadMessageCount` of the item in
     * {@link store}.
     *
     * Note: As this is a plain value, the entry must be replaced whenever it changes.
     */
    readonly unreadMessageCount: u53;
    readonly store: IQueryableStore<ConversationPreviewListItem<THandlerProps>>;
}

export interface ConversationPreviewListItem<THandlerProps>
    extends Omit<ConversationPreviewProps, 'active' | 'contextMenuOptions' | 'services' | 'store'> {
    /**
     * A unique ID for the item to be identified in the list.
     */
    readonly id: ConversationPreviewListId;
    /**
     * Additional data which the component will pass to callbacks (e.g., events or context menu
     * clicks).
     */
    readonly handlerProps: THandlerProps;
    readonly call?: CharmsProps['call'];
    readonly isArchived: boolean;
    readonly isPinned: boolean;
    readonly isTyping?: boolean;
    readonly isPrivate: boolean;
    readonly lastMessage?: {
        readonly direction: 'inbound' | 'outbound';
        readonly file?: Pick<NonNullable<MessageProps['file']>, 'type'>;
        readonly sender: MessageSender;
        readonly status: IndicatorProps['status'];
        readonly text?: TextContent;
        readonly pollData?: Pick<NonNullable<MessageProps['pollData']>, 'description'>;
    };
    readonly receiver: AnyReceiverData;
    readonly totalMessageCount: u53;
    readonly unreadMessageCount?: ReceiverCardProps['unreadMessageCount'];
}

export type ContextMenuItemWithHandlerProps<THandlerProps> =
    | ContextMenuOptionWithHandlerProps<THandlerProps>
    | ContextMenuDivider;

interface ContextMenuOptionWithHandlerProps<THandlerProps>
    extends Omit<ContextMenuOption, 'handler'> {
    readonly handler: (props: THandlerProps) => void;
}

interface TextContent {
    readonly mentions?: SanitizeAndParseTextToHtmlOptions['mentions'];
    /** Raw, unparsed, text. */
    readonly raw: string;
}
