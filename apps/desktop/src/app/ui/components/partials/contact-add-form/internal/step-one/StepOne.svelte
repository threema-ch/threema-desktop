<script lang="ts">
  import {onMount} from 'svelte';

  import type {StepOneProps} from '~/app/ui/components/partials/contact-add-form/internal/step-one/props';
  import TopBar from '~/app/ui/components/partials/contact-add-form/internal/top-bar/TopBar.svelte';
  import HiddenSubmit from '~/app/ui/generic/form/HiddenSubmit.svelte';
  import IconText from '~/app/ui/generic/menu/item/IconText.svelte';
  import {i18n} from '~/app/ui/i18n';
  import WizardButton from '~/app/ui/svelte-components/blocks/Button/WizardButton.svelte';
  import MdIcon from '~/app/ui/svelte-components/blocks/Icon/MdIcon.svelte';
  import Text from '~/app/ui/svelte-components/blocks/Input/Text.svelte';
  import type {SvelteNullableBinding} from '~/app/ui/utils/svelte';
  import {isIdentityString} from '~/common/network/types';

  let {
    identity = $bindable(),
    identityFieldError,
    onclickcancel,
    onclickformcancel,
    onformcontinue,
  }: StepOneProps = $props();

  let threemaIdInputComponent = $state<SvelteNullableBinding<Text>>(null);

  const isIdentity = $derived.by(() => {
    if (import.meta.env.BUILD_MODE === 'testing') {
      if (identity.includes(',')) {
        const invalidStrings = identity
          .split(',')
          .map((s) => s.trim())
          .filter((i) => !isIdentityString(i));
        return invalidStrings.length === 0;
      }
    }
    return isIdentityString(identity);
  });

  onMount(() => {
    threemaIdInputComponent?.focus();
  });
</script>

<form
  class="container"
  onsubmit={(event) => {
    event.preventDefault();
    onformcontinue?.();
  }}
>
  <HiddenSubmit />
  <div class="bar">
    <TopBar {onclickcancel} />
  </div>
  <div class="content">
    <span class="note-enter">
      {$i18n.t(
        'contacts.prose--add-contact-instructions',
        'Please enter the {shortAppName} ID of the contact you would like to add:',
        {
          shortAppName: import.meta.env.SHORT_APP_NAME,
        },
      )}
    </span>
    <div
      class="threema-id"
      data-testid="contact-add-identity"
      data-error-type={identityFieldError?.type}
    >
      <Text
        bind:this={threemaIdInputComponent}
        bind:value={identity}
        error={identityFieldError?.message}
        label={$i18n.t('contacts.label--threema-id', '{shortAppName} ID', {
          shortAppName: import.meta.env.SHORT_APP_NAME,
        })}
        maxlength={import.meta.env.BUILD_MODE === 'testing' ? undefined : 8}
        spellcheck={false}
        transform={(value) => value.toLocaleUpperCase()}
      />
    </div>
    <!-- <div
    class="qr-scan"
    on:click={() => {
      // eslint-disable-next-line no-alert
      alert('Not yet implemented (DESK-387)');
    }}
  >
    <IconText>
      <div slot="icon" class="icon wip">
        <MdIcon theme="Filled">qr_code_scanner</MdIcon>
      </div>
      <div slot="text" class="wip">Scan Threema ID</div>
    </IconText>
  </div> -->
    {#if import.meta.env.BUILD_VARIANT === 'work' || import.meta.env.BUILD_VARIANT === 'custom'}
      <hr />
      <span class="note-directory">
        {$i18n.t(
          'contacts.prose--add-contact-instructions-work-directory',
          'Or search a contact in corporate directory and add it to your personal contact list:',
        )}
      </span>
      <button
        class="add-contact"
        onclick={() => {
          // eslint-disable-next-line no-alert
          alert('Not yet implemented (DESK-388)');
        }}
      >
        <IconText>
          {#snippet snippetIcon()}
            <div class="icon">
              <MdIcon theme="Filled">add</MdIcon>
            </div>
          {/snippet}
          {#snippet snippetText()}
            <div>
              {$i18n.t(
                'contacts.action--add-contact-from-work-directory',
                'Add Contact from Directory',
              )}
            </div>
          {/snippet}
        </IconText>
      </button>
    {/if}
  </div>

  <div class="footer">
    <WizardButton data-testid="contact-add-step-one-cancel" onclick={onclickformcancel}>
      {$i18n.t('common.action--cancel', 'Cancel')}
    </WizardButton>

    <WizardButton
      data-testid="contact-add-step-one-next"
      disabled={!isIdentity}
      onclick={(event) => {
        event.preventDefault();
        onformcontinue?.();
      }}
    >
      {$i18n.t('common.action--next', 'Next')}
    </WizardButton>
  </div>
</form>

<style lang="scss">
  @use 'component' as *;

  .container {
    display: grid;
    background-color: var(--t-nav-background-color);
    grid-template:
      'bar' rem(64px)
      'content' auto
      '.' 1fr
      'footer' rem(64px);
    align-content: start;
    overflow: hidden;
    height: 100%;

    .bar {
      grid-area: bar;

      padding: rem(12px) rem(8px);
    }

    .content {
      grid-area: content;

      overflow-y: auto;
      display: flex;
      flex-direction: column;
      align-items: stretch;
      justify-content: start;
      gap: rem(8px);

      .note-enter,
      .note-directory {
        padding: rem(4px) rem(16px) 0;
      }

      .add-contact {
        @extend %neutral-input;
      }

      .threema-id,
      .add-contact {
        padding: 0 rem(16px);
      }

      .icon {
        display: grid;
        place-items: center;
        color: var(--t-color-primary);
      }

      span {
        color: var(--t-text-e2-color);
      }

      hr {
        border: none;
        border-top: rem(1px) solid rgba(#000000, 12%);
        overflow: visible;
        text-align: center;
        margin: rem(8px) rem(8px);
        width: calc(100% - rem(32px));
      }
    }

    .footer {
      grid-area: footer;

      display: flex;
      align-self: stretch;
      align-items: center;
      justify-content: space-between;

      background-color: var(--t-color-primary);
      padding: 0 rem(8px);
    }
  }
</style>
