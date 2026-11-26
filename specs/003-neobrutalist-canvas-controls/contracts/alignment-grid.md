# Contract: Alignment & Magnetic Grid

This document defines the mathematical models for widget centering, edge alignment, and magnetic grid snapping.

## Centering Equations

All calculations use percentage values relative to the viewport (`0` to `100%`).

Given an active widget $W$ with properties $(x, y, w, h)$:

1. **Center Horizontally (`[C-X]`)**:
   $$x' = \text{clamp}\left(\text{round}\left(\frac{100 - w}{2}\right), 0, 100 - w\right)$$
   $y' = y$

2. **Center Vertically (`[C-Y]`)**:
   $x' = x$
   $$y' = \text{clamp}\left(\text{round}\left(\frac{100 - h}{2}\right), 0, 100 - h\right)$$

3. **Center Both (`[CENTER]`)**:
   Applies both horizontal and vertical centering simultaneously:
   $$x' = \text{clamp}\left(\text{round}\left(\frac{100 - w}{2}\right), 0, 100 - w\right)$$
   $$y' = \text{clamp}\left(\text{round}\left(\frac{100 - h}{2}\right), 0, 100 - h\right)$$

## Edge Alignment Equations

- **Align Top (`[TOP]`)**: $y' = 0$
- **Align Bottom (`[BOTTOM]`)**: $y' = 100 - h$
- **Align Left (`[LEFT]`)**: $x' = 0$
- **Align Right (`[RIGHT]`)**: $x' = 100 - w$

## Magnetic Grid Quantization

The magnetic grid step is defined as $G = 5\%$.

When `settings.snap` is `true`:

### During Drag (Position):
$$x_{\text{snapped}} = \text{clamp}\left(\text{round}\left(\frac{x_{\text{raw}}}{G}\right) \times G, 0, 100 - w\right)$$
$$y_{\text{snapped}} = \text{clamp}\left(\text{round}\left(\frac{y_{\text{raw}}}{G}\right) \times G, 0, 100 - h\right)$$

### During Resize (Dimensions):
$$w_{\text{snapped}} = \text{clamp}\left(\text{round}\left(\frac{w_{\text{raw}}}{G}\right) \times G, 5, 100 - x\right)$$
$$h_{\text{snapped}} = \text{clamp}\left(\text{round}\left(\frac{h_{\text{raw}}}{G}\right) \times G, 5, 100 - y\right)$$

When `settings.snap` is `false`, coordinates are rounded to 0.1% for smooth freeform positioning.
