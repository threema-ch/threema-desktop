<!--
  @component Renders a settings page for appearance settings.
-->
<script lang="ts">
  import {ensureError} from '@threema/ts-utils/meta/ensure-error';
  import {onMount} from 'svelte';

  import {globals} from '~/app/globals';
  import Text from '~/app/ui/components/atoms/text/Text.svelte';
  import KeyValueList from '~/app/ui/components/molecules/key-value-list';
  import {createDropdownItems} from '~/app/ui/components/partials/settings/helpers';
  import {
    getThemeDropdownLabel,
    getLocaleDropdownLabel,
    getThemeDropdown,
    getLocaleDropdown,
  } from '~/app/ui/components/partials/settings/internal/appearance-settings/helpers';
  import ToggleSpellCheckModal from '~/app/ui/components/partials/settings/internal/appearance-settings/internal/ToggleSpellCheckModal.svelte';
  import type {AppearanceSettingsProps} from '~/app/ui/components/partials/settings/internal/appearance-settings/props';
  import type {ModalState} from '~/app/ui/components/partials/settings/internal/appearance-settings/types';
  import {type Locale, i18n} from '~/app/ui/i18n';
  import {svelteUnreachable} from '~/app/ui/utils/svelte';
  import type {Theme} from '~/common/dom/ui/theme';
  import {InactiveContactsPolicy, InactiveContactsPolicyUtils, TimeFormat} from '~/common/enum';
  import {extractErrorMessage} from '~/common/error';

  const log = globals.unwrap().uiLogging.logger('ui.component.appearance-settings');

  const {services, actions, settings}: AppearanceSettingsProps = $props();

  const {
    storage: {theme, locale},
  } = services;

  let isSpellcheckEnabled = $state<boolean | undefined>(undefined);
  let isSpellcheckEnabledToggleState = $state<boolean>(false);

  let isCloseToTrayEnabled = $state<boolean | undefined>(undefined);

  let modalState = $state<ModalState>({type: 'none'});

  function updateTheme(newValue: Theme): void {
    $theme = newValue;
  }

  function updateLocale(newValue: Locale): void {
    $locale = newValue;
  }

  function handleClickToggleSpellcheck(): void {
    modalState = {
      type: 'toggle-spellcheck',
      props: {isSpellcheckEnabled: isSpellcheckEnabled ?? false},
    };
  }

  function handleCloseToggleSpellcheckModal(): void {
    isSpellcheckEnabledToggleState = isSpellcheckEnabled ?? false;
    modalState = {type: 'none'};
  }

  function handleClickConfirmAndRestartToggleSpellcheckModal(): void {
    if (isSpellcheckEnabled === undefined) {
      // It should not be possible to reach this point, because for the modal to be shown,
      // `isSpellcheckEnabled` must be defined.
      log.error('Spellcheck was toggled but its current status was unknown');
      return;
    }
    services.electron.setSpelleckEnabledAndRestart(!isSpellcheckEnabled);
  }

  function handleSwitchCloseToTray(): void {
    if (isCloseToTrayEnabled === undefined) {
      return;
    }
    isCloseToTrayEnabled = !isCloseToTrayEnabled;
    services.electron.setCloseToTrayEnabled(isCloseToTrayEnabled);
  }

  onMount(() => {
    services.electron
      .isCloseToTrayEnabled()
      .then((enabled) => {
        isCloseToTrayEnabled = enabled;
      })
      .catch((error) => {
        log.error(
          `Couldn't get the close to tray setting from electron: ${extractErrorMessage(
            ensureError(error),
            'short',
          )}`,
        );
      });

    services.electron
      .isSpellcheckEnabled()
      .then((enabled) => {
        isSpellcheckEnabled = enabled;
        isSpellcheckEnabledToggleState = enabled ?? false;
      })
      .catch((error) => {
        log.error(
          `Couldn't get information about the spellchecker from electron: ${extractErrorMessage(
            ensureError(error),
            'short',
          )}`,
        );
      });
  });

  const localeDropdownItems = createDropdownItems(getLocaleDropdown(), updateLocale);
  const themeDropdownItems = $derived(createDropdownItems(getThemeDropdown($i18n), updateTheme));
  const showInactiveContacts = $derived(
    settings.inactiveContactsPolicy === InactiveContactsPolicy.SHOW,
  );
</script>

<KeyValueList>
  <KeyValueList.Section
    title={$i18n.t('settings--appearance.label--section-general-appearance', 'General Appearance')}
  >
    <KeyValueList.ItemWithDropdown
      items={themeDropdownItems}
      key={$i18n.t('settings--appearance.label--theme', 'Theme')}
    >
      <Text text={getThemeDropdownLabel($theme, $i18n)} />
    </KeyValueList.ItemWithDropdown>
  </KeyValueList.Section>

  {#if isCloseToTrayEnabled !== undefined}
    <KeyValueList.Section title={$i18n.t('settings--appearance.label--section-window', 'Window')}>
      <KeyValueList.ItemWithSwitch
        checked={isCloseToTrayEnabled}
        key={$i18n.t('settings--appearance.label--close-to-tray-title', 'When Closing the Window')}
        onswitch={() => handleSwitchCloseToTray()}
      >
        <Text
          text={$i18n.t(
            'settings--appearance.label--close-to-tray-value',
            'Keep Running in the Notification Area',
          )}
        />
      </KeyValueList.ItemWithSwitch>
    </KeyValueList.Section>
  {/if}

  <KeyValueList.Section
    title={$i18n.t('settings--appearance.label--section-language-and-region', 'Language & Region')}
  >
    <KeyValueList.ItemWithDropdown
      items={localeDropdownItems}
      key={$i18n.t('settings--appearance.label--locale', 'Language')}
    >
      <Text text={getLocaleDropdownLabel($locale)} />
    </KeyValueList.ItemWithDropdown>

    {#if isSpellcheckEnabled !== undefined}
      <KeyValueList.ItemWithSwitch
        bind:checked={isSpellcheckEnabledToggleState}
        key={$i18n.t('settings--appearance.label--spellcheck', 'Spellcheck')}
        onswitch={() => handleClickToggleSpellcheck()}
      >
        {#if isSpellcheckEnabled}
          <Text
            text={$i18n.t(
              'settings--appearance.prose--spellcheck-turned-on',
              'Spellcheck is currently turned on',
            )}
          />
        {:else}
          <Text
            text={$i18n.t(
              'settings--appearance.prose--spellcheck-turned-off',
              'Spellcheck is currently turned off',
            )}
          />
        {/if}
      </KeyValueList.ItemWithSwitch>
    {/if}

    <KeyValueList.ItemWithSwitch
      checked={settings.use24hTime}
      key={$i18n.t('settings--appearance.label--24-hour-time-format-title', 'Time Format')}
      onswitch={() =>
        // Note: Boolean logic is inverted because we're toggling it
        actions.updateSettings({
          timeFormat: !settings.use24hTime ? TimeFormat.TIME_24H : TimeFormat.TIME_12H,
        })}
    >
      <Text
        text={$i18n.t(
          'settings--appearance.label--24-hour-time-format-value',
          'Enable 24-Hour Time',
        )}
      />
    </KeyValueList.ItemWithSwitch>
  </KeyValueList.Section>

  <KeyValueList.Section title={$i18n.t('settings--appearance.label--contact-list', 'Contact List')}>
    <KeyValueList.ItemWithSwitch
      checked={showInactiveContacts}
      key=""
      onswitch={() =>
        actions.updateSettings({
          inactiveContactsPolicy: InactiveContactsPolicyUtils.fromNumber(
            showInactiveContacts ? 1 : 0,
          ),
        })}
    >
      <Text
        text={$i18n.t(
          'settings--appearance.label--show-inactive-contacts',
          'Show Inactive Contacts',
        )}
      ></Text>
    </KeyValueList.ItemWithSwitch>
  </KeyValueList.Section>
</KeyValueList>

{#if modalState.type === 'none'}
  <!-- Do nothing-->
{:else if modalState.type === 'toggle-spellcheck'}
  <ToggleSpellCheckModal
    {...modalState.props}
    onclickconfirmandrestart={handleClickConfirmAndRestartToggleSpellcheckModal}
    onclose={handleCloseToggleSpellcheckModal}
  />
{:else}
  {svelteUnreachable(modalState)}
{/if}
