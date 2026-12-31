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
import { Input } from '@formaui/input/vue3';
import { Trash2 } from '@lucide/vue';

export type DialogExample = 'demo' | 'destructive' | 'locked';

withDefaults(
  defineProps<{
    example?: DialogExample;
  }>(),
  {
    example: 'demo',
  },
);

const open = ref(false);
const name = ref('Ada Lovelace');
const username = ref('@adalovelace');
</script>

<template>
  <Dialog v-if="example === 'destructive'" v-model:open="open">
    <DialogTrigger class="fu-button fu-button--destructive fu-button--md">
      <Trash2 aria-hidden="true" />
      Delete project
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Delete project?</DialogTitle>
        <DialogDescription>
          This action cannot be undone. Press Escape or click Cancel to keep your project.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button variant="outline" @click="open = false">Cancel</Button>
        <Button variant="destructive" @click="open = false">Confirm delete</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>

  <Dialog v-else-if="example === 'locked'">
    <DialogTrigger class="fu-button fu-button--outline fu-button--md">
      Open persistent dialog
    </DialogTrigger>
    <DialogContent :close-on-backdrop="false" :show-close-button="false">
      <DialogHeader>
        <DialogTitle>Unsaved changes</DialogTitle>
        <DialogDescription>
          Backdrop clicks and the top-right close button are disabled. Choose an explicit action
          below (or press Escape).
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose class="fu-button fu-button--outline fu-button--md">Discard</DialogClose>
        <DialogClose class="fu-button fu-button--primary fu-button--md">Keep editing</DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>

  <Dialog v-else v-model:open="open">
    <DialogTrigger class="fu-button fu-button--outline fu-button--md">Edit Profile</DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>
          Make changes to your profile here. Click save when you are done.
        </DialogDescription>
      </DialogHeader>
      <DialogBody>
        <Input v-model="name" label="Name" />
        <Input v-model="username" label="Username" />
      </DialogBody>
      <DialogFooter>
        <DialogClose class="fu-button fu-button--outline fu-button--md">Cancel</DialogClose>
        <Button variant="primary" @click="open = false">Save changes</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
