<!--
  @component An item of a `LinearStrip`, i.e. a clickable area within its `start` or `end` region.
  Must be used as a child of a `LinearStrip`'s `start` or `end` snippet.

  Its content is up to the consumer - `LinearStrip.Icon` and `LinearStrip.Label` cover the common
  icon-and-label look, but any component can be used instead.

  @example
  ```svelte
  <LinearStrip.Item active={isChats} onclick={handleClickChats} testId="nav-item-chats">
    <LinearStrip.Icon active={isChats} glyph="chat_bubble" />
    <LinearStrip.Label>Chats</LinearStrip.Label>
  </LinearStrip.Item>
  ```
-->
<script lang="ts" module>
  import type {HTMLButtonAttributes} from 'svelte/elements';
  import {cn} from 'tailwind-variants';

  import type {WithChildren, WithoutChildren} from '../../utils/children';
  import type {WithElementRef} from '../../utils/element';

  type BaseProps = WithElementRef<
    WithChildren<{
      /**
       * Whether this item represents the currently active area. An active item is marked with
       * `aria-current="page"` and ignores clicks.
       */
      readonly active?: boolean;
      /**
       * Accessible name for the item, rendered as `aria-label`. Only needed if the rendered
       * content does not already convey one (e.g. an icon without a visible label).
       */
      readonly label?: string;
      /**
       * Callback invoked when the item is clicked, and is not already `active`.
       */
      readonly onclick?: (event: MouseEvent) => void;
      /**
       * Optional stable identifier, rendered as a `data-testid` attribute on the rendered button
       * for use as a test selector.
       */
      readonly testId?: string;
    }>,
    HTMLButtonElement
  >;

  export type LinearStripItemProps = BaseProps &
    WithoutChildren<
      Omit<HTMLButtonAttributes, keyof BaseProps | 'aria-current' | 'aria-label' | 'type'>
    >;
</script>

<script lang="ts">
  let {
    active = false,
    children,
    class: className,
    label,
    onclick,
    ref = $bindable(null),
    testId,
    ...restProps
  }: LinearStripItemProps = $props();

  function handleClick(event: MouseEvent): void {
    if (active) {
      return;
    }
    onclick?.(event);
  }
</script>

<button
  bind:this={ref}
  aria-current={active ? 'page' : undefined}
  aria-label={label}
  class={cn(
    'group flex flex-col items-center gap-1 rounded-md px-2 outline-none hover:cursor-pointer',
    className,
  )}
  data-testid={testId}
  onclick={handleClick}
  type="button"
  {...restProps}
>
  {@render children?.()}
</button>
