import type { ComponentShowcaseMeta } from './components';

export function buildComponentMarkdown(component: ComponentShowcaseMeta, pageUrl: string): string {
  const propsTable = [
    '| Prop | Type | Default | Notes |',
    '| --- | --- | --- | --- |',
    ...component.props.map(
      (p) =>
        `| \`${p.name}\` | \`${p.type.replace(/\|/g, '\\|')}\` | \`${p.defaultValue}\` | ${p.notes} |`,
    ),
  ].join('\n');

  const examples = component.examples
    .map(
      (ex) => `### ${ex.title}

${ex.description}

**React**

\`\`\`tsx
${ex.reactCode}
\`\`\`

**Vue 3**

\`\`\`vue
${ex.vueCode}
\`\`\``,
    )
    .join('\n\n');

  return `# ${component.name}

> ${component.summary}

Documentation: ${pageUrl}

## Planned CLI

\`\`\`sh
${component.plannedCli}
\`\`\`

## Usage

**React**

\`\`\`tsx
${component.usageReact}
\`\`\`

**Vue 3**

\`\`\`vue
${component.usageVue}
\`\`\`

## Examples

${examples}

## API Reference

${propsTable}

## Framework Differences

${component.frameworkDifferences.map((d) => `- ${d}`).join('\n')}

## Accessibility

${component.accessibility.map((a) => `- ${a}`).join('\n')}

## Styling Hooks

- Classes: ${component.classes.map((c) => `\`${c}\``).join(', ')}
- CSS variables: ${component.tokens.map((t) => `\`${t}\``).join(', ')}

## Provenance

${component.provenance}
`;
}

export function buildGenericPageMarkdown(
  title: string,
  summary: string,
  sections: { heading: string; body: string }[],
  pageUrl: string,
): string {
  return `# ${title}

> ${summary}

Documentation: ${pageUrl}

${sections.map((s) => `## ${s.heading}\n\n${s.body}`).join('\n\n')}
`;
}
