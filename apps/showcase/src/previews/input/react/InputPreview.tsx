import { useState, type SyntheticEvent } from 'react';
import { Button } from '@formaui/button/react';
import { Input } from '@formaui/input/react';
import { Search } from 'lucide-react';

export type InputExample =
  'demo' | 'with-label' | 'validation' | 'with-icon' | 'states' | 'with-button';

interface InputPreviewProps {
  example?: InputExample;
}

export default function InputPreview({ example = 'demo' }: InputPreviewProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
    }
  }

  if (example === 'with-label') {
    return (
      <div className="sc-preview-stack sc-preview-stack--narrow">
        <Input
          type="email"
          label="Email address"
          placeholder="name@example.com"
          description="We will never share your email with third parties."
          required
        />
      </div>
    );
  }

  if (example === 'validation') {
    return (
      <div className="sc-preview-stack sc-preview-stack--narrow">
        <Input
          type="email"
          label="Work email"
          placeholder="name@company.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={
            email.length > 0 && !email.includes('@') ? 'Please enter a valid email address.' : false
          }
          description="Type an invalid address to preview aria-invalid and role=alert."
        />
        <Input
          type="text"
          label="Repository slug"
          defaultValue="Invalid Slug!"
          error="Use lowercase letters, numbers, and hyphens only."
        />
      </div>
    );
  }

  if (example === 'with-icon') {
    return (
      <div className="sc-preview-icon-input">
        <Search className="sc-preview-icon-input__icon" size={16} aria-hidden="true" />
        <Input type="search" label="Search components" hideLabel placeholder="Search docs..." />
      </div>
    );
  }

  if (example === 'states') {
    return (
      <div className="sc-preview-stack sc-preview-stack--narrow">
        <Input type="text" label="Read-only value" defaultValue="fu-readonly-token" readOnly />
        <Input type="text" label="Disabled field" placeholder="Unavailable" disabled />
        <Input type="password" label="Password" placeholder="Enter passphrase" />
        <Input type="number" label="Seats" defaultValue="4" min={1} max={100} />
      </div>
    );
  }

  if (example === 'with-button') {
    return (
      <div className="sc-preview-stack sc-preview-stack--narrow">
        <form className="sc-preview-inline-form" onSubmit={handleSubscribe}>
          <Input
            type="email"
            label="Email"
            hideLabel
            placeholder="Email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setSubscribed(false);
            }}
            required
          />
          <Button type="submit" variant="primary">
            Subscribe
          </Button>
        </form>
        {subscribed && (
          <p className="sc-preview-note" role="status">
            Subscribed {email} (preview only).
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="sc-preview-stack sc-preview-stack--narrow">
      <Input type="email" label="Email" hideLabel placeholder="Email" />
    </div>
  );
}
