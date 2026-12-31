import { useState, type SyntheticEvent } from 'react';
import { Button } from '@formaui/button/react';
import { Checkbox } from '@formaui/checkbox/react';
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
import { Check, Download, Mail, Plus, Trash2 } from 'lucide-react';

export default function HomeWorkbench() {
  const [email, setEmail] = useState('');
  const [terms, setTerms] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const [alerts, setAlerts] = useState([true, false, true]);
  const [saving, setSaving] = useState(false);
  const [profileName, setProfileName] = useState('Ada Lovelace');
  const [dialogOpen, setDialogOpen] = useState(false);

  const allAlerts = alerts.every(Boolean);
  const someAlerts = alerts.some(Boolean) && !allAlerts;

  function handleAccountSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.includes('@') || !terms) {
      return;
    }
    setSubmitted(true);
  }

  function handleSavePulse() {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 1100);
  }

  return (
    <div className="sc-workbench">
      <section className="sc-tile sc-tile--account" aria-label="Account form preview">
        <div className="sc-tile__header">
          <h2 className="sc-tile__title">Create an account</h2>
          <p className="sc-tile__desc">Live form composed with Input, Checkbox, and Button.</p>
        </div>
        <form className="sc-tile__form" onSubmit={handleAccountSubmit}>
          <Input
            type="email"
            label="Email"
            placeholder="name@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setSubmitted(false);
            }}
            error={
              email.length > 0 && !email.includes('@')
                ? 'Please enter a valid email address.'
                : false
            }
            required
          />
          <Input type="password" label="Password" placeholder="At least 8 characters" required />
          <Checkbox
            label="Accept terms of service"
            checked={terms}
            onCheckedChange={(next) => {
              setTerms(next);
              setSubmitted(false);
            }}
            error={!terms ? 'Required to continue.' : false}
          />
          <Button type="submit" variant="primary">
            <Mail aria-hidden="true" />
            Create account
          </Button>
          {submitted && (
            <p className="sc-tile__status" role="status">
              <Check size={14} aria-hidden="true" />
              Account preview submitted for {email}.
            </p>
          )}
        </form>
      </section>

      <section className="sc-tile sc-tile--buttons" aria-label="Button variants preview">
        <div className="sc-tile__header">
          <h2 className="sc-tile__title">Button system</h2>
          <p className="sc-tile__desc">
            Six variants, four sizes, icon support, focus halos, and loading state.
          </p>
        </div>
        <div className="sc-preview-stack">
          <div>
            <p className="sc-preview-label">Variants</p>
            <div className="sc-preview-row sc-preview-row--start">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">
                <Trash2 aria-hidden="true" />
                Delete
              </Button>
              <Button variant="link">Link</Button>
            </div>
          </div>
          <div>
            <p className="sc-preview-label">Sizes &amp; icons</p>
            <div className="sc-preview-row sc-preview-row--start">
              <Button size="sm" variant="outline">
                Small
              </Button>
              <Button size="md" variant="outline">
                <Download aria-hidden="true" />
                Export
              </Button>
              <Button size="lg" variant="outline">
                Large
              </Button>
              <Button size="icon" variant="outline" aria-label="Add item">
                <Plus aria-hidden="true" />
              </Button>
              <Button loading={saving} loadingLabel="Saving changes" onClick={handleSavePulse}>
                {saving ? 'Saving' : 'Test loading'}
              </Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="sc-tile sc-tile--prefs" aria-label="Checkbox group preview">
        <div className="sc-tile__header">
          <h2 className="sc-tile__title">Notification preferences</h2>
          <p className="sc-tile__desc">
            Tri-state native checkboxes with indeterminate parent sync.
          </p>
        </div>
        <div className="sc-tile__form">
          <Checkbox
            label="All notifications"
            description="Toggles every channel below."
            checked={allAlerts}
            indeterminate={someAlerts}
            onCheckedChange={(next) => setAlerts([next, next, next])}
          />
          <Checkbox
            label="Product releases"
            checked={alerts[0]}
            onCheckedChange={(next) => setAlerts([next, alerts[1], alerts[2]])}
          />
          <Checkbox
            label="Security advisories"
            checked={alerts[1]}
            onCheckedChange={(next) => setAlerts([alerts[0], next, alerts[2]])}
          />
          <Checkbox
            label="Component updates"
            checked={alerts[2]}
            onCheckedChange={(next) => setAlerts([alerts[0], alerts[1], next])}
          />
        </div>
      </section>

      <section className="sc-tile sc-tile--dialog" aria-label="Modal dialog preview">
        <div className="sc-tile__header">
          <h2 className="sc-tile__title">Native modal dialog</h2>
          <p className="sc-tile__desc">
            Built on HTML <code>&lt;dialog&gt;</code> with Escape, backdrop click, and focus return.
          </p>
        </div>
        <p className="sc-tile__desc">
          Current profile name: <strong>{profileName}</strong>
        </p>
        <div className="sc-preview-row sc-preview-row--start">
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger className="fu-button fu-button--primary fu-button--md">
              Edit profile
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>
                  Press Escape or click outside this dialog to cancel without losing focus control.
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <Input
                  label="Display name"
                  value={profileName}
                  onChange={(event) => setProfileName(event.target.value)}
                />
              </DialogBody>
              <DialogFooter>
                <DialogClose className="fu-button fu-button--outline fu-button--md">
                  Cancel
                </DialogClose>
                <Button variant="primary" onClick={() => setDialogOpen(false)}>
                  Save changes
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </section>
    </div>
  );
}
