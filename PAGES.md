# EAC calculator

Run `python3 -m http.server 8000 --directory site --bind 127.0.0.1` and open
[the local calculator](http://127.0.0.1:8000/). Enter the amount in euros.
The page handles decimal commas and points and keeps the calculation local.

## Tests

Run `node calculator.test.mjs` with Node 24 from the repository root.
The fixtures include the published EAC examples and 70 bills from
[the municipal report](https://keep.eu/api/project-attachment/36277/get_file/).

For the browser tests install Playwright with
`npm install --no-save --ignore-scripts playwright@1.56.1` and run
`node browser-test.cjs`. Set CHROMIUM to the browser executable if it differs
from /usr/bin/chromium. The test intercepts page requests and serves local
assets under a project subdirectory.

## GitHub Pages

In repository Settings → Pages → Build and deployment select **GitHub Actions**.
Push to the default branch (master or main) or run Calculator from Actions
on the default branch. Pull requests run tests only. After both test suites
pass, the publish job uploads only the site directory. The deployment summary
links to the live page.
