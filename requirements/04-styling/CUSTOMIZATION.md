# Customization

**Status: proposed**

## Supported customization surfaces

1. **Token overrides:** Redefine `--fu-*` custom properties in consumer CSS on `:root`, `[data-fu-theme='dark']`, or a local wrapper element.
2. **Class extension:** Pass custom classes via `className` (React) or `class` / `wrapperClass` (Vue 3) to extend `.fu-*` components.
3. **Source ownership:** Because FormaUI is source-first, consumers may modify copied component files directly once the CLI ships.

## Related documents

- [Theming](THEMING.md)
- [Safe updates](../05-cli/SAFE_UPDATES.md)
- [Developer experience](../01-product/DEVELOPER_EXPERIENCE.md)
