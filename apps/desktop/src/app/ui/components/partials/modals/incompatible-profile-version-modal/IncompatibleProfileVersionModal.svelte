<script lang="ts">
  import Text from '~/app/ui/components/atoms/text/Text.svelte';
  import Modal from '~/app/ui/components/hocs/modal/Modal.svelte';
  import type {IncompatibleProfileVersionModalProps} from '~/app/ui/components/partials/modals/incompatible-profile-version-modal/props';
  import {i18n} from '~/app/ui/i18n';

  const {services}: IncompatibleProfileVersionModalProps = $props();

  export const foreverPromise: Promise<never> = new Promise<never>(() => {});

  function closeApp(): void {
    services.electron.closeApp();
  }
</script>

<Modal
  wrapper={{
    type: 'card',
    title: $i18n.t('dialog--incompatible-profile-version.label--title', 'Update Required'),
    maxWidth: 460,
    buttons: [
      {
        isFocused: false,
        label: $i18n.t('dialog--common.action--close-app', 'Close App'),
        onclick: closeApp,
        type: 'filled',
      },
    ],
  }}
  options={{
    allowClosingWithEsc: false,
    allowSubmittingWithEnter: false,
  }}
>
  <div class="content">
    <p>
      <Text
        text={$i18n.t(
          'dialog--incompatible-profile-version.prose--description',
          'Your profile has already been used with a newer version of {fullAppName} and cannot be opened with this version anymore. Please install the latest version of {fullAppName} to continue.',
          {
            fullAppName: import.meta.env.APP_NAME,
          },
        )}
      />
    </p>
  </div>
</Modal>

<style lang="scss">
  @use 'component' as *;

  .content {
    padding: 0 rem(16px);

    p:first-child {
      margin-top: 0;
    }

    p:last-child {
      margin-bottom: 0;
    }
  }
</style>
