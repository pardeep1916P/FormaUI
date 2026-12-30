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

export default function DialogPreview() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sc-preview-row">
      <Dialog>
        <DialogTrigger className="fu-button fu-button--primary fu-button--md">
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
              Built on the native HTML <code>&lt;dialog&gt;</code> element using{' '}
              <code>showModal()</code> with zero external runtime dependencies.
            </p>
          </DialogBody>
          <DialogFooter>
            <DialogClose className="fu-button fu-button--secondary fu-button--md">
              Close
            </DialogClose>
            <DialogClose className="fu-button fu-button--primary fu-button--md">
              Confirm
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger className="fu-button fu-button--outline fu-button--md">
          Open controlled dialog
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Controlled open state</DialogTitle>
            <DialogDescription>
              Escape intercepts the cancel event so React state stays synchronized.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => setOpen(false)}>
              Delete item
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
