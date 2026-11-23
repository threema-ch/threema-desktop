import {describe, expect, it} from 'vitest';
import {page} from 'vitest/browser';
import {render} from 'vitest-browser-svelte';

import AvatarGrid, {type AvatarGridItem} from './AvatarGrid.svelte';

/**
 * Create an item with the given `label`, along with the `onclick` mock its remove action was
 * created with. Note: The item is removable unless `options.removable` is `false`, in which case it
 * does not provide any actions.
 */
function createItem(label: string): {
    readonly item: AvatarGridItem;
} {
    return {
        item: {
            description: `Profile picture of ${label}`,
            id: label,
            initials: label.slice(0, 2),
            label,
        },
    };
}

describe('AvatarGrid.svelte', () => {
    it('forwards extra props to the underlying element', async () => {
        // Arrange
        const {container} = await render(AvatarGrid, {
            'items': [createItem('Jane Doe').item],
            'data-testid': 'summary',
        });

        // Assert
        expect(container.querySelector('[data-testid="summary"]')).not.toBeNull();
    });

    it('renders one list item per item', async () => {
        // Arrange
        const items = [createItem('Jane Doe').item, createItem('John Doe').item];

        // Act
        await render(AvatarGrid, {items});

        // Assert
        await expect.element(page.getByRole('listitem').first()).toBeInTheDocument();
        expect(page.getByRole('listitem').elements()).toHaveLength(2);
        await expect.element(page.getByText('Jane Doe')).toBeInTheDocument();
        await expect.element(page.getByText('John Doe')).toBeInTheDocument();
    });

    it('renders the initials of an item without a profile picture', async () => {
        // Act
        await render(AvatarGrid, {items: [createItem('Jane Doe').item]});

        // Assert: An exact match, as the label below the avatar starts with the initials.
        await expect.element(page.getByText('Ja', {exact: true})).toBeInTheDocument();
    });

    it('displays the heading if one is given', async () => {
        // Act
        await render(AvatarGrid, {
            heading: '1 of 256 members',
            items: [createItem('Jane Doe').item],
        });

        // Assert
        await expect.element(page.getByText('1 of 256 members')).toBeInTheDocument();
    });
});
