Just to remind myself of my own release process for this repo.

1. Make some changes / merge PR
2. Bump version in `package.json` (and `package-lock.json`)
3. Update `README.md` if needed
4. Update `CHANGELOG.md`
5. Lint, test, and build

        npm run lint
        npm test
        npm run build

6. Test the demo works

        npx serve

   Open the served URL (e.g. `http://localhost:3000`) in a browser.

7. Commit, tag, and push the release

        git commit
        git tag v3.0.x
        git push
        git push --tags

   (GitHub Pages deploys automatically from `master`.)

8. Publish on npm

        npm publish

9. Cup of tea
