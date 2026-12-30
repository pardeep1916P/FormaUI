<script setup lang="ts">
import { ref } from 'vue';
import { Button } from '@formaui/button/vue3';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@formaui/dialog/vue3';

const open = ref(false);
</script>

<template>
  <div class="sc-preview-row">
    <Dialog>
      <DialogTrigger class="fu-button fu-button--primary fu-button--md">
        Open uncontrolled dialog
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Native modal dialog</DialogTitle>
          <DialogDescription>
            Try pressing Escape, Tab, Shift+Tab, or clicking the backdrop outside this surface.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p>
            Built on the native HTML <code>&lt;dialog&gt;</code> element using
            <code>showModal()</code> with zero external runtime dependencies.
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogClose class="fu-button fu-button--secondary fu-button--md">Close</DialogClose>
          <DialogClose class="fu-button fu-button--primary fu-button--md">Confirm</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <Dialog v-model:open="open">
      <DialogTrigger class="fu-button fu-button--outline fu-button--md">
        Open controlled dialog
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Controlled open state</DialogTitle>
          <DialogDescription>
            Escape intercepts the cancel event so Vue state stays synchronized.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="secondary" @click="open = false">Cancel</Button>
          <Button variant="destructive" @click="open = false">Delete item</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
