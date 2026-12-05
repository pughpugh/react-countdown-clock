Just to remind myself of my own release process for this repo.

1. Make some changes / merge PR
2. Update `README.md` if needed
3. Update `CHANGELOG.md`
4. Lint, test, and build

        npm run lint
        npm test
        npm run build

5. Test the demo works

        npx serve

   Open the served URL (e.g. `http://localhost:3000`) in a browser.

6. Commit your changes

        git commit

7. Bump version, tag, and push

        npm version patch   # or minor / major
        git push --follow-tags

   (GitHub Pages deploys automatically from `master`.)

8. Create GitHub release

        gh release create v3.x.x --generate-notes

9. Publish on npm

        npm publish

10. Cup of tea
