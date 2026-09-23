<script lang="ts" module>
  import {cn} from 'tailwind-variants';

  import Charm, {type CharmProps} from '../../hocs/charms-provider/Charm.svelte';
  import type {WithChildren} from '../../utils/children';

  export type AvatarCharmProps = WithChildren<
    CharmProps & {class?: string; action?: {ariaLabel: string; onclick: () => void}}
  >;
</script>

<script lang="ts">
  const {action, children, class: className, ...charmProps}: AvatarCharmProps = $props();
  const classes = $derived(
    cn(
      'flex size-4 items-center justify-center rounded-full text-xs text-white hover:cursor-pointer dark:text-grey-800',
      className,
    ),
  );
</script>

{#if children !== undefined}
  <Charm {...charmProps}>
    {#if action !== undefined}
      <button class={classes} aria-label={action.ariaLabel} onclick={action.onclick} type="button">
        {@render children()}
      </button>
    {:else}
      <div class={classes}>
        {@render children()}
      </div>
    {/if}
  </Charm>
{/if}
