# Strata · Applied Machine Learning

Nineteen interactive lessons based on the nine supplied Applied Machine Learning PDFs. Read [the source map and Cortex review](COURSE.md) for scope and terminology. All lecture summaries are paraphrases. Worked steps, quizzes, Python examples and simulations are supplementary study aids.

## Local development

Install Node.js 24 with npm. From the extracted project directory run

    npm ci
    npm run dev

Open the URL Vite prints. To build and serve the production version run

    npm run build
    npm run preview

Serve dist over HTTP. Relative assets and hash routes support repository subpaths. No backend or API keys are needed. Python examples are intended for a local interpreter.

## Testing

After building, run npm test with Python 3.10+ available as python3 and Chromium installed. Set the CHROMIUM environment variable to its executable if outside /usr/bin/chromium. The smoke test uses port 4175, runs all 19 Python snippets and checks the production UI at 375 and 1440 pixels. It writes temporary screenshots to /tmp on Linux. Run in an isolated environment with trusted project files since the browser test disables Chromium sandboxing.

## GitHub Pages

Create an empty repository. Under Settings → Pages select GitHub Actions as the source. From the extracted directory, replacing OWNER and REPO, run

    git init -b main
    git add .
    git commit -m "Add Strata academy"
    git remote add origin https://github.com/OWNER/REPO.git
    git push -u origin main

The included .github/workflows/pages.yml builds and publishes dist on pushes to main. Check Actions for the deployment URL. If needed, start Deploy Strata manually from Actions after enabling Pages. Only publish material you have permission to share.

## Cloudflare Pages

Connect the GitHub repository in Workers & Pages, select main, set NODE_VERSION to 24, build with npm run build and publish dist. Alternatively upload the built dist folder using Direct Upload.

## Structure and extension

- index.html supplies the document shell.
- main.js renders navigation, dialogs, hash routes, lesson tabs and quizzes. Ctrl or Command + K opens search.
- course.js orders lessons, stores page ranges and extends the original four examples in foundations.js.
- equations.js renders the worked mathematics with locally bundled KaTeX fonts.
- labs.js dispatches interactive simulations. experiments.js contains the additional controls and SVG renderers. examples.js holds their Python examples.
- practice.js supplies optional calculation questions alongside the conceptual quiz.
- style.css supplies responsive layout and theme variables.
- package.json and package-lock.json pin the environment. test.mjs exercises the production build.

### Add a lecture

1. Copy a complete unit call in course.js. Use a unique URL-safe ID and a reference like L10 - pp. 1–12. The reference before the first spaced hyphen identifies the group. Add its heading to the sidebar map in main.js.
2. Keep the summary in paragraphs separated by newlines. The first is visible immediately. Practice uses lab title, instruction and interpretation separated by vertical bars. Each maths line contains title, plain formula and explanation. The quiz has prompt, three choices, zero-based correct index and explanation. Avoid literal vertical bars in these fields.
3. Add matching TeX rows under the id in equations.js in step order, a calculation in practice.js and runnable Python in examples.js. Extend the glossary in course.js.
4. In experiments.js add slider specifications (label, minimum, maximum, increment, initial value) and a plot branch returning SVG markup, metric label and metric value. Use the existing coordinate system of 520 by 290.
5. Run npm run build followed by npm test. Inspect the new lesson and check its references and answers before publishing. Only use trusted author text because lesson content is rendered as HTML.

The conceptual quiz completes a lesson. Numerical questions are optional. Theme, completed IDs, last lesson and personal notes live in localStorage for this browser and origin. They do not sync across devices. Clearing site data removes them. No backend, account, analytics or remote font request is required. Python snippets run separately in Python 3.10+ and use its standard library.
