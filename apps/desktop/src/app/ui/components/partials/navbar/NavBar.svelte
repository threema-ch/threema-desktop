<!--
  @component Renders the global vertical navigation strip on the far left of the app, letting the
  user switch between the main app areas.
-->
<script lang="ts">
  import {ensureError} from '@threema/ts-utils/meta/ensure-error';
  import {Avatar, LinearStrip, CharmsProvider} from '@threema/ui';
  import {onMount, untrack} from 'svelte';
  import {cx} from 'tailwind-variants';

  import {globals} from '~/app/globals';
  import type {UpdateRouterState} from '~/app/routing/router';
  import {ROUTE_DEFINITIONS} from '~/app/routing/routes';
  import type {AppServicesForSvelte} from '~/app/types';
  import {i18n} from '~/app/ui/i18n';
  import {display} from '~/common/dom/ui/state';
  import {DEFAULT_CATEGORY} from '~/common/settings';
  import type {Remote} from '~/common/utils/endpoint';
  import {ReadableStore, type IQueryableStore} from '~/common/utils/store';
  import {capCount} from '~/common/utils/string';
  import type {ConversationListViewModelBundle} from '~/common/viewmodel/conversation/list';
  import type {ProfileViewModelStore} from '~/common/viewmodel/profile';

  interface NavBarProps {
    readonly services: AppServicesForSvelte;
  }
  type ProfileViewModelStoreValue = ReturnType<Remote<ProfileViewModelStore>['get']>;
  type ConversationListViewModelStoreValue = ReturnType<
    Remote<ConversationListViewModelBundle>['viewModelStore']['get']
  >;

  const {uiLogging} = globals.unwrap();
  const log = uiLogging.logger('ui.component.navbar');

  const {services}: NavBarProps = $props();

  const {backend, router} = untrack(() => services);

  let profileViewModelStore = $state<IQueryableStore<ProfileViewModelStoreValue | undefined>>(
    new ReadableStore(undefined),
  );
  let conversationListViewModelStore = $state<
    IQueryableStore<ConversationListViewModelStoreValue | undefined>
  >(new ReadableStore(undefined));

  const totalUnreadMessageCountStore = $derived(
    $conversationListViewModelStore?.totalUnreadMessageCount,
  );
  const totalUnreadMessageCount = $derived($totalUnreadMessageCountStore);

  /**
   * Determines the `main` (and `aside`) panel updates to apply when switching between the top-level
   * nav lists, so that the freshly selected list is actually visible.
   */
  function getCommonRouterTargetState(): Pick<UpdateRouterState, 'main' | 'aside'> {
    if ($display === 'small') {
      return {main: ROUTE_DEFINITIONS.main.welcome.withoutParams(), aside: 'close'};
    }
    if (router.get().nav.id === 'settingsList') {
      return {main: ROUTE_DEFINITIONS.main.welcome.withoutParams()};
    }
    return {};
  }

  function handleClickChats(): void {
    router.go({
      nav: ROUTE_DEFINITIONS.nav.conversationList.withoutParams(),
      ...getCommonRouterTargetState(),
    });
  }

  function handleClickContacts(): void {
    router.go({
      nav: ROUTE_DEFINITIONS.nav.receiverList.withParams({
        addressBookState: 'receiver-preview-list',
      }),
      ...getCommonRouterTargetState(),
    });
  }

  function handleClickSettings(): void {
    router.goToSettings({category: DEFAULT_CATEGORY});
  }

  const isChatsActive = $derived($router.nav.id === 'conversationList');
  const isContactsActive = $derived($router.nav.id === 'receiverList');
  const isSettingsActive = $derived($router.nav.id === 'settingsList');

  onMount(async () => {
    await backend.viewModel
      .profile()
      .then((store) => {
        profileViewModelStore = store;
      })
      .catch((error: unknown) => {
        log.error(`Failed to load ProfileViewModel: ${ensureError(error)}`);
      });

    await backend.viewModel
      .conversationList()
      .then((viewModelBundle) => {
        conversationListViewModelStore = viewModelBundle.viewModelStore;
      })
      .catch((error: unknown) => {
        log.error(`Failed to load ConversationListViewModelBundle: ${ensureError(error)}`);
      });
  });
</script>

{#snippet start()}
  <LinearStrip.Item active={isChatsActive} onclick={handleClickChats} testId="nav-item-chats">
    <CharmsProvider>
      {#snippet charms()}
        {#if totalUnreadMessageCount !== undefined && totalUnreadMessageCount > 0}
          <!--
            A radial position is on the circle inscribed in the icon's box, so the offset moves the
            badge further out, onto the box's rounded top-right corner.
          -->
          <CharmsProvider.Charm position={{type: 'radial', degrees: 45, offsetPx: {x: 4, y: -2.5}}}>
            <div
              class="flex size-4 items-center justify-center rounded-full bg-profile-deep-orange text-[10px] text-white text-shadow-xs"
            >
              {capCount(totalUnreadMessageCount)}
            </div>
          </CharmsProvider.Charm>
        {/if}
      {/snippet}

      <LinearStrip.Icon active={isChatsActive} glyph="chat_bubble" />
    </CharmsProvider>
    <LinearStrip.Label>
      {$i18n.t('conversations.label--title-conversations', 'Chats')}
    </LinearStrip.Label>
  </LinearStrip.Item>

  <LinearStrip.Item
    active={isContactsActive}
    onclick={handleClickContacts}
    testId="nav-item-contacts"
  >
    <LinearStrip.Icon active={isContactsActive} glyph="person" />
    <LinearStrip.Label>{$i18n.t('contacts.label--contacts', 'Contacts')}</LinearStrip.Label>
  </LinearStrip.Item>
{/snippet}

{#snippet end()}
  <LinearStrip.Item
    active={isSettingsActive}
    onclick={handleClickSettings}
    testId="nav-item-settings"
  >
    <LinearStrip.Icon active={isSettingsActive} glyph="settings" />
    <LinearStrip.Label>{$i18n.t('settings.label--title', 'Settings')}</LinearStrip.Label>
  </LinearStrip.Item>
  {#if $profileViewModelStore !== undefined}
    <LinearStrip.Item
      class="mt-2 size-10 shrink-0 self-center rounded-full px-0 focus-visible:ring-1 focus-visible:ring-black dark:focus-visible:ring-white"
      label={$profileViewModelStore.displayName}
      onclick={handleClickSettings}
      testId="nav-avatar"
      title={$profileViewModelStore.displayName}
    >
      <Avatar
        color={$profileViewModelStore.profilePicture.color}
        image={$profileViewModelStore.profilePicture.picture}
        initials={$profileViewModelStore.initials}
      />
    </LinearStrip.Item>
  {/if}
{/snippet}

<div
  class={cx(
    'box-border flex w-full flex-col overflow-hidden border-r',
    $display === 'small' ? 'border-grey-200 dark:border-grey-700' : 'border-transparent',
  )}
>
  {#if import.meta.env.BUILD_PLATFORM === 'macos'}
    <!-- Draggable region behind macOS traffic lights. -->
    <div class="h-16 w-full shrink-0 grow-0 basis-auto [-webkit-app-region:drag]"></div>
  {/if}

  <LinearStrip
    {end}
    {start}
    class={cx('pb-6', import.meta.env.BUILD_PLATFORM === 'macos' ? 'pt-1' : 'pt-2.5')}
  />
</div>
