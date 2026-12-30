# GitHub Pages deployment

**Status: proposed**

## Purpose and scope

Specify deployment of the public Astro project site.

## Functional requirements

Build static output with base path `/forma-ui/`, upload and deploy through GitHub Actions, and document Pages configuration. Deployment remains independent of npm publishing.

## Non-functional requirements and constraints

Use least-privilege workflow permissions and no unnecessary secrets. Only assume `https://pardeep1916p.github.io/forma-ui/` while owner and repository remain `pardeep1916P/FormaUI`.

## Dependencies and acceptance criteria

See [website requirements](WEBSITE_REQUIREMENTS.md). Acceptance: deep links and assets work at the project base path and a successful deployment is verified. Open: what branch/environment approval is desired?
