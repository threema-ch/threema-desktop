<script module lang="ts">
  import {defineMeta} from '@storybook/addon-svelte-csf';
  import {fn} from 'storybook/test';

  import {createTestImageBytes} from '../../utils/test/create-test-image-bytes';
  import {Avatar} from '../avatar';

  import AvatarGrid, {type AvatarGridItem} from './AvatarGrid.svelte';

  // eslint-disable-next-line @typescript-eslint/naming-convention
  const {Story} = defineMeta({
    title: 'Components/AvatarGrid',
    component: AvatarGrid,
    tags: ['autodocs'],
    parameters: {
      layout: 'fullscreen',
    },
  });

  const names = [
    'Jane Doe',
    'John Doe',
    'Threema User with a very long name',
    'Lorem Ipsum',
    '🤖 Threema Emoji User',
    'ABCDEFGH',
    '12345678',
    'Another User',
    'Verylongnamewithoutanyspaces',
    'Max Muster',
    'Maxine Muster',
  ];

  const items: AvatarGridItem[] = names.map((name, index) => ({
    color: (['teal', 'red', 'blue', 'amber', 'purple', 'green'] as const)[index % 6],
    description: `Profile picture of ${name}`,
    id: `${index}`,
    initials: name.slice(0, 2),
    label: name,
  }));

  // Example image, created as PNG data to match the pixel-based profile pictures used at runtime.
  const imageBytes = createTestImageBytes({width: 240, height: 240});
</script>

{#snippet charm(withAction: boolean)}
  {#if withAction}
    <Avatar.Charm
      position={{type: 'radial', degrees: 45, offsetPx: {x: -1, y: 1}}}
      action={{ariaLabel: 'ariaLabel', onclick: fn()}}
    >
      <span
        class="inline-block shrink-0 font-icon-material-outlined text-[1lh] leading-none not-italic antialiased dark:font-medium"
        aria-hidden="true"
      >
        close
      </span>
    </Avatar.Charm>
  {/if}
{/snippet}

<!--
  Every selected item is displayed as its avatar with its label below it, and a charm to remove it
  from the selection. Labels which do not fit are ellipsized.
-->
<Story name="Default" args={{heading: '3 members selected', items: items.slice(0, 3)}}>
  {#snippet template(args)}
    <AvatarGrid {...args}>
      {#snippet itemDecorations()}
        {@render charm(true)}
      {/snippet}
    </AvatarGrid>
  {/snippet}
</Story>

<!--
  The `heading` is optional. Without it, only the items are displayed.
-->
<Story name="Without Heading" args={{items: items.slice(0, 3)}}>
  {#snippet template(args)}
    <AvatarGrid {...args}>
      {#snippet itemDecorations()}
        {@render charm(true)}
      {/snippet}
    </AvatarGrid>
  {/snippet}
</Story>

<!--
  An item is only removable if it provides the respective action. Without it, no charm is displayed
  on its avatar, i.e. the summary can also display a selection which cannot be changed.
-->
<Story name="Without Actions" args={{heading: '3 members selected', items: items.slice(0, 3)}}>
  {#snippet template(args)}
    <AvatarGrid {...args}>
      {#snippet itemDecorations()}
        {@render charm(false)}
      {/snippet}
    </AvatarGrid>
  {/snippet}
</Story>

<!--
  Items with a profile picture display it instead of their initials.
-->
<Story name="With Profile Pictures" args={{heading: '2 members selected'}}>
  {#snippet template(args)}
    {#await imageBytes then image}
      <AvatarGrid {...args} items={items.slice(0, 2).map((item) => ({...item, image}))}>
        {#snippet itemDecorations()}
          {@render charm(true)}
        {/snippet}
      </AvatarGrid>
    {/await}
  {/snippet}
</Story>

<!--
  The summary is as high as a single row of items, and grows with them until the second row is
  partially visible. From there on, the items scroll, so that it is apparent that there are more of
  them than are displayed.
-->
<Story name="Scrolling" args={{heading: '11 members selected', items}}>
  {#snippet template(args)}
    <AvatarGrid {...args}>
      {#snippet itemDecorations()}
        {@render charm(true)}
      {/snippet}
    </AvatarGrid>
  {/snippet}
</Story>

<!--
  Without any selected items, only the `heading` is displayed. Note: Whether an empty summary should
  be displayed at all is up to the consumer.
-->
<Story name="Empty" args={{heading: '0 members selected', items: []}}>
  {#snippet template(args)}
    <AvatarGrid {...args} />
  {/snippet}
</Story>
