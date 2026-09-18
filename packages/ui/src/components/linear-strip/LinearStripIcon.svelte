<!--
  @component The icon of a `LinearStrip.Item`, rendered in a rounded box which highlights the item
  on hover, focus, and while it's `active`. Usually followed by a `LinearStrip.Label`.

  Note: The font style of the icon is not configurable, because it conveys whether the item is
  `active`.

  @example
  ```svelte
  <LinearStrip.Item active={isChats} onclick={handleClickChats}>
    <LinearStrip.Icon active={isChats} glyph="chat_bubble" />
    <LinearStrip.Label>Chats</LinearStrip.Label>
  </LinearStrip.Item>
  ```
-->
<script lang="ts" module>
  import {cn, tv} from 'tailwind-variants';

  import type {WithElementRef} from '../../utils/element';
  import Icon, {type IconProps} from '../icon/Icon.svelte';

  const linearStripIconVariants = tv({
    base: 'flex items-center justify-center rounded-lg p-2 text-grey-900 ring-black transition-colors ring-inset group-focus-visible:ring-1 dark:text-grey-50 dark:ring-white',
    variants: {
      active: {
        true: 'bg-grey-200 dark:bg-grey-600',
        false:
          'group-hover:bg-grey-100 active:bg-grey-200 dark:group-hover:bg-grey-700 dark:active:bg-grey-600',
      },
    },
    defaultVariants: {
      active: false,
    },
  });

  export type LinearStripIconProps = WithElementRef<
    {
      /**
       * Whether the surrounding item represents the currently active area.
       */
      readonly active?: boolean;
      /**
       * Font family of the icon. Defaults to the default family of `Icon`.
       */
      readonly font?: Pick<NonNullable<IconProps['font']>, 'family'>;
      /**
       * Glyph of the icon.
       */
      readonly glyph: IconProps['glyph'];
      readonly class?: string;
    },
    HTMLSpanElement
  >;
</script>

<script lang="ts">
  let {
    active = false,
    class: className,
    font,
    glyph,
    ref = $bindable(null),
  }: LinearStripIconProps = $props();
</script>

<span bind:this={ref} class={cn(linearStripIconVariants({active}), className)}>
  <Icon class="text-2xl" font={{...font, style: active ? 'filled' : 'outlined'}} {glyph} />
</span>
