<!--
  @component Renders a full-size image preview of an image message blob.
-->
<script lang="ts">
  import type {ImagePreviewProps} from '~/app/ui/components/partials/conversation/internal/message-list/internal/message-media-viewer-modal/internal/image-preview/props';
  import {i18n} from '~/app/ui/i18n';

  let {element = $bindable(), image, oncontextmenu}: ImagePreviewProps = $props();

  const ZOOM_MIN = 1;
  const ZOOM_MAX = 8;
  const ZOOM_DOUBLE_CLICK = 2.5;
  const ZOOM_WHEEL_SPEED = 0.0015;

  let scale = $state<number>(ZOOM_MIN);
  let offsetX = $state<number>(0);
  let offsetY = $state<number>(0);
  let baseWidth = $state<number>(0);
  let baseHeight = $state<number>(0);
  let dragging = $state<boolean>(false);

  let dragPointerId: number | undefined = undefined;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartOffsetX = 0;
  let dragStartOffsetY = 0;

  const zoomed = $derived(scale > ZOOM_MIN && baseWidth > 0 && baseHeight > 0);

  function clampOffset(
    value: number,
    size: number,
    viewport: number,
    currentScale: number,
  ): number {
    const limit = Math.max(0, (size * currentScale - viewport) / 2 + viewport / 4);
    return Math.min(limit, Math.max(-limit, value));
  }

  function resetZoom(): void {
    scale = ZOOM_MIN;
    offsetX = 0;
    offsetY = 0;
    baseWidth = 0;
    baseHeight = 0;
    dragging = false;
    dragPointerId = undefined;
  }

  function applyZoom(nextScale: number, clientX: number, clientY: number): void {
    if (element === null || element === undefined) {
      return;
    }
    const clamped = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, nextScale));
    if (clamped === ZOOM_MIN) {
      resetZoom();
      return;
    }
    if (baseWidth === 0 || baseHeight === 0) {
      baseWidth = element.offsetWidth;
      baseHeight = element.offsetHeight;
    }
    const rect = element.getBoundingClientRect();
    const deltaX = clientX - (rect.left + rect.width / 2);
    const deltaY = clientY - (rect.top + rect.height / 2);
    const ratio = 1 - clamped / scale;
    offsetX = clampOffset(offsetX + deltaX * ratio, baseWidth, window.innerWidth, clamped);
    offsetY = clampOffset(offsetY + deltaY * ratio, baseHeight, window.innerHeight, clamped);
    scale = clamped;
  }

  function handleWheel(event: WheelEvent): void {
    event.preventDefault();
    const delta = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * 33 : event.deltaY;
    applyZoom(scale * Math.exp(-delta * ZOOM_WHEEL_SPEED), event.clientX, event.clientY);
  }

  function handleDoubleClick(event: MouseEvent): void {
    applyZoom(zoomed ? ZOOM_MIN : ZOOM_DOUBLE_CLICK, event.clientX, event.clientY);
  }

  function handlePointerDown(event: PointerEvent): void {
    if (event.button !== 0 || !zoomed || element === null || element === undefined) {
      return;
    }
    event.preventDefault();
    dragPointerId = event.pointerId;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    dragStartOffsetX = offsetX;
    dragStartOffsetY = offsetY;
    dragging = true;
    element.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent): void {
    if (dragPointerId !== event.pointerId) {
      return;
    }
    offsetX = clampOffset(
      dragStartOffsetX + event.clientX - dragStartX,
      baseWidth,
      window.innerWidth,
      scale,
    );
    offsetY = clampOffset(
      dragStartOffsetY + event.clientY - dragStartY,
      baseHeight,
      window.innerHeight,
      scale,
    );
  }

  function handlePointerEnd(event: PointerEvent): void {
    if (dragPointerId !== event.pointerId) {
      return;
    }
    dragPointerId = undefined;
    dragging = false;
    if (element !== null && element !== undefined && element.hasPointerCapture(event.pointerId)) {
      element.releasePointerCapture(event.pointerId);
    }
  }

  function resetZoomForImage(_url: string): void {
    resetZoom();
  }

  $effect(() => {
    resetZoomForImage(image.url);
  });

  $effect(() => {
    const target = element;
    if (target === null || target === undefined) {
      return undefined;
    }
    target.addEventListener('wheel', handleWheel, {passive: false});
    window.addEventListener('resize', resetZoom);
    return () => {
      target.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', resetZoom);
    };
  });
</script>

<img
  bind:this={element}
  alt={$i18n.t('dialog--media-message-viewer.hint--full-size-preview', 'Full-size preview')}
  class:dragging
  class:zoomed
  draggable="false"
  {oncontextmenu}
  ondblclick={handleDoubleClick}
  onpointercancel={handlePointerEnd}
  onpointerdown={handlePointerDown}
  onpointermove={handlePointerMove}
  onpointerup={handlePointerEnd}
  src={image.url}
  style:height={zoomed ? `${baseHeight * scale}px` : undefined}
  style:transform={zoomed
    ? `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`
    : undefined}
  style:width={zoomed ? `${baseWidth * scale}px` : undefined}
/>

<style lang="scss">
  @use 'component' as *;

  img {
    @extend %elevation-160;

    grid-area: 1 / 1;
    border-radius: rem(8px);
    display: block;
    object-fit: contain;
    min-width: rem(16px);
    min-height: rem(16px);
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 100%;
    background-color: rgba(var(--cc-modal-dialog-background-color-rgb-triplet), 1);
    cursor: zoom-in;
    user-select: none;

    &.zoomed {
      grid-area: auto;
      position: absolute;
      top: 50%;
      left: 50%;
      max-width: none;
      max-height: none;
      border-radius: 0;
      cursor: grab;
    }

    &.dragging {
      cursor: grabbing;
    }
  }
</style>
