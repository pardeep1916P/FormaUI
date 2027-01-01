# Skills

Each directory holds one skill with a `SKILL.md` whose frontmatter gives its `name` and `description`. Pick the ones that match the task and read them in full. They supplement, and never override, [`requirements/`](../../requirements/README.md) and [`.agent/instructions/`](../instructions/coding-standards.md).

| Skill                                                       | Use when                                                    |
| ----------------------------------------------------------- | ----------------------------------------------------------- |
| [`project-architecture`](project-architecture/SKILL.md)     | Changing package boundaries or anything that spans packages |
| [`component-development`](component-development/SKILL.md)   | Adding or changing a component                              |
| [`react-development`](react-development/SKILL.md)           | Editing React sources or previews                           |
| [`vue-development`](vue-development/SKILL.md)               | Editing Vue sources or previews                             |
| [`styling-and-theming`](styling-and-theming/SKILL.md)       | Changing tokens, SCSS, motion, or themes                    |
| [`accessibility`](accessibility/SKILL.md)                   | Adding or reviewing interactive behavior                    |
| [`registry-management`](registry-management/SKILL.md)       | Changing metadata, the index, or registry scripts           |
| [`cli-development`](cli-development/SKILL.md)               | Changing the installer                                      |
| [`showcase-development`](showcase-development/SKILL.md)     | Changing the documentation site                             |
| [`testing-and-validation`](testing-and-validation/SKILL.md) | Writing tests, changing CI, or verifying work               |
| [`context-maintenance`](context-maintenance/SKILL.md)       | Updating project context                                    |

All of these are project-specific. No external skills are installed.

## Discovery

`.agent/skills/` is not a location most coding agents scan, so `AGENTS.md` tells agents to open this index.

## Adding an external skill

Copy the complete upstream directory, including its supporting files and license, without rewriting it. Keep one directory per skill, then add a row above with its source repository and when to use it.
