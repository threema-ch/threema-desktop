import type {u53} from '@threema/ts-utils/integer/u53';
import {assert} from '@threema/ts-utils/meta/assert';
import {describe, expect, it, type Mock, vi} from 'vitest';
import {userEvent} from 'vitest/browser';
import {render} from 'vitest-browser-svelte';

import VirtualListFixture from './VirtualList.fixture.svelte';

// Note: The types below mirror the fixture's API (and `VirtualListVisibleRangeUpdate`), because the
// type-aware lint rules cannot resolve types declared in `.svelte` files. `svelte-check` verifies
// that they are compatible with the fixture.

interface VisibleRange {
    readonly startIndex: u53;
    readonly endIndex: u53;
    readonly atBottom: boolean;
    readonly atTop: boolean;
}

interface VisibleRangeUpdate {
    readonly previous?: VisibleRange;
    readonly current: VisibleRange;
}

interface FixtureItem {
    readonly id: unknown;
    readonly label: string;
}

interface FixtureProps {
    readonly items: FixtureItem[];
    readonly onrangechange?: (update: VisibleRangeUpdate) => void;
    readonly isMoreDataAvailable?: boolean;
    readonly loadMoreThreshold?: u53;
    readonly onLoadMore?: () => Promise<void>;
    readonly bufferSize?: u53;
    readonly virtualized?: boolean;
}

interface ScrollOptions {
    readonly smoothScroll?: boolean;
    readonly align?: 'top' | 'bottom' | 'nearest' | 'center';
}

interface FixtureHandle {
    readonly scrollToIndex: (index: u53, options?: ScrollOptions) => Promise<void>;
    readonly scrollToId: (id: unknown, options?: ScrollOptions) => Promise<void>;
}

type Rerender = (props: Partial<FixtureProps>) => Promise<void>;

type RangeChangeMock = Mock<(update: VisibleRangeUpdate) => void>;

/**
 * Number of items which fit into the fixture's viewport (`200px` viewport, `40px` rows).
 */
const ITEMS_PER_VIEWPORT = 5;

function createItems(count: u53): FixtureItem[] {
    return Array.from({length: count}, (_, index) => ({id: `id-${index}`, label: `Item ${index}`}));
}

/**
 * Render the fixture and wait until the initial range has been dispatched.
 */
async function renderVirtualList(props: FixtureProps): Promise<{
    readonly component: FixtureHandle;
    readonly container: HTMLElement;
    readonly rerender: Rerender;
    readonly onrangechange: RangeChangeMock;
}> {
    const onrangechange: RangeChangeMock = vi.fn();
    const {
        component,
        container,
        rerender,
    }: {
        readonly component: FixtureHandle;
        readonly container: HTMLElement;
        readonly rerender: Rerender;
    } = await render(VirtualListFixture, {onrangechange, ...props});
    await vi.waitFor(() => {
        expect(onrangechange).toHaveBeenCalled();
    });

    return {component, container, rerender, onrangechange};
}

/**
 * Returns the indices of all items which are currently rendered, in DOM order.
 */
function getRenderedIndices(container: HTMLElement): u53[] {
    return Array.from(container.querySelectorAll<HTMLElement>('[data-index]'), (element) =>
        Number(element.dataset.index),
    );
}

function getViewport(container: HTMLElement): HTMLElement {
    const element = container.querySelector('[data-svl-viewport]');
    assert(element instanceof HTMLElement, 'Expected the virtual list to render a viewport');

    return element;
}

/**
 * Returns the item index at the top and bottom edge of the viewport, derived from the scroll
 * position.
 */
function getViewportEdges(container: HTMLElement): {readonly top: u53; readonly bottom: u53} {
    const viewport = getViewport(container);
    const rowHeight = viewport.clientHeight / ITEMS_PER_VIEWPORT;

    return {
        top: Math.round(viewport.scrollTop / rowHeight),
        bottom: Math.round((viewport.scrollTop + viewport.clientHeight) / rowHeight) - 1,
    };
}

function getLastUpdate(onrangechange: RangeChangeMock): VisibleRangeUpdate {
    const update = onrangechange.mock.lastCall?.[0];
    assert(update !== undefined, 'Expected `onrangechange` to have been called');

    return update;
}

/**
 * Returns a promise which never settles, i.e. a load which never finishes. Prevents `onLoadMore` from
 * being triggered in an infinite loop, as no test actually loads more items.
 */
async function createPendingPromise(): Promise<void> {
    await new Promise<void>(() => {});
}

/**
 * Wait until the virtual list has settled, i.e. until no further range changes are dispatched.
 */
async function settle(): Promise<void> {
    for (let frame = 0; frame < 5; frame++) {
        await new Promise<void>((resolve) => {
            requestAnimationFrame(() => resolve());
        });
    }
}

describe('VirtualList.svelte', () => {
    describe('rendering', () => {
        it('only renders the items which fit into the viewport', async () => {
            // Act
            const {container} = await renderVirtualList({items: createItems(100)});
            await settle();

            // Assert: The rows which fit, plus a (hidden) partially visible row at the bottom.
            expect(getRenderedIndices(container)).toEqual([0, 1, 2, 3, 4, 5]);
        });

        it('passes each item and its index in `items` to the snippet', async () => {
            // Act
            const {container} = await renderVirtualList({items: createItems(3)});

            // Assert
            const elements = Array.from(container.querySelectorAll<HTMLElement>('[data-index]'));
            expect(elements.map((element) => [element.dataset.index, element.textContent])).toEqual(
                [
                    ['0', 'Item 0'],
                    ['1', 'Item 1'],
                    ['2', 'Item 2'],
                ],
            );
        });

        it('renders additional offscreen items according to `bufferSize`', async () => {
            // Arrange
            const {container: withoutBuffer} = await renderVirtualList({items: createItems(100)});
            await settle();
            const countWithoutBuffer = getRenderedIndices(withoutBuffer).length;

            // Act
            const {container: withBuffer} = await renderVirtualList({
                items: createItems(100),
                bufferSize: 3,
            });
            await settle();

            // Assert
            expect(getRenderedIndices(withBuffer).length).toBe(countWithoutBuffer + 3);
        });

        it('renders updated items', async () => {
            // Arrange
            const {container, rerender} = await renderVirtualList({items: createItems(3)});

            // Act
            await rerender({items: [{id: 'other', label: 'Other item'}]});

            // Assert
            await vi.waitFor(() => {
                expect(container.textContent).toContain('Other item');
                expect(getRenderedIndices(container)).toEqual([0]);
            });
        });
    });

    describe('onrangechange', () => {
        it('is dispatched once after mount with the initial range', async () => {
            // Act
            const {container, onrangechange} = await renderVirtualList({items: createItems(100)});
            await settle();

            // Assert
            expect(onrangechange).toHaveBeenCalledOnce();
            const indices = getRenderedIndices(container);
            expect(getLastUpdate(onrangechange)).toEqual({
                previous: undefined,
                current: {
                    startIndex: 0,
                    endIndex: indices.length,
                    atTop: true,
                    atBottom: false,
                },
            });
        });

        it('reports a list which fits into the viewport as both at the top and at the bottom', async () => {
            // Act
            const {onrangechange} = await renderVirtualList({items: createItems(3)});
            await settle();

            // Assert
            expect(getLastUpdate(onrangechange).current).toEqual({
                startIndex: 0,
                endIndex: 3,
                atTop: true,
                atBottom: true,
            });
        });

        it('is dispatched with the previous range when the user scrolls', async () => {
            // Arrange
            const {container, onrangechange} = await renderVirtualList({
                items: createItems(100),
            });
            await settle();
            const initial = getLastUpdate(onrangechange).current;

            // Act
            getViewport(container).scrollTop = 400;
            await vi.waitFor(() => {
                expect(getLastUpdate(onrangechange).current.startIndex).toBe(10);
            });

            // Assert
            const update = getLastUpdate(onrangechange);
            expect(onrangechange.mock.calls[1]?.[0].previous).toEqual(initial);
            expect(update.current.atTop).toBe(false);
            expect(update.current.atBottom).toBe(false);
            expect(update.current.endIndex).toBe(10 + getRenderedIndices(container).length);
            const previousUpdate = onrangechange.mock.calls.at(-2)?.[0];
            expect(update.previous).toEqual(previousUpdate?.current);
        });

        it('reports when the list is scrolled to the very bottom', async () => {
            // Arrange
            const {container, onrangechange} = await renderVirtualList({
                items: createItems(100),
            });

            // Act
            const viewport = getViewport(container);
            viewport.scrollTop = viewport.scrollHeight;

            // Assert
            await vi.waitFor(() => {
                expect(getLastUpdate(onrangechange).current).toMatchObject({
                    endIndex: 100,
                    atTop: false,
                    atBottom: true,
                });
            });
        });
    });

    describe('scrollToIndex', () => {
        it('scrolls the item to the top of the viewport by default', async () => {
            // Arrange
            const {component, container} = await renderVirtualList({items: createItems(100)});

            // Act
            await component.scrollToIndex(50);

            // Assert
            expect(getViewportEdges(container).top).toBe(50);
            expect(getRenderedIndices(container)).toContain(50);
        });

        it('aligns the item according to `align`', async () => {
            // Arrange
            const {component, container} = await renderVirtualList({items: createItems(100)});

            // Act
            await component.scrollToIndex(50, {align: 'bottom'});

            // Assert
            expect(getViewportEdges(container).bottom).toBe(50);

            // Act
            await component.scrollToIndex(20, {align: 'center'});

            // Assert
            const {top, bottom} = getViewportEdges(container);
            expect((top + bottom) / 2).toBe(20);

            // Act
            await component.scrollToIndex(80, {align: 'top'});

            // Assert
            expect(getViewportEdges(container).top).toBe(80);
        });

        it('renders the items above an item which cannot be scrolled to the top', async () => {
            // Arrange
            const {component, container, onrangechange} = await renderVirtualList({
                items: createItems(100),
            });

            for (const index of [99, 98]) {
                // Act
                await component.scrollToIndex(index);

                // Assert
                expect(getViewportEdges(container)).toEqual({top: 95, bottom: 99});
                expect(getRenderedIndices(container).slice(0, 5)).toEqual([95, 96, 97, 98, 99]);
                expect(getLastUpdate(onrangechange).current).toEqual({
                    startIndex: 95,
                    endIndex: 100,
                    atTop: false,
                    atBottom: true,
                });

                // Arrange: Scroll back up, so that the next iteration starts from the top again.
                await component.scrollToIndex(0);
            }
        });

        it('does not scroll with `align: nearest` if the item is already rendered', async () => {
            // Arrange
            const {component, container, onrangechange} = await renderVirtualList({
                items: createItems(100),
            });
            await settle();
            onrangechange.mockClear();

            // Act
            await component.scrollToIndex(2, {align: 'nearest'});

            // Assert
            expect(getViewport(container).scrollTop).toBe(0);
            expect(onrangechange).not.toHaveBeenCalled();
        });

        it('scrolls with `align: nearest` if the item is not rendered', async () => {
            // Arrange
            const {component, container} = await renderVirtualList({items: createItems(100)});

            // Act
            await component.scrollToIndex(50, {align: 'nearest'});

            // Assert
            expect(getRenderedIndices(container)).toContain(50);
        });

        it('only dispatches the final range once scrolling has finished', async () => {
            // Arrange
            const {component, container, onrangechange} = await renderVirtualList({
                items: createItems(100),
            });
            await settle();
            const initial = getLastUpdate(onrangechange).current;
            onrangechange.mockClear();

            // Act
            await component.scrollToIndex(50, {smoothScroll: true});

            // Assert
            expect(onrangechange).toHaveBeenCalledOnce();
            const indices = getRenderedIndices(container);
            expect(getLastUpdate(onrangechange)).toEqual({
                previous: initial,
                current: {
                    startIndex: indices[0],
                    endIndex: (indices.at(-1) ?? 0) + 1,
                    atTop: false,
                    atBottom: false,
                },
            });
            expect(getViewportEdges(container).top).toBe(50);
        });

        it('ignores the call if the index is out of bounds', async () => {
            // Arrange
            const {component, container, onrangechange} = await renderVirtualList({
                items: createItems(100),
            });
            await settle();
            onrangechange.mockClear();

            // Act
            await component.scrollToIndex(100);

            // Assert
            await settle();
            expect(getViewport(container).scrollTop).toBe(0);
            expect(onrangechange).not.toHaveBeenCalled();
        });

        it('ignores the call while another programmatic scroll is in progress', async () => {
            // Arrange
            const {component, container} = await renderVirtualList({items: createItems(100)});

            // Act
            const first = component.scrollToIndex(50, {smoothScroll: true});
            await component.scrollToIndex(10);
            await first;

            // Assert
            expect(getViewportEdges(container).top).toBe(50);
        });

        it('accepts a new call once the previous programmatic scroll has finished', async () => {
            // Arrange
            const {component, container} = await renderVirtualList({items: createItems(100)});
            await component.scrollToIndex(50);

            // Act
            await component.scrollToIndex(10);

            // Assert
            expect(getViewportEdges(container).top).toBe(10);
        });

        it('resolves and dispatches the final range if scrolling is interrupted by keyboard input', async () => {
            // Arrange
            const {component, container, onrangechange} = await renderVirtualList({
                items: createItems(100),
            });
            await settle();
            onrangechange.mockClear();
            const viewport = getViewport(container);
            viewport.focus();

            // Act
            const scrolling = component.scrollToIndex(50, {smoothScroll: true});
            await userEvent.keyboard('{End}');
            await scrolling;

            // Assert
            await vi.waitFor(() => {
                expect(getLastUpdate(onrangechange).current).toMatchObject({
                    endIndex: 100,
                    atBottom: true,
                });
            });
        });
    });

    describe('scrollToId', () => {
        it('scrolls to the item with the given id', async () => {
            // Arrange
            const {component, container} = await renderVirtualList({items: createItems(100)});

            // Act
            await component.scrollToId('id-50');

            // Assert
            expect(getViewportEdges(container).top).toBe(50);
        });

        it('passes the scroll options on', async () => {
            // Arrange
            const {component, container} = await renderVirtualList({items: createItems(100)});

            // Act
            await component.scrollToId('id-50', {align: 'bottom'});

            // Assert
            expect(getViewportEdges(container).bottom).toBe(50);
        });

        it('ignores the call if no item with the given id exists', async () => {
            // Arrange
            const {component, container, onrangechange} = await renderVirtualList({
                items: createItems(100),
            });
            await settle();
            onrangechange.mockClear();

            // Act
            await component.scrollToId('unknown');

            // Assert
            await settle();
            expect(getViewport(container).scrollTop).toBe(0);
            expect(onrangechange).not.toHaveBeenCalled();
        });

        it('compares ids by identity', async () => {
            // Arrange
            const id = {key: 'object-id'};
            const items = createItems(100);
            items[50] = {id, label: 'Item with object id'};
            const {component, container} = await renderVirtualList({items});

            // Act
            await component.scrollToId({key: 'object-id'});

            // Assert
            expect(getViewport(container).scrollTop).toBe(0);

            // Act
            await component.scrollToId(id);

            // Assert
            expect(getViewportEdges(container).top).toBe(50);
        });
    });

    describe('onLoadMore', () => {
        it('is not triggered by default', async () => {
            // Arrange
            const onLoadMore = vi.fn(createPendingPromise);
            const {component} = await renderVirtualList({items: createItems(20), onLoadMore});

            // Act
            await component.scrollToIndex(19);
            await settle();

            // Assert
            expect(onLoadMore).not.toHaveBeenCalled();
        });

        it('is not triggered before the threshold is met', async () => {
            // Arrange
            const onLoadMore = vi.fn(createPendingPromise);

            // Act
            await renderVirtualList({
                items: createItems(20),
                isMoreDataAvailable: true,
                onLoadMore,
            });
            await settle();

            // Assert
            expect(onLoadMore).not.toHaveBeenCalled();
        });

        it('is triggered once the default threshold of one item is met', async () => {
            // Arrange
            const onLoadMore = vi.fn(createPendingPromise);
            const {component} = await renderVirtualList({
                items: createItems(20),
                isMoreDataAvailable: true,
                onLoadMore,
            });

            // Act: Renders items 12 to 17 (including the partially visible row at the bottom), which
            // leaves two items below the rendered range.
            await component.scrollToIndex(12);
            await settle();

            // Assert
            expect(onLoadMore).not.toHaveBeenCalled();

            // Act: Leaves one item below the rendered range.
            await component.scrollToIndex(13);

            // Assert
            await vi.waitFor(() => {
                expect(onLoadMore).toHaveBeenCalledOnce();
            });
        });

        it('is triggered according to `loadMoreThreshold`', async () => {
            // Arrange
            const onLoadMore = vi.fn(createPendingPromise);
            const {component} = await renderVirtualList({
                items: createItems(20),
                isMoreDataAvailable: true,
                loadMoreThreshold: 5,
                onLoadMore,
            });

            // Act: Renders items 8 to 13, which leaves six items below the rendered range.
            await component.scrollToIndex(8);
            await settle();

            // Assert
            expect(onLoadMore).not.toHaveBeenCalled();

            // Act: Leaves five items below the rendered range.
            await component.scrollToIndex(9);

            // Assert
            await vi.waitFor(() => {
                expect(onLoadMore).toHaveBeenCalledOnce();
            });
        });

        it('is not triggered again until the returned promise has settled', async () => {
            // Arrange
            let finishLoading: (() => void) | undefined;
            const onLoadMore = vi.fn(createPendingPromise).mockImplementationOnce(
                async () =>
                    await new Promise<void>((resolve) => {
                        finishLoading = resolve;
                    }),
            );
            const {container, rerender} = await renderVirtualList({
                items: createItems(20),
                isMoreDataAvailable: true,
                loadMoreThreshold: 5,
                onLoadMore,
            });
            const viewport = getViewport(container);

            // Act
            viewport.scrollTop = viewport.scrollHeight;
            await vi.waitFor(() => {
                expect(onLoadMore).toHaveBeenCalledOnce();
            });
            viewport.scrollTop = 0;
            await settle();
            viewport.scrollTop = viewport.scrollHeight;
            await settle();

            // Assert
            expect(onLoadMore).toHaveBeenCalledOnce();

            // Act: Load three more items, which leaves the rendered range within the threshold.
            await rerender({items: createItems(23)});
            await settle();

            // Assert
            expect(onLoadMore).toHaveBeenCalledOnce();

            // Act
            finishLoading?.();

            // Assert
            await vi.waitFor(() => {
                expect(onLoadMore).toHaveBeenCalledTimes(2);
            });
        });

        // A load which added no items (e.g. an empty page or a failed request) would otherwise be
        // retried immediately, in an infinite loop, as the threshold stays met.
        describe('after a load which added no items', () => {
            async function renderStalledVirtualList(): Promise<{
                readonly container: HTMLElement;
                readonly rerender: Rerender;
                readonly onLoadMore: Mock<() => Promise<void>>;
            }> {
                const onLoadMore = vi.fn(async () => {});
                const {container, rerender} = await renderVirtualList({
                    items: createItems(20),
                    isMoreDataAvailable: true,
                    loadMoreThreshold: 5,
                    onLoadMore,
                });
                const viewport = getViewport(container);
                viewport.scrollTop = viewport.scrollHeight;
                await vi.waitFor(() => {
                    expect(onLoadMore).toHaveBeenCalledOnce();
                });
                await settle();

                return {container, rerender, onLoadMore};
            }

            it('is not triggered again while the rendered range stays the same', async () => {
                // Arrange
                const {onLoadMore} = await renderStalledVirtualList();

                // Act
                await settle();

                // Assert
                expect(onLoadMore).toHaveBeenCalledOnce();
            });

            it('is triggered again once the rendered range leaves the threshold and returns', async () => {
                // Arrange
                const {container, onLoadMore} = await renderStalledVirtualList();
                const viewport = getViewport(container);

                // Act
                viewport.scrollTop = 0;
                await settle();
                viewport.scrollTop = viewport.scrollHeight;

                // Assert
                await vi.waitFor(() => {
                    expect(onLoadMore).toHaveBeenCalledTimes(2);
                });
            });

            it('is triggered again once the items change', async () => {
                // Arrange
                const {rerender, onLoadMore} = await renderStalledVirtualList();

                // Act: Leaves the rendered range within the threshold.
                await rerender({items: createItems(21)});

                // Assert
                await vi.waitFor(() => {
                    expect(onLoadMore).toHaveBeenCalledTimes(2);
                });
            });
        });

        it('is not triggered if no more data is available', async () => {
            // Arrange
            const onLoadMore = vi.fn(createPendingPromise);
            const {container} = await renderVirtualList({
                items: createItems(20),
                isMoreDataAvailable: false,
                onLoadMore,
            });

            // Act
            const viewport = getViewport(container);
            viewport.scrollTop = viewport.scrollHeight;
            await settle();

            // Assert
            expect(onLoadMore).not.toHaveBeenCalled();
        });

        // Loading more data without ever reporting that no more data is available would trigger
        // `onLoadMore` in an infinite loop, as the threshold stays met.
        it('stops being triggered once `isMoreDataAvailable` is set to `false`', async () => {
            // Arrange
            let items = createItems(3);
            const {rerender}: {readonly rerender: Rerender} = await render(VirtualListFixture, {
                items,
                isMoreDataAvailable: true,
                onLoadMore: async () => {
                    // Load asynchronously (i.e. not within the effect which triggered loading).
                    await new Promise<void>((resolve) => {
                        setTimeout(resolve);
                    });
                    items = createItems(items.length + 3);
                    await rerender({items, isMoreDataAvailable: items.length < 9});
                },
            });

            // Assert
            await vi.waitFor(() => {
                expect(items).toHaveLength(9);
            });
            await settle();
            expect(items).toHaveLength(9);
        });
    });
    describe('virtualized: false', () => {
        /**
         * Render the fixture with virtualization disabled. Does not wait for `onrangechange`, as it
         * is never dispatched in this mode.
         */
        async function renderNonVirtualizedList(props: FixtureProps): Promise<{
            readonly component: FixtureHandle;
            readonly container: HTMLElement;
            readonly rerender: Rerender;
            readonly onrangechange: RangeChangeMock;
        }> {
            const onrangechange: RangeChangeMock = vi.fn();
            const {
                component,
                container,
                rerender,
            }: {
                readonly component: FixtureHandle;
                readonly container: HTMLElement;
                readonly rerender: Rerender;
            } = await render(VirtualListFixture, {onrangechange, ...props, virtualized: false});
            await settle();

            return {component, container, rerender, onrangechange};
        }

        it('renders all items, including those beyond the viewport', async () => {
            // Act
            const {container} = await renderNonVirtualizedList({
                items: createItems(ITEMS_PER_VIEWPORT * 2),
            });

            // Assert
            expect(getRenderedIndices(container)).toEqual(
                Array.from({length: ITEMS_PER_VIEWPORT * 2}, (_, index) => index),
            );
            expect(container.querySelector('[data-svl-viewport]')).toBeNull();
        });

        it('renders updated items', async () => {
            // Arrange
            const {container, rerender} = await renderNonVirtualizedList({items: createItems(3)});

            // Act
            await rerender({items: createItems(8)});

            // Assert
            expect(getRenderedIndices(container)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);

            // Act
            await rerender({items: [{id: 'other', label: 'Other item'}]});

            // Assert
            expect(container.textContent).toContain('Other item');
            expect(getRenderedIndices(container)).toEqual([0]);
        });

        it('does not dispatch `onrangechange`', async () => {
            // Act
            const {onrangechange} = await renderNonVirtualizedList({items: createItems(100)});

            // Assert
            expect(onrangechange).not.toHaveBeenCalled();
        });

        it('ignores calls to `scrollToIndex` and `scrollToId`', async () => {
            // Arrange
            const {component, onrangechange} = await renderNonVirtualizedList({
                items: createItems(100),
            });

            // Act
            await component.scrollToIndex(50);
            await component.scrollToId('id-50');
            await settle();

            // Assert
            expect(onrangechange).not.toHaveBeenCalled();
        });
    });
    describe('virtualized: false', () => {
        /**
         * Render the fixture with virtualization disabled. Does not wait for `onrangechange`, as it
         * is never dispatched in this mode.
         */
        async function renderNonVirtualizedList(props: FixtureProps): Promise<{
            readonly component: FixtureHandle;
            readonly container: HTMLElement;
            readonly rerender: Rerender;
            readonly onrangechange: RangeChangeMock;
        }> {
            const onrangechange: RangeChangeMock = vi.fn();
            const {
                component,
                container,
                rerender,
            }: {
                readonly component: FixtureHandle;
                readonly container: HTMLElement;
                readonly rerender: Rerender;
            } = await render(VirtualListFixture, {onrangechange, ...props, virtualized: false});
            await settle();

            return {component, container, rerender, onrangechange};
        }

        it('renders all items, including those beyond the viewport', async () => {
            // Act
            const {container} = await renderNonVirtualizedList({
                items: createItems(ITEMS_PER_VIEWPORT * 2),
            });

            // Assert
            expect(getRenderedIndices(container)).toEqual(
                Array.from({length: ITEMS_PER_VIEWPORT * 2}, (_, index) => index),
            );
            expect(container.querySelector('[data-svl-viewport]')).toBeNull();
        });

        it('renders updated items', async () => {
            // Arrange
            const {container, rerender} = await renderNonVirtualizedList({items: createItems(3)});

            // Act
            await rerender({items: createItems(8)});

            // Assert
            expect(getRenderedIndices(container)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);

            // Act
            await rerender({items: [{id: 'other', label: 'Other item'}]});

            // Assert
            expect(container.textContent).toContain('Other item');
            expect(getRenderedIndices(container)).toEqual([0]);
        });

        it('does not dispatch `onrangechange`', async () => {
            // Act
            const {onrangechange} = await renderNonVirtualizedList({items: createItems(100)});

            // Assert
            expect(onrangechange).not.toHaveBeenCalled();
        });

        it('ignores calls to `scrollToIndex` and `scrollToId`', async () => {
            // Arrange
            const {component, onrangechange} = await renderNonVirtualizedList({
                items: createItems(100),
            });

            // Act
            await component.scrollToIndex(50);
            await component.scrollToId('id-50');
            await settle();

            // Assert
            expect(onrangechange).not.toHaveBeenCalled();
        });
    });
});
