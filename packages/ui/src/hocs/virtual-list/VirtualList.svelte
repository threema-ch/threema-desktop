<!--
Configurable component that manages which elements of a given items array are actually rendered in
the viewport. Virtualization can be disabled via `virtualized`, e.g. for short lists inside a parent
without a definite height.
-->
<script lang="ts" module>
  import SvelteVirtualList, {
    type SvelteVirtualListRangeInfo,
  } from '@humanspeak/svelte-virtual-list';
  import type {u53} from '@threema/ts-utils/integer/u53';
  import type {Snippet} from 'svelte';

  /**
   * Options to influence programmatic scroll behavior.
   */
  interface VirtualListScrollOptions {
    /**
     * Whether the scrolling should be smooth or instant. Defaults to `false`.
     */
    readonly smoothScroll?: boolean;
    /**
     * How an element scrolled to should be aligned in the scrolling container after scrolling is
     * finished. Defaults to `'top'`.
     *
     * Note: With `'nearest'`, no scrolling happens if the element is already rendered.
     */
    readonly align?: 'top' | 'bottom' | 'nearest' | 'center';
  }

  const DEFAULT_SCROLL_OPTIONS: VirtualListScrollOptions = {
    smoothScroll: false,
    align: 'top',
  } as const;

  /**
   * Exposes all public functions of the VirtualList component.
   */
  export interface VirtualListHandle<IdType> {
    /**
     * Scroll to an element by a given index.
     *
     * Note: The call is ignored if the index is out of bounds, the list is not mounted yet, or
     * another programmatic scroll is still in progress. While scrolling, `onrangechange` is not
     * called for intermediate ranges, only once with the final range after scrolling has finished.
     *
     * @returns A promise that resolves once scrolling has finished (or was interrupted, e.g. by
     *   keyboard input) and the final range has been dispatched. Resolves immediately if the call
     *   is ignored.
     */
    readonly scrollToIndex: (index: u53, options?: VirtualListScrollOptions) => Promise<void>;
    /**
     * Scroll to an element by a given item id. Ids are compared by identity (`===`).
     *
     * Note: The call is ignored if no item with the given id exists. Otherwise, the same
     * restrictions as for {@link VirtualListHandle.scrollToIndex} apply.
     *
     * @returns The same as {@link VirtualListHandle.scrollToIndex}.
     */
    readonly scrollToId: (id: IdType, options?: VirtualListScrollOptions) => Promise<void>;
  }

  /**
   * The container that must be used for each element.
   */
  export interface VirtualListItem<IdType> {
    /**
     * The `id` to use as the key for each element, might be anything which can be converted to
     * `String`, must be stable.
     */
    readonly id: IdType;
  }

  /**
   * Holds all information about the item range currently rendered (including offscreen if
   * `bufferSize > 0`).
   */
  interface VirtualListVisibleRange {
    /**
     * Index of the first rendered item (including the offscreen buffer).
     */
    readonly startIndex: u53;
    /**
     * Index one after the last rendered item (including the offscreen buffer).
     */
    readonly endIndex: u53;
    /**
     * Whether the list is scrolled to the very bottom.
     */
    readonly atBottom: boolean;
    /**
     * Whether the list is scrolled to the very top.
     */
    readonly atTop: boolean;
  }

  /**
   * Holds information of the actual range change.
   */
  export interface VirtualListVisibleRangeUpdate {
    /**
     * The previous range that was rendered before the update (`undefined` for the first update).
     */
    readonly previous?: VirtualListVisibleRange;
    /**
     * The current range that is rendered.
     */
    readonly current: VirtualListVisibleRange;
  }

  interface VirtualListProps<IdType, ItemType extends VirtualListItem<IdType>> {
    /**
     * The complete list of items, VirtualList will manage which of them must be rendered.
     */
    readonly items: ItemType[];
    /**
     * The snippet which to render for each item. Receives the item and its index in `items`.
     */
    readonly snippet: Snippet<[ItemType, u53]>;
    /**
     * Dispatched when the range of rendered items or the `atTop`/`atBottom` state changes. Also
     * dispatched once after mount with the initial range.
     *
     * Note: During a programmatic scroll (see {@link VirtualListHandle}), intermediate ranges are
     * skipped and only the final range is dispatched once scrolling has finished.
     */
    readonly onrangechange?: (update: VirtualListVisibleRangeUpdate) => void;
    /**
     * Whether the `onLoadMore` handler should be triggered if the `loadMoreThreshold` is met.
     * Defaults to `false`.
     *
     * **Note**: Set to `false` once all data has been loaded, see {@link onLoadMore}.
     */
    readonly isMoreDataAvailable?: boolean;
    /**
     * The amount of offscreen items left to scroll before `onLoadMore` is triggered. Defaults to
     * `1`.
     *
     * **Note**: See {@link onLoadMore} for when it is triggered again while the threshold stays met.
     */
    readonly loadMoreThreshold?: u53;
    /**
     * Triggered if the `loadMoreThreshold` is met and `isMoreDataAvailable` is `true`. Not
     * triggered again until the returned promise has settled.
     *
     * **Note**: While the threshold stays met, `onLoadMore` is triggered again as soon as the
     * previous promise has settled, as long as it added items. A load which added no items (e.g. an
     * empty page or a failed request) is only retried once the items change, or once the rendered
     * range leaves the threshold and returns (e.g. if the user scrolls away and back). Therefore,
     * always set `isMoreDataAvailable` to `false` once all data has been loaded.
     */
    readonly onLoadMore?: () => Promise<void>;
    /**
     * The amount of items prepared and rendered offscreen for smoother scrolling. Defaults to `0`.
     */
    readonly bufferSize?: u53;
    /**
     * Whether only the items in (and around) the viewport are rendered. Defaults to `true`.
     *
     * If `false`, all items are rendered in normal document flow and the list sizes itself to its
     * content, so it can be used inside a parent without a definite height (e.g. one that scrolls
     * itself). Only use this for short lists. In this mode, `onrangechange` and `onLoadMore` are
     * never called, and calls to `scrollToIndex`/`scrollToId` are ignored.
     */
    readonly virtualized?: boolean;
  }
</script>

<script lang="ts" generics="IdType, ItemType extends VirtualListItem<IdType>">
  const {
    items,
    snippet,
    onrangechange = () => {},
    isMoreDataAvailable = false,
    loadMoreThreshold = 1,
    onLoadMore,
    bufferSize = 0,
    virtualized = true,
  }: VirtualListProps<IdType, ItemType> = $props();

  let listRef: SvelteVirtualList<ItemType> | undefined = $state();
  /**
   * The range last dispatched via `onrangechange`.
   */
  let previousRange: VirtualListVisibleRange | undefined;
  /**
   * The latest range received while a programmatic scroll is in progress, dispatched once it has
   * finished.
   */
  let tempRange: VirtualListVisibleRange | undefined;
  /**
   * Whether a programmatic scroll is in progress. While `true`, range updates are buffered in
   * `tempRange` instead of being dispatched, and further scroll requests are ignored.
   */
  let isAutoScrolling: boolean = false;

  function onRangeChange({
    start: startIndex,
    end: endIndex,
    atBottom,
    atTop,
  }: SvelteVirtualListRangeInfo): void {
    const current: VirtualListVisibleRange = {
      startIndex,
      endIndex,
      atBottom,
      atTop,
    };
    propagateRangeChange(current);
  }

  function propagateRangeChange(current: VirtualListVisibleRange): void {
    if (isAutoScrolling) {
      tempRange = current;
      return;
    }
    onrangechange({previous: previousRange, current});
    previousRange = current;
  }

  export async function scrollToIndex(
    index: u53,
    options?: VirtualListScrollOptions,
  ): Promise<void> {
    if (index < 0 || index >= items.length || listRef === undefined || isAutoScrolling) {
      return;
    }

    const scrollOptions = {...DEFAULT_SCROLL_OPTIONS, ...options};

    isAutoScrolling = true;

    try {
      await listRef.scroll({index, shouldThrowOnBounds: false, ...scrollOptions});
      await resyncScrollPositionAtBottom();
    } finally {
      if (isAutoScrolling) {
        isAutoScrolling = false;
        if (tempRange !== undefined) {
          propagateRangeChange(tempRange);
        }
      }
      tempRange = undefined;
    }
  }

  /**
   * Workaround for `@humanspeak/svelte-virtual-list` not clamping the scroll target of
   * `align: 'top'` to the maximum scroll position: For items which cannot reach the top of the
   * viewport (i.e. the last few), the browser clamps the actual scroll position, but the library
   * derives the rendered range from the unclamped target, so nothing above the target item is
   * rendered. As the library also reports `atBottom` in that case, scrolling to the bottom via
   * `scrollToOffset` (which does clamp) resyncs its state.
   */
  async function resyncScrollPositionAtBottom(): Promise<void> {
    if (tempRange?.atBottom === true) {
      await listRef?.scrollToOffset({offset: Number.MAX_SAFE_INTEGER, smoothScroll: false});
    }
  }

  export async function scrollToId(id: IdType, options?: VirtualListScrollOptions): Promise<void> {
    await scrollToIndex(
      items.findIndex((item) => item.id === id),
      options,
    );
  }
</script>

{#if virtualized}
  <!-- TODO(desktop-client#110): Support dynamic DOM element `id`s. -->
  <SvelteVirtualList
    bind:this={listRef}
    {items}
    {onRangeChange}
    {onLoadMore}
    {bufferSize}
    {loadMoreThreshold}
    hasMore={isMoreDataAvailable}
    itemKey={(item) => String(item.id)}
  >
    {#snippet renderItem(item, index)}
      {@render snippet(item, index)}
    {/snippet}
  </SvelteVirtualList>
{:else}
  {#each items as item, index (item.id)}
    {@render snippet(item, index)}
  {/each}
{/if}
