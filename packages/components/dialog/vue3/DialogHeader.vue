<script setup lang="ts">
import { getDialogPartClass } from '../common/classes';
</script>

<template>
  <div :class="getDialogPartClass('header')">
    <slot />
  </div>
</template>
