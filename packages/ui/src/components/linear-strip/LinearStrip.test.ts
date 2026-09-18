import {describe, expect, it, vi} from 'vitest';
import {page} from 'vitest/browser';
import {render} from 'vitest-browser-svelte';

import {createRawTextSnippet} from '../../utils/test/create-raw-text-snippet';

import LinearStripFixture from './LinearStrip.fixture.svelte';
import LinearStripItem from './LinearStripItem.svelte';

import {LinearStrip} from './index';

describe('LinearStrip.svelte', () => {
    it('renders start and end items as buttons labelled by their text', async () => {
        // Arrange
        await render(LinearStripFixture, {
            startItems: [
                {icon: {glyph: 'chat_bubble'}, label: 'Chats', active: true},
                {icon: {glyph: 'person'}, label: 'Contacts'},
            ],
            endItems: [{icon: {glyph: 'settings'}, label: 'Settings'}],
        });

        // Assert
        await expect.element(page.getByRole('button', {name: 'Chats'})).toBeInTheDocument();
        await expect.element(page.getByRole('button', {name: 'Contacts'})).toBeInTheDocument();
        await expect.element(page.getByRole('button', {name: 'Settings'})).toBeInTheDocument();
    });

    it('marks the active item with `aria-current="page"`', async () => {
        // Arrange
        await render(LinearStripFixture, {
            startItems: [
                {icon: {glyph: 'chat_bubble'}, label: 'Chats', active: true},
                {icon: {glyph: 'person'}, label: 'Contacts'},
            ],
        });

        // Assert
        await expect
            .element(page.getByRole('button', {name: 'Chats'}))
            .toHaveAttribute('aria-current', 'page');
        await expect
            .element(page.getByRole('button', {name: 'Contacts'}))
            .not.toHaveAttribute('aria-current');
    });

    it('invokes the `onclick` handler when an item is clicked', async () => {
        // Arrange
        const onclick = vi.fn();
        await render(LinearStripFixture, {
            startItems: [{icon: {glyph: 'chat_bubble'}, label: 'Chats', onclick}],
        });

        // Act
        await page.getByRole('button', {name: 'Chats'}).click();

        // Assert
        expect(onclick).toHaveBeenCalledTimes(1);
    });

    it('does not invoke the `onclick` handler when the active item is clicked', async () => {
        // Arrange
        const onclick = vi.fn();
        await render(LinearStripFixture, {
            startItems: [{icon: {glyph: 'chat_bubble'}, label: 'Chats', active: true, onclick}],
        });

        // Act
        await page.getByRole('button', {name: 'Chats'}).click();

        // Assert
        expect(onclick).not.toHaveBeenCalled();
    });

    it('renders the avatar item with its label as accessible name', async () => {
        // Arrange
        await render(LinearStripFixture, {
            startItems: [{icon: {glyph: 'chat_bubble'}, label: 'Chats'}],
            avatar: {initials: 'JD', label: 'Jane Doe'},
        });

        // Assert
        await expect.element(page.getByRole('button', {name: 'Jane Doe'})).toBeInTheDocument();
    });

    describe('orientation', () => {
        it('defaults to a vertical layout', async () => {
            // Arrange
            await render(LinearStrip, {label: 'Nav'});

            // Assert
            const classes = Array.from(page.getByRole('navigation').element().classList);
            expect(classes).toContain('flex-col');
        });

        it('lays regions out horizontally when set to `horizontal`', async () => {
            // Arrange
            await render(LinearStrip, {label: 'Nav', orientation: 'horizontal'});

            // Assert
            const classes = Array.from(page.getByRole('navigation').element().classList);
            expect(classes).toContain('flex-row');
        });
    });

    describe('Item', () => {
        it('renders arbitrary children as its content', async () => {
            // Arrange
            await render(LinearStripItem, {children: createRawTextSnippet('Custom content')});

            // Assert
            await expect
                .element(page.getByRole('button', {name: 'Custom content'}))
                .toBeInTheDocument();
        });

        it('uses the `label` prop as accessible name when given', async () => {
            // Arrange
            await render(LinearStripItem, {
                children: createRawTextSnippet('🔔'),
                label: 'Notifications',
            });

            // Assert
            await expect
                .element(page.getByRole('button', {name: 'Notifications'}))
                .toBeInTheDocument();
        });
    });
});
