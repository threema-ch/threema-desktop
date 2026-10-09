<!--
  @component Test fixture which renders a `VirtualList` in a viewport of `200px` height, with each
  item rendered as a row of `40px` height, so that exactly five items fit into the viewport. Not part
  of the package's API.
-->

<script lang="ts" module>
  import type {u53} from '@threema/ts-utils/integer/u53';
  import type {ComponentProps} from 'svelte';

  import VirtualList, {type VirtualListHandle, type VirtualListItem} from './VirtualList.svelte';

  export interface VirtualListFixtureItem extends VirtualListItem<unknown> {
    readonly label: string;
  }

  export type VirtualListFixtureProps = Omit<
    ComponentProps<typeof VirtualList<unknown, VirtualListFixtureItem>>,
    'snippet'
  >;
</script>

<script lang="ts">
  const props: VirtualListFixtureProps = $props();

  let list: VirtualListHandle<unknown> | undefined = $state();

  export async function scrollToIndex(
    ...args: Parameters<VirtualListHandle<unknown>['scrollToIndex']>
  ): Promise<void> {
    return list?.scrollToIndex(...args) ?? Promise.resolve();
  }

  export async function scrollToId(
    ...args: Parameters<VirtualListHandle<unknown>['scrollToId']>
  ): Promise<void> {
    return list?.scrollToId(...args) ?? Promise.resolve();
  }
</script>

<div class="h-50 w-75">
  <VirtualList bind:this={list} {...props}>
    {#snippet snippet(item: VirtualListFixtureItem, index: u53)}
      <div class="h-10" data-index={index}>{item.label}</div>
    {/snippet}
  </VirtualList>
</div>
