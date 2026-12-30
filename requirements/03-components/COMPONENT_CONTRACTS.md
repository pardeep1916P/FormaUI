# Component Contracts

**Status: proposed**

## Required contract sections

Every component's `spec/contract.ts` and specification must explicitly cover:

- **Inputs / props:** names, types, allowed unions, default values.
- **Outputs / events:** React callback props (`onClick`, `onChange`, `onCheckedChange`, `onOpenChange`) vs. Vue 3 typed emits (`update:modelValue`, `update:open`, `change`).
- **Controlled vs. uncontrolled modes:** how state ownership works when controlled props are supplied vs. omitted.
- **States:** default, hover, focus-visible, active, disabled, loading, read-only, checked/indeterminate, error/invalid, open/closed.
- **Composition:** native children vs. Vue slots vs. compound subcomponents (for example `Dialog`).
- **Styling contract:** public `.fu-*` classes and `--fu-*` custom properties.
- **Framework differences:** explicitly list unavoidable API divergences (for example `className` vs. `class`/`inheritAttrs`, `htmlFor` vs. `for`, `readOnly` vs. `readonly`, `onOpenChange` vs. `v-model:open`).

## Related documents

- [Component standards](COMPONENT_STANDARDS.md)
- [Accessibility](ACCESSIBILITY.md)
- [Framework support](../08-compatibility/FRAMEWORK_SUPPORT.md)
