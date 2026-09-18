import Root from './LinearStrip.svelte';
import Icon from './LinearStripIcon.svelte';
import Item from './LinearStripItem.svelte';
import Label from './LinearStripLabel.svelte';

export {linearStripVariants} from './LinearStrip.svelte';
export type {LinearStripProps} from './LinearStrip.svelte';
export type {LinearStripIconProps} from './LinearStripIcon.svelte';
export type {LinearStripItemProps} from './LinearStripItem.svelte';
export type {LinearStripLabelProps} from './LinearStripLabel.svelte';

/**
 * A strip of items laid out along a single axis, with `LinearStrip.Item` as its items, and
 * `LinearStrip.Icon` and `LinearStrip.Label` as the common content of an item (see
 * `LinearStrip.svelte`).
 */
// Components are named in `PascalCase`, unlike other variables and properties.
//
// eslint-disable-next-line @typescript-eslint/naming-convention
export const LinearStrip = Object.assign(Root, {Icon, Item, Label});
