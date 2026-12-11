<!--
  @component Renders a list of preview cards for the given conversations.
-->
<script lang="ts" generics="THandlerProps = never">
  import {assertUnreachable} from '@threema/ts-utils/meta/assert-unreachable';
  import {
    VirtualList,
    type VirtualListHandle,
    type VirtualListVisibleRangeUpdate,
  } from '@threema/ui';

  import {ROUTE_DEFINITIONS} from '~/app/routing/routes';
  import type {ConversationRouteParams} from '~/app/ui/components/partials/conversation/types';
  import type {ConversationPreviewListId} from '~/app/ui/components/partials/conversation-nav/types';
  import ConversationPreview from '~/app/ui/components/partials/conversation-preview-list/internal/conversation-preview/ConversationPreview.svelte';
  import type {
    ConversationPreviewListItem,
    ConversationPreviewListProps,
  } from '~/app/ui/components/partials/conversation-preview-list/props';
  import {transformContextMenuItemsToContextMenuOptions} from '~/app/ui/components/partials/conversation-preview-list/transformers';
  import {i18n} from '~/app/ui/i18n';
  import MdIcon from '~/app/ui/svelte-components/blocks/Icon/MdIcon.svelte';
  import {scale} from '~/app/ui/transitions/scale';
  import {reactive, type SvelteNullableBinding} from '~/app/ui/utils/svelte';
  import type {DbReceiverLookup} from '~/common/db';
  import {ReceiverType} from '~/common/enum';
  import type {u53} from '~/common/types';

  const {
    actions,
    contextMenuItems,
    highlights,
    items = [],
    services,
    virtualized = true,
  }: ConversationPreviewListProps<THandlerProps> = $props();

  const {router} = services;

  let routeParams = $state<ConversationRouteParams | undefined>(undefined);

  let virtualListHandle: VirtualListHandle<ConversationPreviewListId> | undefined = $state();

  let containerElement = $state<SvelteNullableBinding<HTMLElement>>(null);

  /**
   * Index of the first item in the viewport, as last reported by the `VirtualList`.
   */
  let firstVisibleIndex = $state<u53>(0);

  /**
   * Running totals of unread messages, where the element at index `i` is the sum of unread messages
   * of all items before index `i` (so it has one more element than `items`). Only recomputed when
   * `items` changes, so that scrolling only needs a lookup.
   */
  const unreadMessageCountPrefixSums: readonly u53[] = $derived.by(() => {
    const sums: u53[] = [0];
    let sum = 0;
    for (const {unreadMessageCount} of items) {
      sum += unreadMessageCount;
      sums.push(sum);
    }
    return sums;
  });

  const unreadMessagesAboveViewport: u53 = $derived(
    unreadMessageCountPrefixSums[Math.min(firstVisibleIndex, items.length)] ?? 0,
  );

  /**
   * Scrolls the view to the item with the given id. Note: If the item is not already present, the
   * view will not scroll.
   */
  export function scrollToItem(id: ConversationPreviewListItem<THandlerProps>['id']): void {
    virtualListHandle?.scrollToId(id).catch(assertUnreachable);
  }

  function handleChangeRouterState(): void {
    const routerState = router.get();

    if (routerState.main.id === 'conversation') {
      routeParams = routerState.main.params;
    } else {
      // If we are not in a conversation, reset `routeParams` to `undefined` to clear the view.
      routeParams = undefined;
    }
  }

  async function handleClickItem(
    event: MouseEvent,
    receiverLookup: DbReceiverLookup,
    active?: boolean,
  ): Promise<void> {
    event.preventDefault();

    if (active === true) {
      // Close conversation if it was already open.
      router.goToWelcome();
    } else {
      if (receiverLookup.type === ReceiverType.CONTACT) {
        await actions?.ensureContactAcquaintanceLevelDirect(receiverLookup);
      }
      router.goToConversation({receiverLookup});
    }
  }

  function handleclickjoincall(receiverLookup: DbReceiverLookup): void {
    if (receiverLookup.type !== ReceiverType.GROUP) {
      return;
    }
    router.go({
      activity: ROUTE_DEFINITIONS.activity.call.withParams({receiverLookup, intent: 'join'}),
    });
  }

  function handleRangeChange({current}: VirtualListVisibleRangeUpdate): void {
    firstVisibleIndex = current.startIndex;
  }

  function handleNewMessagesButtonClick(): void {
    virtualListHandle?.scrollToIndex(0, {smoothScroll: true}).catch(assertUnreachable);
  }

  $effect(() => {
    reactive(handleChangeRouterState, [$router]);
  });
</script>

<div bind:this={containerElement} class="container">
  {#if unreadMessagesAboveViewport > 0}
    <button class="new-message-info" onclick={handleNewMessagesButtonClick} transition:scale>
      <MdIcon theme="Outlined">arrow_upward</MdIcon>
      <span
        >{$i18n.t(
          'conversations.label--unread-messages',
          '{n, plural, =1 {1 unread message} other {# unread messages}}',
          {n: unreadMessagesAboveViewport},
        )}</span
      >
    </button>
  {/if}
  {#if items.length === 0}
    <!--Empty `ConversationPreviewList` list-->
  {:else}
    <VirtualList
      bind:this={virtualListHandle}
      {items}
      onrangechange={handleRangeChange}
      {virtualized}
    >
      {#snippet snippet({receiverLookup, store})}
        {@const active =
          routeParams?.receiverLookup.type === receiverLookup.type &&
          routeParams.receiverLookup.uid === receiverLookup.uid}

        <ConversationPreview
          {active}
          contextMenuOptions={contextMenuItems === undefined
            ? undefined
            : {
                container: containerElement,
                ...transformContextMenuItemsToContextMenuOptions(store, contextMenuItems),
              }}
          {highlights}
          onclick={async (event) => await handleClickItem(event, receiverLookup, active)}
          onclickjoincall={() => handleclickjoincall(receiverLookup)}
          {services}
          {store}
        />
      {/snippet}
    </VirtualList>
  {/if}
</div>

<style lang="scss">
  @use 'component' as *;

  .container {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: start;

    list-style-type: none;
    margin: 0;
    padding: 0;
    max-width: 100%;
    height: 100%;

    .new-message-info {
      @extend %neutral-input;

      position: absolute;
      top: 0;
      align-self: center;

      display: flex;
      align-items: center;
      justify-content: center;
      gap: rem(2px);

      padding: rem(4px) rem(12px) rem(4px) rem(8px);
      border-radius: rem(16px);
      color: var(--c-button-filled-text-color);
      cursor: pointer;
      z-index: 1;

      background-color: var(--c-button-filled-background-color);
    }
  }
</style>
