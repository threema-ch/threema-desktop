<script lang="ts" module>
  import Charm, {type CharmProps} from '../../hocs/charms-provider/Charm.svelte';
  import type {WithChildren} from '../../utils/children';

  export type AvatarCharmProps = WithChildren<
    CharmProps & {action?: {ariaLabel: string; onclick: () => void}}
  >;
</script>

<script lang="ts">
  const {action, children, ...charmProps}: AvatarCharmProps = $props();
</script>

{#if children !== undefined}
  <Charm {...charmProps}>
    {#if action !== undefined}
      <button
        class="flex size-4 items-center justify-center rounded-full bg-grey-400 text-xs text-white hover:cursor-pointer dark:bg-grey-400 dark:text-grey-800"
        aria-label={action.ariaLabel}
        onclick={action.onclick}
        type="button"
      >
        {@render children()}
      </button>
    {:else}
      <div
        class="flex size-4 items-center justify-center rounded-full bg-grey-400 text-xs text-white dark:bg-grey-400 dark:text-grey-800"
      >
        {@render children()}
      </div>
    {/if}
  </Charm>
{/if}
