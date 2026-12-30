import { useState } from 'react';
import { Checkbox } from '@formaui/checkbox/react';

export default function CheckboxPreview() {
  const [items, setItems] = useState([true, false]);
  const [accepted, setAccepted] = useState(false);

  const allChecked = items.every(Boolean);
  const someChecked = items.some(Boolean) && !allChecked;

  return (
    <div className="sc-preview-stack">
      <Checkbox
        label="Select all notifications"
        description="Demonstrates checked, unchecked, and indeterminate states."
        checked={allChecked}
        indeterminate={someChecked}
        onCheckedChange={(next) => setItems([next, next])}
      />
      <Checkbox
        label="Release announcements"
        checked={items[0]}
        onCheckedChange={(next) => setItems([next, items[1]])}
      />
      <Checkbox
        label="Security advisories"
        checked={items[1]}
        onCheckedChange={(next) => setItems([items[0], next])}
      />
      <Checkbox
        label="Accept terms of use"
        required
        checked={accepted}
        onCheckedChange={setAccepted}
        error={!accepted ? 'Please accept the terms before continuing.' : false}
      />
      <Checkbox label="Disabled unchecked" disabled />
      <Checkbox label="Disabled checked" defaultChecked disabled />
    </div>
  );
}
