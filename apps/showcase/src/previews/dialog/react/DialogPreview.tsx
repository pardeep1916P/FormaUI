import { useState } from 'react';
import { Button } from '@formaui/button/react';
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
} from '@formaui/dialog/react';
import { Input } from '@formaui/input/react';
import { Trash2 } from 'lucide-react';

export type DialogExample = 'demo' | 'destructive' | 'locked';

interface DialogPreviewProps {
  example?: DialogExample;
}

export default function DialogPreview({ example = 'demo' }: DialogPreviewProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Ada Lovelace');
  const [username, setUsername] = useState('@adalovelace');

  if (example === 'destructive') {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger className="fu-button fu-button--destructive fu-button--md">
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
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => setOpen(false)}>
              Confirm delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  if (example === 'locked') {
    return (
      <Dialog>
        <DialogTrigger className="fu-button fu-button--outline fu-button--md">
          Open persistent dialog
        </DialogTrigger>
        <DialogContent closeOnBackdrop={false} showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Unsaved changes</DialogTitle>
            <DialogDescription>
              Backdrop clicks and the top-right close button are disabled. Choose an explicit action
              below (or press Escape).
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose className="fu-button fu-button--outline fu-button--md">
              Discard
            </DialogClose>
            <DialogClose className="fu-button fu-button--primary fu-button--md">
              Keep editing
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="fu-button fu-button--outline fu-button--md">
        Edit Profile
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you are done.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Input label="Name" value={name} onChange={(event) => setName(event.target.value)} />
          <Input
            label="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </DialogBody>
        <DialogFooter>
          <DialogClose className="fu-button fu-button--outline fu-button--md">Cancel</DialogClose>
          <Button variant="primary" onClick={() => setOpen(false)}>
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
