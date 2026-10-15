<!--
  @component Renders search results (conversations, messages, and receivers) for a given search
  term.
-->
<script lang="ts">
  import {globals} from '~/app/globals';
  import ConversationPreviewList from '~/app/ui/components/partials/conversation-preview-list/ConversationPreviewList.svelte';
  import MessagePreviewList from '~/app/ui/components/partials/message-preview-list/MessagePreviewList.svelte';
  import type {SearchResultListProps} from '~/app/ui/components/partials/search-result-list/props';
  import {
    conversationSearchResultSetStoreToConversationPreviewListPropsStore,
    messageSearchResultSetStoreToMessagePreviewListPropsStore,
  } from '~/app/ui/components/partials/search-result-list/transformers';
  import {i18n} from '~/app/ui/i18n';
  import MdIcon from '~/app/ui/svelte-components/blocks/Icon/MdIcon.svelte';
  import {reactive} from '~/app/ui/utils/svelte';
  import {assertUnreachable} from '~/common/utils/assert';
  import type {Remote} from '~/common/utils/endpoint';
  import {type IQueryableStore, ReadableStore} from '~/common/utils/store';
  import type {SearchViewModelBundle} from '~/common/viewmodel/search/nav';
  import type {SearchParams} from '~/common/viewmodel/search/nav/controller';

  const {uiLogging} = globals.unwrap();
  const log = uiLogging.logger('ui.component.search-result-list');

  const {searchTerm, services}: SearchResultListProps = $props();

  const {
    backend: {viewModel},
  } = services;

  const DEFAULT_SEARCH_PARAMS = {
    term: undefined,
    limits: {
      conversations: 5,
      messages: 5,
      receivers: 5,
    },
  };

  // Contents of `SearchViewModelBundle`.
  let viewModelController: Remote<SearchViewModelBundle>['viewModelController'] | undefined =
    undefined;

  let viewModelStore = $state<
    IQueryableStore<ReturnType<Remote<SearchViewModelBundle>['viewModelStore']['get']> | undefined>
  >(new ReadableStore(undefined));

  let searchParams = $state<SearchParams>(DEFAULT_SEARCH_PARAMS);

  viewModel
    .search()
    .then((loadedViewModelBundle) => {
      viewModelController = loadedViewModelBundle.viewModelController;
      viewModelStore = loadedViewModelBundle.viewModelStore;
      // To avoid an ordering problem where the `viewModelBundle` is loaded too late, we explicitly
      // set the parameter here again.
      handleChangeSearchTerm(searchTerm);
    })
    .catch((error: unknown) => {
      log.error('Loading search view model bundle failed', error);
    });

  /**
   * Refresh search results.
   */
  export function refresh(): void {
    viewModelController?.refresh().catch(assertUnreachable);
  }

  function handleClickSearchMoreConversationsButton(): void {
    searchParams = {
      ...searchParams,
      limits: {
        ...searchParams.limits,
        conversations:
          (searchParams.limits.conversations ?? DEFAULT_SEARCH_PARAMS.limits.conversations) + 10,
      },
    };
  }

  function handleClickSearchMoreMessagesButton(): void {
    searchParams = {
      ...searchParams,
      limits: {
        ...searchParams.limits,
        messages: (searchParams.limits.messages ?? DEFAULT_SEARCH_PARAMS.limits.messages) + 10,
      },
    };
  }

  function handleChangeSearchTerm(currentSearchTerm: string | undefined): void {
    if (currentSearchTerm === undefined || currentSearchTerm === '') {
      // Search was cleared, so we set the params back to the default.
      searchParams = DEFAULT_SEARCH_PARAMS;
    } else {
      searchParams = {
        ...searchParams,
        term: currentSearchTerm,
      };
    }
  }

  async function handleChangeSearchParams(
    currentSearchParams: SearchParams | undefined,
  ): Promise<void> {
    if (currentSearchParams === undefined) {
      // Reset search back to defaults to clear the search.
      await viewModelController?.setSearchParams(DEFAULT_SEARCH_PARAMS);
    } else {
      // Because Svelte `$state` uses proxies under the hood, the current value needs to be
      // unwrapped to make it serializable for sending it to the backend.
      const unproxiedSearchParams = $state.snapshot(currentSearchParams);
      await viewModelController?.setSearchParams(unproxiedSearchParams);
    }
  }

  // Current search results.
  const conversationSearchResults = $derived($viewModelStore?.conversationSearchResults);
  const conversationPreviewListProps = $derived(
    conversationSearchResults === undefined
      ? undefined
      : conversationSearchResultSetStoreToConversationPreviewListPropsStore(
          conversationSearchResults,
          $i18n,
          searchParams.limits.conversations === undefined
            ? undefined
            : searchParams.limits.conversations - 1,
        ),
  );

  const messageSearchResults = $derived($viewModelStore?.messageSearchResults);
  const messagePreviewListProps = $derived(
    messageSearchResults === undefined
      ? undefined
      : messageSearchResultSetStoreToMessagePreviewListPropsStore(
          messageSearchResults,
          $i18n,
          searchParams.limits.messages === undefined ? undefined : searchParams.limits.messages - 1,
        ),
  );

  const isEmpty = $derived(
    $conversationPreviewListProps?.items.length === 0 &&
      $messagePreviewListProps?.items.length === 0,
  );

  $effect(() => {
    reactive(() => handleChangeSearchTerm(searchTerm), [searchTerm]);
  });

  $effect(() => {
    handleChangeSearchParams(searchParams).catch(assertUnreachable);
  });
</script>

<div class="container">
  {#if isEmpty}
    <p class="empty">
      {$i18n.t('search.prose--no-results', 'No results found.')}
    </p>
  {:else}
    {#if $conversationPreviewListProps !== undefined && $conversationPreviewListProps.items.length > 0}
      <div class="section conversations">
        <p class="heading">
          {$i18n.t('search.label--title-conversations', 'Chats')}
        </p>

        <ConversationPreviewList
          {...$conversationPreviewListProps}
          highlights={searchParams.term}
          {services}
          // TODO(DESK-2276): Consolidate ConversationPreviewList in SearchResultList.
          virtualized={false}
          actions={{
            ensureContactAcquaintanceLevelDirect: async (receiverLookup) => {
              try {
                await viewModelController?.setAcquaintanceLevelDirect(receiverLookup);
              } catch (error) {
                log.error('Failed to set acquaintance level to direct', error);
              }
            },
          }}
        />

        {#if ($conversationSearchResults?.size ?? 0) >= (searchParams.limits.conversations ?? DEFAULT_SEARCH_PARAMS.limits.conversations)}
          <button class="expand" onclick={handleClickSearchMoreConversationsButton}>
            {$i18n.t('search.action--search-more', 'Find more')}
            <span class="icon">
              <MdIcon theme="Outlined">expand_more</MdIcon>
            </span>
          </button>
        {/if}
      </div>
    {/if}

    {#if $messagePreviewListProps !== undefined && $messagePreviewListProps.items.length > 0}
      <div class="section messages">
        <p class="heading">
          {$i18n.t('search.label--title-messages', 'Messages')}
        </p>

        <div class="list">
          <MessagePreviewList
            {...$messagePreviewListProps}
            highlights={searchParams.term}
            {services}
          />
        </div>

        {#if ($messageSearchResults?.size ?? 0) >= (searchParams.limits.messages ?? DEFAULT_SEARCH_PARAMS.limits.messages)}
          <button class="expand" onclick={handleClickSearchMoreMessagesButton}>
            {$i18n.t('search.action--search-more')}

            <span class="icon">
              <MdIcon theme="Outlined">expand_more</MdIcon>
            </span>
          </button>
        {/if}
      </div>
    {/if}
  {/if}
</div>

<style lang="scss">
  @use 'component' as *;

  .container {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: start;

    .empty {
      color: var(--t-text-e2-color);
      margin: rem(8px) 0 0 0;
      padding: rem(12px) rem(6px) rem(12px) rem(16px);
    }

    .section {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      justify-content: start;
      padding: rem(16px) 0 rem(12px) 0;

      .heading {
        font-size: rem(16px);
        font-weight: 400;
        margin: 0;
        padding: 0 rem(4px) rem(16px) rem(16px);
      }

      .expand {
        @include clicktarget-button-rect;

        & {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: rem(12px);

          color: var(--t-text-e2-color);
          margin: rem(8px) 0 0 0;
          padding: rem(12px) 0;
        }

        .icon {
          --c-icon-font-size: #{rem(24px)};
          display: grid;
          place-items: center;
          color: var(--t-color-primary);
        }

        &:hover {
          background-color: var(--ic-list-element-background-color--hover);
        }
      }

      &:not(:last-child) {
        margin-bottom: rem(8px);
        border-bottom: 1px solid var(--ic-divider-background-color);
      }

      &.messages {
        .heading {
          padding-bottom: rem(4px);
        }

        .list {
          padding: 0 rem(6px) rem(12px) rem(16px);
        }
      }
    }
  }
</style>
