<script module lang="ts">
  import {defineMeta} from '@storybook/addon-svelte-csf';
  import {fn} from 'storybook/test';

  import {CharmsProvider} from '../../hocs/charms-provider';
  import {Avatar} from '../avatar';

  import {LinearStrip} from './index';

  // eslint-disable-next-line @typescript-eslint/naming-convention
  const {Story} = defineMeta({
    title: 'Components/LinearStrip',
    component: LinearStrip,
    tags: ['autodocs'],
    parameters: {
      layout: 'fullscreen',
    },
  });
</script>

{#snippet start()}
  <LinearStrip.Item active onclick={fn()}>
    <!-- Wrapping only the icon places charms on the icon's box, regardless of the label's size. -->
    <CharmsProvider>
      {#snippet charms()}
        <CharmsProvider.Charm position={{type: 'radial', degrees: 45, offsetPx: {x: 4, y: -2.5}}}>
          <span
            class="flex size-4 items-center justify-center rounded-full bg-profile-deep-orange text-[10px] text-white"
          >
            3
          </span>
        </CharmsProvider.Charm>
      {/snippet}

      <LinearStrip.Icon active glyph="chat_bubble" />
    </CharmsProvider>
    <LinearStrip.Label>Chats</LinearStrip.Label>
  </LinearStrip.Item>
  <LinearStrip.Item onclick={fn()}>
    <LinearStrip.Icon glyph="person" />
    <LinearStrip.Label>Contacts</LinearStrip.Label>
  </LinearStrip.Item>
  <LinearStrip.Item onclick={fn()}>
    <LinearStrip.Icon glyph="calendar_add_on" />
    <LinearStrip.Label>Conference</LinearStrip.Label>
  </LinearStrip.Item>
  <LinearStrip.Item onclick={fn()}>
    <LinearStrip.Icon glyph="drive_folder_upload" />
    <LinearStrip.Label>SecureShare</LinearStrip.Label>
  </LinearStrip.Item>
{/snippet}

{#snippet end()}
  <LinearStrip.Item onclick={fn()}>
    <LinearStrip.Icon glyph="settings" />
    <LinearStrip.Label>Settings</LinearStrip.Label>
  </LinearStrip.Item>

  <LinearStrip.Item label="Jane Doe" onclick={fn()}>
    <Avatar class="size-10" initials="JD" />
  </LinearStrip.Item>
{/snippet}

<!--
  The strip fills its container's height, and size constraints and offsets are expected to be
  provided by the consumer.
-->
<Story name="Default" asChild>
  <div class="h-screen w-full">
    <LinearStrip {start} {end} label="Primary navigation" class="py-6" />
  </div>
</Story>

<!--
  When the available height is too small for both regions, the start region becomes scrollable and
  its items fade out behind the fixed end region. This story shows the component in a short
  viewport to visualize how it behaves in such conditions.
-->
<Story
  name="Short"
  asChild
  globals={{
    viewport: {
      value: 'short',
    },
  }}
  parameters={{
    viewport: {
      options: {
        short: {
          name: 'Short',
          styles: {width: '92px', height: '360px'},
        },
      },
    },
  }}
>
  <div class="h-90 w-full">
    <LinearStrip {start} {end} label="Primary navigation" class="py-6" />
  </div>
</Story>

<!--
  The `horizontal` orientation lays the same regions out left-to-right instead, with `end` pinned
  to the trailing edge.
-->
<Story name="Horizontal" asChild>
  <div class="h-20 w-full">
    <LinearStrip {start} {end} label="Primary navigation" orientation="horizontal" class="px-6" />
  </div>
</Story>
