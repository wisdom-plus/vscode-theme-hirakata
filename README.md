# hirakata

hirakata is a dark theme for Visual Studio Code. Blue function names, green strings, and peach numbers stand out against a blue-gray background. Git diffs and Copilot edit previews use the same colors for additions and deletions.

![TypeScript example showing the hirakata syntax colors on a blue-gray background.](images/typescript.png)

*TypeScript preview rendered from the theme palette. Language extensions and editor settings can change the colors you see.*

## Installation

Requires VS Code 1.95.0 or later.

1. Install [hirakata by wisdom](https://marketplace.visualstudio.com/items?itemName=wisdom.hirakata) from the Visual Studio Marketplace or run `code --install-extension wisdom.hirakata`.
2. Open the Command Palette and run **Preferences: Color Theme**.
3. Select **hirakata**.

## Reviewing changes

![Git file colors in the Explorer. Green for added, cyan for modified, red for deleted, yellow for conflicts, purple for renamed, and gray for ignored files.](images/git-palette.png)

The Explorer uses these six colors for Git file status. Untracked files share the green used for added files. In the editor gutter, green, cyan, and red mark added, modified, and deleted lines.

In the diff editor and Copilot edit previews, a light tint marks each changed line. A stronger tint highlights the exact text added or removed.

![Diff color preview showing removed text in red and added text in green.](images/diff-preview.png)

*Inline diff preview rendered from the hirakata theme colors.*

To show a cyan border on tabs with unsaved changes, enable **Workbench › Editor: Highlight Modified Tabs** or add this setting to `settings.json`.

```json
{
  "workbench.editor.highlightModifiedTabs": true
}
```

## Chat and Agents

Chat uses cyan for slash commands and edited filenames. In the Agents window, a cyan outline marks the focused input. Chat session indicators use cyan for work in progress, purple for unvisited sessions, and yellow when a session needs your input.

## Terminal and debugging

Terminal selections use cyan and search matches use yellow. Each bright ANSI color has a distinct shade.

During debugging, a yellow border appears above the status bar. Yellow marks the current stack frame and cyan marks the frame selected for inspection. The Debug Console uses cyan for information, yellow for warnings, and red for errors.

## Color palette

| Area | Color | Use |
| --- | --- | --- |
| Editor | `#2F3542` | Editor, sidebar, and terminal backgrounds |
| Editor | `#BDC2CC` | Default text and active line number |
| Editor | `#404A5B` | Text selection and tab hover |
| Editor | `#63697B` | Matching bracket borders |
| Workbench | `#2C313D` | Editor widgets and inline chat |
| Workbench | `#3A3E51` | Inactive tabs and chat bubbles |
| Workbench | `#4B5362` | Selected list items and focused rows |
| Syntax | `#9CA6B7` | Comments |
| Syntax | `#89B0D9` | Function names |
| Syntax | `#A3BE8C` | Strings |
| Syntax | `#9BA5E2` | Keywords |
| Syntax | `#E29B85` | Escape characters |

[Changelog](CHANGELOG.md) · [MIT License](LICENSE)
