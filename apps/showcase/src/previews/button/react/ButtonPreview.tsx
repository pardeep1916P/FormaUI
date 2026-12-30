import { useState } from 'react';
import { Button } from '@formaui/button/react';

export default function ButtonPreview() {
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  function triggerLoading() {
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 1200);
  }

  return (
    <div className="sc-preview-stack">
      <div>
        <p className="sc-preview-label">Variants</p>
        <div className="sc-preview-row">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </div>
      <div>
        <p className="sc-preview-label">Sizes</p>
        <div className="sc-preview-row">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" variant="outline" aria-label="Add item">
            +
          </Button>
        </div>
      </div>
      <div>
        <p className="sc-preview-label">Interactive &amp; states</p>
        <div className="sc-preview-row">
          <Button onClick={() => setCount((c) => c + 1)}>Clicked {count} times</Button>
          <Button loading={isLoading} loadingLabel="Saving changes" onClick={triggerLoading}>
            {isLoading ? 'Saving…' : 'Simulate loading'}
          </Button>
          <Button disabled>Disabled</Button>
        </div>
      </div>
    </div>
  );
}
