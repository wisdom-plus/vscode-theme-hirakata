# Developing hirakata

Use Node.js 24 and npm. The theme build and tests have no external dependencies.

## Editing colors

1. Edit the base colors in `src/palette.mjs`. Edit workbench mappings in `src/colors.mjs` and syntax rules in `src/tokens.mjs`. An appended pair of hex digits sets the alpha channel.
2. Run `npm run build` and `npm test`. Commit the generated `themes/hirakata-color-theme.json` with the source changes.
3. Press F5 in VS Code and choose hirakata in the Extension Development Host. Check the editor, terminal, and diff view. Update the README palette, images, and banner if their colors changed.

## Publishing

Pull requests and pushes to main build a VSIX and run tests through the prepublish hook. Download the hirakata artifact from the Actions run to preview it.

### One-time setup

- In GitHub, create the environment `marketplace` and restrict deployments to tags matching `v*`. Limit release tag creation to maintainers.
- In [Marketplace publisher management](https://marketplace.visualstudio.com/manage), select `wisdom` and create a Trusted Publishing policy for owner `wisdom-plus`, repository `vscode-theme-hirakata`, workflow `publish.yml`, and environment `marketplace`. Select `hirakata` if prompted for the extension. No PAT is needed.

### Release steps

1. Set the stable version in `package.json` and add the matching heading at the top of `CHANGELOG.md`, for example `## [1.0.0]`.
2. Merge into main and check the Actions result and VSIX before tagging. Push main before the tag so README images are available.
3. Create and push the matching tag, for example `git tag v1.0.0` and `git push origin v1.0.0`. This triggers publication to the Marketplace.
4. Check the publish job and the [Marketplace listing](https://marketplace.visualstudio.com/items?itemName=wisdom.hirakata). If the policy needs correcting, fix it and rerun the failed job.
