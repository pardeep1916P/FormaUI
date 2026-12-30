<script setup lang="ts">
import { getDialogPartClass } from '../common/classes';
</script>

<template>
  <div :class="getDialogPartClass('footer')">
    <slot />
  </div>
</template>
