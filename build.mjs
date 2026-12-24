import { chapters } from "./demo.mjs";
import { copyFileSync, writeFileSync, mkdirSync } from "node:fs";

copyFileSync(new URL(import.meta.resolve("@vercel/analytics")), "dist/analytics.js");
copyFileSync(new URL(import.meta.resolve("@vercel/speed-insights")), "dist/speed-insights.js");

const repo = "https://github.com/iamYashSinha/ai-context-lint",
  npm = "https://www.npmjs.com/package/ai-context-lint";
const icons = {
  copy: "M9 9h11v12H9z M15 6V3H4v12h2",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
  moon: "M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  menu: "M3 6h18M3 12h18M3 18h18",
  book: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
  play: "M8 5v14l11-7z",
  terminal: "M4 5l7 7-7 7m9-1h7",
  branch:
    "M5 7v9m14-9v2q0 4-5 4H9q-4 0-4 3M8 4a3 3 0 1 1-6 0 3 3 0 0 1 6 0M8 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 4a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
};
const icon = (n) =>
  n === "github"
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.8-.25.8-.56v-2.21c-3.21.7-3.89-1.36-3.89-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.71 1.25 3.37.95.1-.74.4-1.25.74-1.54-2.57-.29-5.27-1.28-5.27-5.7 0-1.27.45-2.3 1.19-3.11-.12-.3-.52-1.47.12-3.07 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.6.24 2.77.12 3.07.74.81 1.19 1.84 1.19 3.11 0 4.43-2.7 5.4-5.28 5.69.42.36.79 1.06.79 2.15v3.22c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' +
      icons[n] +
      '"/></svg>';
const copy =
  '<button class="copy" aria-label="Copy command">' +
  icon("copy") +
  "</button>";
const cmd = (s) =>
  '<div class="code"><pre><code>' + s + "</code></pre>" + copy + "</div>";
const label =
  '<a class="brand" href="/"><img src="/logo.svg" width="35" height="32" alt="">ai-context-lint</a>';
const followup = repo + "/blob/f30bbe0d211093802b81587c259cc31b88c5e8c0/benchmarks/real-issues";
const evidence = repo + "/blob/fd3b8f53568f0094dfbf961e836e0d15879c1851/benchmarks/real-issues";
const chapterTime = (index) => {
  const seconds = index * 13;
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
};
const pages = [
  [
    "docs",
    "Quick start",
    "Scan your first repository and prepare a Markdown bundle.",
    `
<h2>Run your first scan</h2><p>Open a terminal at the root of your repository. You’ll need Node.js 22.12 or newer. This command runs the published package without a global install.</p>
${cmd("npx ai-context-lint .")}
<p>Look for the estimated token count and any <code>CONTEXT_HOTSPOT</code> findings. The dot means the current folder. Replace it with another project path to scan elsewhere.</p>
<h2>Try a task</h2><p>Replace the example with something in your own project. The compiler looks for matching files and follows their local imports.</p>
${cmd('npx ai-context-lint . --task "Change the discount in my cart" --output context.md')}
<p>Open <code>context.md</code> to review the selected files, their source and the reasons they were included. Use a new filename for each export. Review the contents for secrets before sharing them with your assistant.</p>
<h2>Set a Markdown limit</h2><p>Using v0.5.0 or later? Add <code>--budget</code> to limit the size of your task bundle. <a href="/budgets/">Try the checkout example</a>.</p>
<p>Curious how this worked on real bugs? <a href="/benchmarks/">See the benchmarks</a>.</p>
<h2>Install globally</h2>${cmd("npm install -g ai-context-lint")}<p>You can now omit <code>npx</code>. Check your installed version with the command below.</p>${cmd("ai-context-lint --version")}`,
  ],
  [
    "features",
    "Features",
    "See how much code a small change can pull in.",
    `
<h2>Estimate repository size</h2><p>Scan source files locally to estimate their token counts, identify large files and flag generated code. Use the report to decide where a closer look is worthwhile.</p>${cmd("npx ai-context-lint .")}
<h2>Trace dependencies</h2><p>A small file can bring in far more code than its own contents suggest. In our sample shop, the cart uses pricing, which uses membership rules. The three files total 348 tokens.</p>
<pre class="tree">cartDiscount.ts       51 tokens
└─ pricing.ts         266 tokens
   └─ membership.ts    31 tokens</pre>
<p>That’s 6.82 times the cart file’s size. If several selected files use the same dependency, it counts once in the combined total.</p>
<h2>Build a task bundle</h2><p>Describe a task and inspect the matching code in Markdown. Experimental excerpts follow named references across JS and TS files, including helpers and types.</p>
<h2>Fit a task into a token budget</h2><p>In v0.5.0 or later, choose a Markdown limit and see which files fit. The highest-ranked file and its known prerequisites stay together. <a href="/budgets/">Compare three checkout exports</a>.</p>
<h2>Check a token limit in CI</h2><p>Fail a check when the estimated source context exceeds your threshold. <a href="/ci/">Set up a CI check</a>.</p>`,
  ],
  [
    "dependencies",
    "Analyze imports",
    "Measure file cost, shared dependencies and context amplification.",
    `
<h2>Start with a file</h2><p>Use paths relative to the project root. Replace the example path with one that exists in your repository.</p>${cmd("npx ai-context-lint . --files src/cart.ts")}
<h2>Read the numbers</h2><p><strong>Own tokens</strong> measure the file itself. <strong>Dependency tokens</strong> include the local imports reachable from that file. <strong>Amplification</strong> divides the combined total by the file’s own size. At 3× or higher the tool flags a hotspot.</p>
<h2>Combine files</h2>${cmd("npx ai-context-lint . --files src/cart.ts src/pricing.ts --json")}
<p>Use <code>combinedContext</code> for the unique total. The traversal handles cycles. The v0.5.0 JS/TS graph follows multiline relative imports, re-exports, type declarations, directory indexes and literal require calls. Aliases and runtime loading can leave gaps. Check <code>budget.unresolvedLocal</code> when exporting with a limit.</p>`,
  ],
  [
    "tasks",
    "Task bundles",
    "Find likely files, follow imports and export excerpts.",
    `
<h2>Run the demo</h2>
<p><strong>Try it on your own repo.</strong> Run this in your project folder to see which files and imports use the most tokens. It scans locally. It does not send code to an AI assistant.</p>
${cmd('npx ai-context-lint .')}
<p><a href="/launch-060.mp4">Watch the 2:36 demo</a> or <a href="/demo-samples.zip" download>download the sample projects and commands</a>. Extract the ZIP and run the examples below in the <code>ai-context-lint-demo</code> folder with Node 22.12+ and npm. Choose fresh output paths each time.</p>
<div class="chapters">${chapters.map(([name, note, commands], i) =>
  `<details${i === 0 ? " open" : ""}><summary><small>${chapterTime(i)}</small> ${name}</summary>
   <p>${note}</p>${commands.map(args => cmd("npx ai-context-lint@0.6.0 " + args)).join("")}</details>`
).join("")}</div>
<h2>Describe a change</h2>${cmd('npx ai-context-lint . --task "Change checkout total" --output checkout.md')}
<p>Use specific names that appear in your project. Each matching filename or directory term adds five points. Matching source terms add one point each, up to four. A score of ten qualifies a starting file. Task intent, tests and generated code can adjust the score.</p>
<h2>Request excerpts</h2>${cmd('npx ai-context-lint . --task "Change checkout total" --excerpts --json --output focused.md')}
<p>Look under <code>excerptBundle</code> for the estimated size of the rendered document and its whole-file comparison. Each excerpt has a path, line range, explanation and links to supporting excerpts.</p>
<h2>Find a named declaration</h2><p>Try an exact compound name such as <code>PaymentService</code>, or put a simple identifier in backticks. In v0.6.0, a qualified method match earns 25 points. An exact top-level JS/TS declaration usually earns 20. A competing mutable local flag can receive 4 instead. Only the strongest symbol bonus applies per implementation file. A comment mentioning that name gets no declaration bonus. Multiple definitions can still match.</p>
<h2>Understand selective fallback</h2><p>Check <code>excerptBundle.resolution</code>. With <code>resolved</code>, the compiler follows named references normally. With <code>selective-fallback</code>, it keeps a known wildcard or namespace module and its dependencies intact. In the checkout example, the receipt templates stay together while an unrelated shipping function drops out of pricing.</p>
<p>With <code>whole-file-fallback</code>, the entire selection stays together. Missing local imports, dynamic references and syntax errors can trigger this. In v0.5.0 and later, <code>excerptBundle.diagnostics</code> identifies paths and reasons even when nothing fits. Named and default imports from built-ins and packages stop at their import statements. Aliases can look like packages.</p>
<h2>Follow a single method</h2>
<p><strong>Experimental in v0.6.0.</strong> From the root of <a href="${repo}">the CLI repository</a>, try the included payment example with the npm package.</p>
${cmd('npx ai-context-lint@0.6.0 test-repo --task "Inspect PaymentService.processPayment" --excerpts --focus-method --budget 2000 --output focus.md')}
<p>Open <code>focus.md</code>. In the sample shop, you can follow the payment through the retry policy and HTTP client. The example used 451 tokens and reported nine call sites it could not follow. You can replace <code>test-repo</code> with your project path and name a single method on a top-level JavaScript or TypeScript class.</p>
<p>The trace follows local calls and constructors up to four calls deep. The class name ignores case, the method name must match exactly, and ambiguous targets fail. The whole trace must fit. With spare room the CLI may append up to three related test examples. It looks for matching method calls and task words, so examples can be incomplete or unrelated.</p>
<p><strong>Use this as a reading guide.</strong> Check the original source for imports, fields, callbacks and runtime behavior. The CLI does not run the tests it selects. Add <code>--json</code> to see the trace size in <code>budget.requiredTokens</code>, the total including examples in <code>budget.usedTokens</code>, and skipped calls in <code>excerptBundle.diagnostics</code>. <a href="/benchmarks/">See the Luxon comparison</a>.</p>
<h2>Review the result</h2><p>Matching is lexical. You may see extra files or miss relevant code. <a href="/budgets/">Set a Markdown budget</a> to control export size and inspect omissions.</p>
<p>The tool writes local files. You decide which code to share with your AI assistant.</p>`,
  ],
  [
    "budgets",
    "Task budgets",
    "Limit a Markdown export and see which code fits in v0.5.0 or later.",
    `
<h2>Check your version</h2><p>Task budgets require v0.5.0 or later. Check the CLI version before running the example.</p>
${cmd("npx ai-context-lint@latest --version")}
<h2>Set a limit</h2><p>From your own repository, replace the task with a change you’re working on. Choose a new output filename each time.</p>
${cmd('npx ai-context-lint@0.6.0 . --task "Change checkout total" --excerpts --budget 2000 --json --output checkout.md')}
<p>The limit covers the task, code, paths, headings, fences and omission notes in Markdown. JSON diagnostics are separate. Omit <code>--excerpts</code> to select whole files. For a source-size gate before export, use <a href="/ci/">CI checks</a>.</p>
<h2>Try the checkout example</h2><p>Run these commands in a fresh directory with Node.js 22.12 or newer. The fixture lives in the CLI repository.</p>
${cmd("git clone https://github.com/iamYashSinha/ai-context-lint.git\ncd ai-context-lint\nnpm ci\nnpm run build")}
${cmd('node dist/cli.js tests/fixtures/checkout --task "Change checkout total" --excerpts --budget 300 --output checkout.md')}
<pre class="tree">Whole files       493 tokens
Excerpts          385 tokens
Budget of 300     220 tokens</pre>
<p>All four files still contribute code. Excerpts remove unrelated functions. Compact headings and notes account for the drop from 385 to 220. Try 219 with a new output path. The command refuses to cut the required receipt chain. These are Markdown estimates using <code>o200k_base</code>. Actual agent usage varies.</p>
<h2>Read the exit code</h2><p><strong>0 · fits</strong> — Review <code>budget.includedFiles</code>, <code>usedTokens</code> and <code>omitted</code>. A size fit cannot guarantee all relevant code was found.</p>
<p><strong>1 · required-over-budget</strong> — Check <code>budget.requiredTokens</code> and raise the limit or narrow the task. Other CLI errors may also exit 1.</p>
<p><strong>2 · no-matches</strong> — Check the directory and try a specific filename or symbol. On either budget refusal a requested output file contains only a diagnostic. It can exceed a tiny limit. Check the exit code before sharing the file.</p>
<h2>Check what was left out</h2><p>The highest-ranked starting file and its known prerequisites must fit. Ties favor public-looking paths, index files and shallower paths. The compiler tries remaining groups in order and counts shared code once. The selection can miss a better combination.</p>
<p>Check <code>budget.omittedTiedRoots</code> for equally ranked alternatives, <code>budget.unresolvedLocal</code> for missing imports and <code>excerptBundle.diagnostics</code> for fallback reasons. <a href="/tasks/">Learn how excerpts work</a>.</p>`,
  ],
  [
    "benchmarks",
    "Benchmarks",
    "80 agent sessions across three studies. We measured fix correctness, full-session tokens and estimated cost separately from the size of exported files.",
    `
<span id="does-a-shorter-guide-help-"></span><h2>Latest results on one Luxon bug</h2>
<p><strong>24 December 2026</strong> · We ran 30 fresh GPT-6 Sol sessions on <a href="https://github.com/moment/luxon/issues/1625">Luxon #1625</a>. The agent had to reject <code>18:30 AM</code> while preserving valid times. Each fix had to apply cleanly, pass seven checks and match 150 inputs against the upstream fix.</p>
<div class="study">
<table>
<caption>Ten attempts per approach on one bug, including failures</caption>
<thead><tr><th scope="col">Approach</th><th scope="col">Passed</th><th scope="col">Total tokens</th><th scope="col">Est. USD</th></tr></thead>
<tbody>
<tr><th scope="row">Direct prompt</th><td>5/10</td><td>978,559</td><td>$0.4145</td></tr>
<tr><th scope="row">Method focus</th><td>10/10</td><td>562,415</td><td>$0.4915</td></tr>
<tr><th scope="row">Navigation prototype</th><td>2/10</td><td>614,064</td><td>$0.3951</td></tr>
</tbody></table>
</div>
<p>Method focus used <strong>42.5% fewer session tokens</strong> than direct prompting and cost an estimated <strong>18.6% more</strong> because more input was uncached. These are estimates at fixed rates. We ran the sessions on a subscription.</p>
<p><strong>One bug, two different runs.</strong> In the earlier comparison, method focus passed 8/10 and direct prompting passed 2/10. We used this issue during development. Neither run establishes a general success rate.</p>
<p>We rotated the order of the approaches. Direct received the issue alone. Method focus added 11,805 tokens of code and examples. The unreleased navigation prototype added a 488-token list of locations. All proposals edited the parser, but five guide proposals rejected valid times and three threw exceptions.</p>
<p><a href="${followup}/NAVIGATION.md">Read the method and failures</a> · <a href="${followup}/luxon-navigation.csv">Inspect all 30 sessions</a> · <a href="${followup}/check-luxon.mjs">Check the grader</a> · <a href="${followup}/luxon-guide.md">See the guide</a></p>
<h2>What changes by feature?</h2>
<p>These v0.6.0 examples run locally without an agent. They measure source or exported Markdown. None measures the cost of a complete AI session.</p>
<div class="option"><code>Scan and generated code</code><p>Adding a generated catalog to the six-file payment sample raises the source estimate from 620 to 10,625 tokens. The scanner flags the catalog’s 94.2% share.</p></div>
<div class="option"><code>Dependency analysis</code><p>PaymentService has 71 tokens alone and 620 with imports. Selecting RetryPolicy too still totals 620 because the 310 tokens in its dependency tree are already counted.</p></div>
<div class="option"><code>Excerpts and method focus</code><p>For the same payment task, whole files use 971 Markdown tokens, detailed excerpts use 924 and method focus uses 453. The demo’s <strong>53% reduction</strong> compares 971 with 453. The partial trace skips nine call sites.</p></div>
<div class="option"><code>Selective fallback</code><p>Checkout excerpts keep two receipt files intact and drop unrelated shipping code. The export shrinks from 493 to 385 tokens. With a missing import the CLI warns and keeps available files whole.</p></div>
<div class="option"><code>Budgets and tests</code><p>At 500 tokens, the payment excerpts need 625 and return a warning without source. A focused trace fits. In a separate Receipt example, including a relevant test increases the trace from 93 to 152 tokens.</p></div>
<p><a href="/demo-samples.zip" download>Download the samples</a> · <a href="/tasks/#run-the-demo">Run the exact commands</a></p>
<p>JSON and CI expose the results and enforce limits. We have not measured a separate effect on fix quality for these options or for test selection alone.</p>
<h2>Did prepared context help?</h2>
<p>In our separate 30-session pilot across five projects, direct prompting and v0.5.0 budgeted excerpts each passed focused checks on <strong>8 of 10 issues</strong>. The budgeted runs used <strong>11.6% fewer tokens</strong> in total, yet their estimated cost rose <strong>13.1%</strong>. More of the input was uncached, which cost more at the rates we used.</p>
<h2>Three ways to tackle the same bugs</h2>
<p>We picked two historical issues each from Axios, date-fns, Luxon, node-semver and validator.js. For each issue, GPT-6 Sol started from the same pre-fix code and could search locally. We applied each proposed edit separately and ran focused checks.</p>
<div class="option"><code>Direct prompt</code><p>8/10 passed · 562,983 tokens · $0.2867 estimated<br>The agent started with the issue description alone.</p></div>
<div class="option"><code>Whole files</code><p>9/10 passed · 604,795 tokens · $0.3364 estimated<br>v0.3.0 supplied files in 3 of 10 sessions.</p></div>
<div class="option"><code>Excerpts</code><p>8/10 passed · 497,686 tokens · $0.3241 estimated<br>v0.5.0 supplied a bundle in 6 of 10 sessions.</p></div>
<p>The 16,000-token limit applied only to the initial Markdown attachment. When nothing fit or matched, the agent continued with the issue alone. We counted those sessions too. Totals include cached input and output across ten sessions per approach.</p>
<p>Only three issues cost less with budgeted excerpts than with direct prompting. We estimated costs using $2 per million uncached input tokens, $0.20 per million cached input tokens and $10 per million output tokens. The sessions ran on a subscription. Each approach had one attempt per issue, so your results may vary.</p>
<h2>Did we find the right files?</h2>
<p>For <a href="https://github.com/axios/axios/issues/6546">Axios #6546</a>, the original bundle used 12,603 tokens and missed all three files changed in the upstream fix. After <a href="${repo}/pull/72">the ranking update on main</a>, the bundle used 13,051 tokens and included one of them, <code>buildURL.js</code>.</p>
<p>We replayed selection offline on the same ten issues. At 16,000 tokens, the number of bundles containing at least one upstream-edited implementation file went from <strong>5 to 8</strong>. At 8,000 it went from 3 to 4. At 4,000 it stayed at 2. Both Luxon tasks still needed over 75,000 tokens.</p>
<p>These examples helped us develop the update. Finding a file does not guarantee the relevant lines were included. This ten-issue replay used no new AI sessions.</p>
<h2>How did v0.6.0 method focus perform on Luxon?</h2>
<p>In the earlier 20-session study we repeated <a href="https://github.com/moment/luxon/issues/1625">one parsing issue</a> ten times per approach. The goal was to reject <code>18:30 AM</code> while preserving valid inputs. A previous proposal also rejected <code>13:30</code> without AM or PM. We added 150 compatibility inputs to catch that mistake.</p>
<p>We alternated which approach went first. Both could inspect the same pre-fix checkout. The focused sessions received an 11,805-token bundle. The method trace used 11,115 tokens and three existing test examples plus a review note added 690. We kept the grading checks separate.</p>
<div class="option"><code>Direct prompt</code><p>2/10 fully passed · 862,720 total tokens · $0.3808 estimated</p></div>
<div class="option"><code>Method focus</code><p>8/10 fully passed · 567,552 total tokens · $0.4942 estimated</p></div>
<p>Each pass required an applicable edit, seven original checks and all 150 comparisons with the upstream fix. The focused sessions used 34.2% fewer total tokens and cost an estimated 29.8% more. They used 165,663 uncached input tokens compared with 74,093 for direct prompts.</p>
<p>Two focused edits each rejected 12 valid cases without AM or PM. This issue guided development. We cannot infer performance across other projects or separate the effect of the examples from the rest of the prompt. <a href="${repo}/blob/fd3b8f53568f0094dfbf961e836e0d15879c1851/benchmarks/real-issues/LUXON.md">Inspect all ten pairs</a>, <a href="${evidence}/luxon-sessions.csv">review the 20 session records</a> or <a href="/tasks/">try the method trace</a>.</p>
<h2>Check the results</h2>
<p><a href="${evidence}/README.md">Read the issue-by-issue report</a> or inspect the <a href="${evidence}/scores.csv">30 session records</a>, <a href="${evidence}/retrieval.csv">60 offline results</a> and <a href="${evidence}/tasks.json">pinned source revisions</a>.</p>
<p><a href="/budgets/">Try a token budget on your own project</a>.</p>`,
  ],
  [
    "ci",
    "CI checks",
    "Catch changes that exceed a source token threshold.",
    `
<h2>Set a threshold</h2><p>Use <code>--ci --max-tokens</code> to reject oversized source context. Use <a href="/budgets/">--budget</a> to select Markdown within a limit. When combined, the CI check runs first.</p>${cmd("npx ai-context-lint . --ci --max-tokens 50000")}<p>Choose a limit based on a normal scan of your project. A total above the limit returns exit code 1. The check does not trim your bundle.</p>
<h2>GitHub Actions</h2><p>Add this step after checkout and Node setup. Pin the package version so your CI check stays consistent.</p>${cmd("- name: Check AI context size\n  run: npx --yes ai-context-lint@0.6.0 . --ci --max-tokens 50000")}
<h2>Inspect a failure</h2><p>Run the same scan without <code>--ci</code> and look at large source files, generated files and high-amplification imports. For selected contexts the check uses the combined source estimate, before Markdown formatting.</p>`,
  ],
  [
    "cli",
    "CLI reference",
    "Commands and flags in v0.6.0. Check your installed version first.",
    `
${cmd("npx ai-context-lint --help")}<h2>Usage</h2><p><code>ai-context-lint [options] [path]</code> defaults to the current folder.</p>
${[
  [
    "--files &lt;files...&gt;",
    "Analyze one or more files and their imports. Cannot be combined with --task.",
  ],
  [
    "--task &lt;description&gt;",
    "Select likely source files from a quoted task description. Experimental.",
  ],
  ["--budget &lt;tokens&gt;", "Limit rendered Markdown to a non-negative integer token count. Requires --task and v0.5.0 or later. <a href=\"/budgets/\">See exit codes</a>."],
  ["--focus-method", "Experimental in v0.6.0. Trace one Class.method up to four calls deep. Requires --task, --excerpts and --budget. <a href=\"/tasks/\">Try the payment example</a>."],
  ["--excerpts", "Extract declarations for a task when safe. Requires --task."],
  [
    "--output &lt;path&gt;",
    "Write a task bundle to a new Markdown file in an existing directory.",
  ],
  ["--json", "Write the report as JSON to standard output."],
  ["--ci", "Enable threshold checking."],
  ["--max-tokens &lt;number&gt;", "Set the nonnegative token limit for CI."],
  ["-V, --version", "Print the installed version."],
  ["-h, --help", "List commands and options."],
]
  .map(
    ([k, v]) =>
      '<div class="option"><code>' + k + "</code><p>" + v + "</p></div>",
  )
  .join("")}
<h2>Estimation</h2><p>The CLI uses the o200k_base tokenizer. Actual agent usage depends on model instructions, tool calls, caching and how you share the result.</p>`,
  ],
  [
    "releases",
    "Releases",
    "What’s available on npm and what’s coming next.",
    `
<p><a href="${npm}">npm package</a> · <a href="${repo}/blob/main/CHANGELOG.md">Full changelog</a> · <a href="${repo}/issues">Roadmap</a></p>
<h2>v0.6.0 <small>Latest release · Dec 24, 2026</small></h2><p>Trace a <a href="/tasks/">named method</a> and review related tests when they fit. Ranking also considers method names, parameters and property usage. If required context exceeds your budget, the CLI can point to a matching file and line.</p>
<p><a href="${npm}/v/0.6.0">View v0.6.0 on npm</a> or update your global install.</p>${cmd("npm install -g ai-context-lint@latest")}
<h2>v0.5.0 <small>Dec 24, 2026</small></h2><p><a href="/budgets/">Task budgets</a> limit rendered Markdown, preserve known prerequisites and report omissions or an empty match. <a href="/tasks/">Selective fallback</a> keeps affected modules intact while trimming independent code. Exact declaration matches improve retrieval in generic files. Relative imports now cover multiline statements and directory indexes.</p>
<h2>v0.4.1 <small>Dec 22, 2026</small></h2><p>Improved handling of accented words and compact identifiers. Matching short names across hyphens and underscores helps the compiler find relevant paths. Source matches now contribute up to four points per file.</p>
<h2>v0.4.0 <small>Dec 21, 2026</small></h2><p>Experimental declaration excerpts for task bundles. Follow references across files and compare estimated Markdown sizes with <code>--excerpts --json</code>.</p>
<h2>v0.3.0</h2><p>Introduced task-based file selection and Markdown export. Requires Node.js 22.12 or newer.</p>
<h2>Follow releases</h2><p>On <a href="${repo}">GitHub</a>, select Watch, then Custom and Releases to get GitHub release notifications. Check npm for the latest published package.</p>`,
  ],
];
const header = `<header><div class="wrap top">${label}<nav><a href="/docs/">Docs</a><a href="/features/">Features</a><a href="/releases/">Releases</a></nav><div class="tools"><button class="search" aria-label="Search docs">${icon("search")}<span>Search docs</span><kbd>⌘ K</kbd></button><button class="sponsor" aria-haspopup="dialog" aria-controls="support"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 8h14v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 9h1a3.5 3.5 0 0 1 0 7h-1M7 2v3m5-3v3"/></svg>Sponsor</button><a class="github" aria-label="GitHub repository" href="${repo}">${icon("github")}</a><button class="theme" aria-label="Toggle color theme">${icon("moon")}${icon("sun")}</button><button class="menu" aria-label="Toggle navigation" aria-expanded="false">${icon("menu")}</button></div></div></header>`;
const footer = `<footer><div class="wrap">${label}<span>MIT License · Built by <a href="https://github.com/iamYashSinha">Yash Sinha</a></span><a href="${repo}">GitHub</a><a href="${npm}">npm</a><a href="${repo}/issues">Issues</a></div></footer>
<dialog id="support" aria-labelledby="support-title">
  <div>
    <button class="close" aria-label="Close sponsor dialog">×</button>
    <h2 id="support-title">Support ai-context-lint</h2>
    <p>If this tool saved you time, you can help me keep it free and open source.</p>
    <img src="/coffee.png" width="210" height="210" alt="Scan to support Yash Sinha on Buy Me a Coffee">
    <a href="https://buymeacoffee.com/yashsinha13" target="_blank" rel="noopener noreferrer">Buy me a coffee <span aria-hidden="true">↗</span></a>
  </div>
</dialog>
<dialog id="finder"><div class="query">${icon("search")}<input type="search" placeholder="Search documentation" aria-label="Search documentation"><button class="close" aria-label="Close search">Esc</button></div><div class="results"></div></dialog><script src="/app.js"></script><script type="module">
  import { inject } from "/analytics.js";
  import { injectSpeedInsights } from "/speed-insights.js";
  if (location.protocol === "https:") {
    inject({ mode: "production" });
    injectSpeedInsights({ mode: "production" });
  }
</script>`;
const cloud =
  '<svg viewBox="0 0 55 17" shape-rendering="crispEdges" fill="white"><path d="M0 14h4v-3h5V8h8V4h4V1h11v3h4v5h8v2h5v3h6v3H0z"/></svg>';
const star =
  '<svg viewBox="0 0 11 13" shape-rendering="crispEdges" fill="currentColor"><path d="M5 0h1v4h2v2h3v1H8v2H6v4H5V9H3V7H0V6h3V4h2z"/></svg>';
const home = `<main><section class="hero"><div class="clouds">${cloud.repeat(5)}</div><div class="wrap lead"><div class="intro"><a class="badge" href="/releases/"><i></i> v0.6.0 <span>·</span> Latest release</a>
<h1>Less context.<br><em>More signal.</em></h1>
<p>Measure token costs, trace dependencies, and give your AI coding assistant the code that matters.</p>
<div class="actions"><a href="/docs/" class="primary">${icon("book")}Get started</a><button id="watch">${icon("play")}Watch demo · 2:36</button></div>
<div class="install"><b>$</b><code>npx ai-context-lint .</code>${copy}</div></div>
<div class="art" aria-hidden="true"><div class="shadow"></div><img src="/mascot.svg" alt="">${star.repeat(6)}<i class="chip c1">{ }</i><i class="chip c2">&lt;/&gt;</i><i class="chip c3">#</i></div>
</div></section>
<section class="wrap explore"><h2>Explore the docs</h2><div class="cards">${[
  [
    0,
    "terminal",
    "Quick start",
    "Run your first scan and read the token report.",
  ],
  [
    2,
    "branch",
    "Dependency analysis",
    "See how imports add to the cost of a file.",
  ],
  [
    3,
    "layers",
    "Task bundles",
    "Select code for a task and set a Markdown token budget.",
  ],
]
  .map(
    ([i, n, t, d]) =>
      `<a href="/${pages[i][0]}/"><div>${icon(n)}</div><h3>${t}</h3><p>${d}</p></a>`,
  )
  .join("")}</div></section>
<section class="sample"><div class="wrap split"><div><span class="eyebrow">INTERACTIVE EXAMPLE</span><h2>What does one file pull in?</h2><p>Our sample cart uses pricing rules, which check membership. Pick a file to see its own size and the imports it brings along.</p><div class="tabs">${["Cart", "Pricing", "Membership"].map((s, i) => '<button data-choice="' + i + '">' + s + "</button>").join("")}</div></div><div class="report" aria-live="polite"></div></div></section></main>
<dialog id="movie" aria-label="ai-context-lint v0.6.0 product demo">
<button class="close" aria-label="Close video">×</button>
<video controls playsinline preload="none" width="1440" height="1080" poster="/launch-060.webp" src="/launch-060.mp4" aria-label="Full CLI walkthrough with on-screen explanations and instrumental music"></video>
<div class="try-demo"><select id="chapter" aria-label="Jump to a demo chapter">
<option value="" selected disabled>Jump to chapter</option>
${chapters.map(([name], i) => `<option value="${i * 13}">${chapterTime(i)} · ${name}</option>`).join("")}
</select><span class="demo-command"><code>npx ai-context-lint .</code>${copy}</span><a href="/tasks/#run-the-demo">Get examples →</a></div></dialog>`;
const escape = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
const layout = (title, desc, body) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${escape(desc)}"><meta property="og:title" content="${title}"><meta property="og:description" content="${escape(desc)}"><link rel="icon" href="/logo.svg"><link rel="stylesheet" href="/style.css"><script>try{if(localStorage.theme==='dark')document.documentElement.classList.add('dark')}catch{}</script></head><body>${header}${body}${footer}</body></html>`;
writeFileSync(
  "dist/index.html",
  layout(
    "ai-context-lint — Context analysis for AI coding assistants",
    "Measure repository token costs, trace dependencies and export task-specific Markdown bundles with the open-source CLI.",
    home,
  ),
);
for (const [id, title, desc, html] of pages) {
  mkdirSync("dist/" + id, { recursive: true });
  const side = pages
    .map(
      ([key, name]) =>
        '<a href="/' +
        key +
        '/" ' +
        (key === id ? 'aria-current="page"' : "") +
        ">" +
        name +
        "</a>",
    )
    .join("");
  const heads = [];
  const content = html.replace(/<h2>(.*?)<\/h2>/g, (_, h) => {
    const name = h.split(" <small>")[0],
      slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    heads.push('<a href="#' + slug + '">' + name + "</a>");
    return '<h2 id="' + slug + '">' + h + "</h2>";
  });
  const next = pages[(pages.findIndex((p) => p[0] === id) + 1) % pages.length];
  writeFileSync(
    "dist/" + id + "/index.html",
    layout(
      title + " · ai-context-lint",
      desc,
      `<main class="wrap doc"><aside><b>Documentation</b>${side}</aside><article><details><summary>Browse documentation</summary>${side}</details><span class="eyebrow">AI-CONTEXT-LINT / CLI GUIDE</span><h1>${title}</h1><p class="subtitle">${desc}</p>${content}<a class="next" href="/${next[0]}/">Next · ${next[1]}</a></article><aside><b>On this page</b>${heads.join("")}</aside></main>`,
    ),
  );
}
writeFileSync(
  "dist/search.json",
  JSON.stringify(
    pages.map(([id, title, desc, html]) => ({
      id,
      title,
      desc,
      body: html.replace(/<[^>]+>/g, " "),
    })),
  ),
);
