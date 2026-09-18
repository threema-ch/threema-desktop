<!--
  @component Test fixture which builds a `LinearStrip` out of plain data, so that a test can
  render a realistic strip without having to compose it in markup. Not part of the package's API.
-->
<script lang="ts" module>
  import type {IconProps} from '../icon/Icon.svelte';

  import {LinearStrip, type LinearStripProps} from './index';

  /**
   * An item of the fixture's strip, labelled by its `label`.
   */
  export interface LinearStripFixtureItem {
    readonly active?: boolean;
    readonly icon: Pick<IconProps, 'font' | 'glyph'>;
    readonly label: string;
    readonly onclick?: (event: MouseEvent) => void;
    readonly testId?: string;
  }

  /**
   * The fixture's avatar item, labelled by its `label`.
   */
  export interface LinearStripFixtureAvatar {
    readonly initials: string;
    readonly label: string;
    readonly onclick?: (event: MouseEvent) => void;
  }

  export type LinearStripFixtureProps = {
    /**
     * Items to render in the fixed `end` region, before the `avatar` (if any). Defaults to none.
     */
    readonly endItems?: readonly LinearStripFixtureItem[];
    /**
     * Items to render in the scrollable `start` region. Defaults to none.
     */
    readonly startItems?: readonly LinearStripFixtureItem[];
    /**
     * Avatar item to render last in the `end` region. Defaults to none.
     */
    readonly avatar?: LinearStripFixtureAvatar;
  } & Pick<LinearStripProps, 'class' | 'label'>;
</script>

<script lang="ts">
  import {Avatar} from '../avatar';

  const {
    endItems = [],
    startItems = [],
    avatar,
    class: className,
    label,
  }: LinearStripFixtureProps = $props();

  const hasEnd = $derived(endItems.length > 0 || avatar !== undefined);
</script>

{#snippet items(itemsToRender: readonly LinearStripFixtureItem[])}
  {#each itemsToRender as item (item.label)}
    <LinearStrip.Item active={item.active} onclick={item.onclick} testId={item.testId}>
      <LinearStrip.Icon active={item.active} font={item.icon.font} glyph={item.icon.glyph} />
      <LinearStrip.Label>{item.label}</LinearStrip.Label>
    </LinearStrip.Item>
  {/each}
{/snippet}

{#snippet start()}
  {@render items(startItems)}
{/snippet}

{#snippet end()}
  {@render items(endItems)}

  {#if avatar !== undefined}
    <LinearStrip.Item label={avatar.label} onclick={avatar.onclick}>
      <Avatar class="size-10" initials={avatar.initials} />
    </LinearStrip.Item>
  {/if}
{/snippet}

<LinearStrip {start} end={hasEnd ? end : undefined} class={className} {label} />
