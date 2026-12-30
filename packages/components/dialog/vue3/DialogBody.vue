<script setup lang="ts">
import { getDialogPartClass } from '../common/classes';
</script>

<template>
  <div :class="getDialogPartClass('body')">
    <slot />
  </div>
</template>
