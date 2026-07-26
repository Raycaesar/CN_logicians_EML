# AGENTS.md — CN_logicians_EML

## Project

This repository contains the bilingual static website:

**Early Chinese Logicians and Modal Logic / 早期中国逻辑学家与模态逻辑**

The public site is deployed through GitHub Pages.

The project must remain a lightweight static website based on HTML, CSS, and vanilla JavaScript. Do not introduce a framework, backend, bundler, package-heavy build system, or client-side router unless a future task explicitly authorizes it.

## Primary working documents

Before making substantial changes, read:

1. this `AGENTS.md`;
2. `revision/00_CN_logicians_EML_repository_audit.md`;
3. the files explicitly named in the current task.

Treat the audit as the current defect register and staged modernization plan. Do not edit or rewrite the audit report.

## Working authority

You are authorized to edit files, create files within the task scope, and run appropriate local checks without repeatedly asking for confirmation.

Do not pause for approval before ordinary:

* source-file edits;
* creation of scoped test or support files;
* local static-server commands;
* validation;
* linting;
* repository searches;
* non-destructive test commands.

Ask a question only if a genuinely indispensable fact is missing and proceeding would probably cause a material scholarly error or destructive action. Otherwise make the narrowest reasonable assumption, proceed, and record it in the completion summary.

## Git restrictions

Do not:

* create or switch branches;
* stage files;
* commit;
* amend commits;
* push;
* pull;
* rebase;
* merge;
* reset;
* clean the repository;
* create a pull request;
* alter Git remotes.

The user handles all Git operations.

You may run read-only Git commands such as `git status`, `git diff --stat`, `git log`, or `git diff` when needed for your own verification.

Do not print or reproduce a full diff in the final response.

## Scope discipline

Follow the exact task scope.

Do not turn a bounded repair into:

* a repository-wide rewrite;
* a visual redesign;
* a framework migration;
* a new content-generation stage;
* a scholarly reinterpretation;
* a file and directory reorganization not requested by the task.

Preserve current public URLs unless the task explicitly authorizes a compatibility redirect or route change.

Preserve portrait filenames and binary image files unless explicitly instructed otherwise.

Do not publish, copy, move, or expose private archives, unauthorized scans, or research materials that are not already public repository assets.

## Scholarly-content rules

This is a scholarly public-history project.

Do not invent, strengthen, harmonize, or silently correct historical or logical claims.

Distinguish:

* documented historical fact;
* modern formal reconstruction;
* interpretive thesis;
* research hypothesis;
* open question.

Do not rewrite substantive historical prose unless the task provides approved wording or clearly authorizes a specific correction.

Do not use promotional formulations such as “monumental,” “irreplaceable,” “absolute core,” “true founder,” or equivalent language unless the supplied source specification explicitly requires them.

Preserve mathematical formulas and proof architecture unless the task explicitly authorizes a mathematical correction.

## Technical principles

Maintain:

* static GitHub Pages compatibility;
* meaningful no-JavaScript fallback where practical;
* semantic HTML;
* keyboard accessibility;
* visible focus;
* bilingual parity;
* correct `html.lang`;
* readable failure behavior;
* responsive behavior;
* source-level readability.

Prefer small shared utilities over copied implementations, but do not perform Stage 2 architectural extraction during a Stage 1 repair unless explicitly requested.

For dynamic mathematics:

* insert reviewed raw TeX;

* rerender only the changed:

* insert reviewed root;

* do not repeatedly render already generated KaTeX markup;

* retain readable raw notation if KaTeX is unavailable.

Avoid inline event handlers in new code when a scoped JavaScript listener is practical.

Avoid adding dependencies for checks that can be implemented with existing tools or a small local script. Do not install global packages.

## Verification

Run all relevant checks available in the local environment.

At minimum, when applicable, verify:

* all current HTML routes;
* all supported scholar IDs;
* missing and unknown scholar IDs;
* portrait paths;
* bilingual switching in both directions;
* persistence of language choice;
* keyboard activation;
* accordion state;
* dynamic KaTeX rendering;
* no-JavaScript fallback;
* narrow-width overflow;
* HTML validity or an equivalent structural check;
* absence of duplicate translation keys.

If a preferred tool is unavailable, use a reasonable lightweight substitute. Do not stop merely because one optional validation package is missing.

## Logs

Do not create an implementation log unless the current prompt explicitly requests one.

When a log is requested:

* place it under `revision/`;
* record scope, changed files, implementation decisions, tests and results, unresolved issues, and protected material left unchanged;
* do not paste full diffs;
* do not claim a test passed unless it was actually run.

## Completion response

Keep the final terminal response concise.

Report only:

1. what was completed;
2. files changed or created;
3. checks run and their results;
4. any concrete unresolved issue.

Do not show full diffs.

Do not repeat the task instructions.

Do not claim to have committed or pushed anything.
