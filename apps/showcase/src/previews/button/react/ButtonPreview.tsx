import { useState } from 'react';
import { Button } from '@formaui/button/react';
import { ChevronRight, Download, Mail, Plus, Trash2 } from 'lucide-react';

export type ButtonExample = 'demo' | 'variants' | 'sizes' | 'with-icon' | 'loading' | 'disabled';

interface ButtonPreviewProps {
  example?: ButtonExample;
}

export default function ButtonPreview({ example = 'demo' }: ButtonPreviewProps) {
  const [isLoading, setIsLoading] = useState(false);

  function triggerLoading() {
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 1200);
  }

  if (example === 'variants') {
    return (
      <div className="sc-preview-row">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </div>
    );
  }

  if (example === 'sizes') {
    return (
      <div className="sc-preview-row">
        <Button size="sm" variant="outline">
          Small
        </Button>
        <Button size="md" variant="outline">
          Default
        </Button>
        <Button size="lg" variant="outline">
          Large
        </Button>
        <Button size="icon" variant="outline" aria-label="Add item">
          <Plus aria-hidden="true" />
        </Button>
      </div>
    );
  }

  if (example === 'with-icon') {
    return (
      <div className="sc-preview-row">
        <Button variant="primary">
          <Mail aria-hidden="true" />
          Login with Email
        </Button>
        <Button variant="outline">
          <Download aria-hidden="true" />
          Export CSV
        </Button>
        <Button variant="destructive">
          <Trash2 aria-hidden="true" />
          Delete
        </Button>
        <Button variant="secondary">
          Continue
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    );
  }

  if (example === 'loading') {
    return (
      <div className="sc-preview-row">
        <Button loading loadingLabel="Please wait">
          Please wait
        </Button>
        <Button
          variant="outline"
          loading={isLoading}
          loadingLabel="Saving changes"
          onClick={triggerLoading}
        >
          {isLoading ? 'Saving...' : 'Click to load'}
        </Button>
      </div>
    );
  }

  if (example === 'disabled') {
    return (
      <div className="sc-preview-row">
        <Button disabled>Primary</Button>
        <Button variant="outline" disabled>
          Outline
        </Button>
        <Button variant="destructive" disabled>
          Destructive
        </Button>
      </div>
    );
  }

  return (
    <div className="sc-preview-row">
      <Button variant="primary">Button</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="outline" size="icon" aria-label="Add item">
        <Plus aria-hidden="true" />
      </Button>
    </div>
  );
}
