import { useState } from 'react';
import { Input } from '@formaui/input/react';

export default function InputPreview() {
  const [email, setEmail] = useState('');

  return (
    <div className="sc-preview-grid">
      <Input
        type="text"
        label="Full name"
        placeholder="Ada Lovelace"
        description="Shown on public profile contributions."
      />
      <Input
        type="email"
        label="Email address"
        placeholder="name@example.com"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={
          email.length > 0 && !email.includes('@')
            ? 'Enter a valid email address containing @.'
            : false
        }
      />
      <Input type="password" label="Password" placeholder="Enter passphrase" />
      <Input type="number" label="Seats" defaultValue="4" min={1} max={100} />
      <Input type="search" label="Search components" placeholder="Search…" />
      <Input type="text" label="Read-only token" defaultValue="fu-readonly-example" readOnly />
      <Input type="text" label="Disabled field" placeholder="Unavailable" disabled />
      <Input
        type="text"
        label="Error state"
        defaultValue="invalid-slug"
        error="Slug may only contain lowercase letters and hyphens."
      />
    </div>
  );
}
