<!--
  @component The short label of a `LinearStrip.Item`, usually rendered below a `LinearStrip.Icon`.
  Truncated with an ellipsis if it is wider than the item.

  @example
  ```svelte
  <LinearStrip.Item active={isChats} onclick={handleClickChats}>
    <LinearStrip.Icon active={isChats} glyph="chat_bubble" />
    <LinearStrip.Label>Chats</LinearStrip.Label>
  </LinearStrip.Item>
  ```
-->
<script lang="ts" module>
  import {cn} from 'tailwind-variants';

  import type {WithChildren} from '../../utils/children';
  import type {WithElementRef} from '../../utils/element';

  export type LinearStripLabelProps = WithElementRef<
    WithChildren<{
      readonly class?: string;
    }>,
    HTMLSpanElement
  >;
</script>

<script lang="ts">
  let {children, class: className, ref = $bindable(null)}: LinearStripLabelProps = $props();
</script>

<span
  bind:this={ref}
  class={cn(
    'w-full overflow-hidden text-center text-[10px] leading-3.5 font-semibold tracking-[-0.2px] text-ellipsis whitespace-nowrap text-grey-900 dark:text-grey-50',
    className,
  )}
>
  {@render children?.()}
</span>
