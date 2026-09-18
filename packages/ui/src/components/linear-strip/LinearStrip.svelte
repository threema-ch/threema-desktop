<!--
  @component A strip of items laid out along a single axis, intended for app navigation.

  Composed of two regions stacked along the strip's `orientation`, given as the `start` and `end`
  snippets:

  - `start`: The primary feature navigation. Rendered in a scrollable container so that, when the
    strip becomes too short, its content scrolls *behind* the fixed `end` region instead of
    overlapping it.
  - `end`: A fixed region pinned to the trailing edge (e.g. Settings, then the user avatar). Omit
    entirely if the strip has no such region.

  Both regions are composed of `LinearStrip.Item`s. An item's content is up to the consumer -
  `LinearStrip.Icon` and `LinearStrip.Label` cover the common icon-and-label look, but any component
  can be used instead.

  @example
  ```svelte
  <LinearStrip label="Primary navigation">
    {#snippet start()}
      <LinearStrip.Item active={isChats} onclick={handleClickChats}>
        <LinearStrip.Icon active={isChats} glyph="chat_bubble" />
        <LinearStrip.Label>Chats</LinearStrip.Label>
      </LinearStrip.Item>
    {/snippet}

    {#snippet end()}
      <LinearStrip.Item onclick={handleClickSettings}>
        <LinearStrip.Icon glyph="settings" />
        <LinearStrip.Label>Settings</LinearStrip.Label>
      </LinearStrip.Item>

      <LinearStrip.Item label="Jane Doe" onclick={handleClickSettings}>
        <Avatar class="size-10" initials="JD" />
      </LinearStrip.Item>
    {/snippet}
  </LinearStrip>
  ```
-->
<script lang="ts" module>
  import type {Snippet} from 'svelte';
  import {cn, tv} from 'tailwind-variants';

  import type {WithElementRef} from '../../utils/element';

  export const linearStripVariants = tv({
    slots: {
      // Fills the area given by the consumer in both dimensions.
      root: 'relative flex h-full w-full items-center overflow-hidden select-none',
      start: 'flex flex-1 ![scrollbar-width:none] gap-5',
      // Non-shrinking end region. The `before` pseudo-element fades out the start region content
      // scrolling behind it.
      end: 'relative flex shrink-0 gap-5 bg-white before:pointer-events-none before:absolute before:from-white before:to-transparent dark:bg-grey-800 dark:before:from-grey-800',
    },
    variants: {
      orientation: {
        vertical: {
          root: 'flex-col',
          start: 'min-h-0 w-full flex-col items-stretch overflow-y-auto pt-1.5 pb-6',
          end: 'w-full flex-col items-stretch pt-2 before:inset-x-0 before:bottom-full before:h-6 before:bg-gradient-to-t',
        },
        horizontal: {
          root: 'flex-row',
          start: 'h-full min-w-0 flex-row items-center overflow-x-auto pr-6',
          end: 'h-full flex-row items-center pl-2 before:inset-y-0 before:right-full before:w-6 before:bg-gradient-to-l',
        },
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  });

  export type LinearStripProps = WithElementRef<
    {
      /**
       * Axis to lay the `start` and `end` regions out along. Defaults to `'vertical'`.
       */
      readonly orientation?: 'horizontal' | 'vertical';
      /**
       * Primary feature navigation, rendered in the scrollable `start` region.
       */
      readonly start?: Snippet;
      /**
       * Content rendered in the fixed `end` region, pinned to the trailing edge (e.g. Settings,
       * then the user avatar). Omit entirely if the strip has no such region.
       */
      readonly end?: Snippet;
      /**
       * Accessible name for the surrounding `<nav>` landmark.
       */
      readonly label?: string;
      readonly class?: string;
    },
    HTMLElement
  >;
</script>

<script lang="ts">
  let {
    orientation = 'vertical',
    start,
    end,
    label,
    class: className,
    ref = $bindable(null),
  }: LinearStripProps = $props();

  const slots = $derived(linearStripVariants({orientation}));
</script>

<nav bind:this={ref} class={cn(slots.root(), className)} aria-label={label}>
  <div class={slots.start()}>
    {@render start?.()}
  </div>

  {#if end !== undefined}
    <div class={slots.end()}>
      {@render end()}
    </div>
  {/if}
</nav>
