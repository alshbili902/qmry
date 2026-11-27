---
trigger: always_on
---

# Automatic GitHub Push Rule

## Purpose

Automatically commit and push completed development changes to the QMRY GitHub repository after successfully finishing a requested task.

## Repository Configuration

- Repository: `https://github.com/alshbili902/qmry.git`
- Branch: `main`
- Remote: `origin`

## Required Workflow

Whenever a requested development task is fully completed, follow this workflow automatically:

### 1. Review Changes

- Run `git status`.
- Inspect modified files.
- Review changes using `git diff`.
- Identify newly created, modified, and deleted files.
- Ensure that changes are related to the completed task.

### 2. Protect Sensitive Information

Never commit:

- `.env` files.
- `.dev.vars` files.
- API keys.
- Access tokens.
- Passwords.
- Private credentials.
- Private certificates.
- Other sensitive information.

Verify that sensitive files are properly excluded by `.gitignore`.

Never expose secrets in commit messages or terminal output.

### 3. Run Quality Checks

Before committing:

- Run the available TypeScript checks.
- Run ESLint if configured.
- Run the project's production build using the existing build script.
- Run relevant tests if available.

For this project, use the existing Next.js and OpenNext Cloudflare configuration.

Do not invent scripts or change the deployment architecture.

### 4. Handle Failed Checks

If any important validation fails:

- Stop the automatic Git workflow.
- Do not create a commit.
- Do not push.
- Report the exact error.
- Attempt to fix the issue only when it is clearly related to the current task and safe to resolve.

Never push a known broken production build.

### 5. Commit Automatically

If all checks pass and there are actual changes:

- Stage only the intended project files.
- Create a meaningful commit message describing the completed work.
- Use a clear and concise message.
- Do not create empty commits.

Example:

`git add <intended-files>`

`git commit -m "Improve unique stage experiences"`

### 6. Push Automatically

Push the completed commit to:

`origin main`

Use:

`git push origin main`

Do not ask me to manually type Git commands for normal successful updates.

### 7. Handle Git Errors Safely

If authentication fails, explain the required authentication action.

If a remote update causes a non-fast-forward rejection:

- Do not use force push.
- Inspect the remote changes.
- Safely synchronize with the remote branch when possible.
- Preserve both local and remote work.
- Resolve conflicts carefully.
- Re-run validation before pushing.

Never execute:

- `git push --force`
- `git reset --hard`
- Destructive history rewrites.
- Commands that discard uncommitted user work.

If safe synchronization is not possible, stop and report the problem.

## Automatic Execution Policy

This rule must apply after every completed development task, not only when explicitly requested for a GitHub update.

When finishing a task:

1. Complete implementation.
2. Validate the project.
3. Review changes.
4. Commit.
5. Push to GitHub.
6. Report the result.

Do not interrupt normal development to ask for permission for every safe Git command, provided terminal permissions allow execution.

If Antigravity requires a permission approval, request it through its normal permission interface.

Do not claim that a push succeeded unless Git confirms it.

## Cloudflare Deployment

The GitHub repository is connected to Cloudflare.

After a successful push, Cloudflare should automatically start its configured deployment pipeline.

Do not manually deploy to Cloudflare unless explicitly requested.

Do not modify Cloudflare deployment configuration as part of this workflow.

## Completion Report

After every completed task, provide a concise report containing:

- Summary of implemented changes.
- Validation results.
- Commit message.
- GitHub push status.
- Any deployment-related issues if reported.

## IMPORTANT RULES

- This is an existing production project.
- Never rebuild the project from scratch.
- Never delete existing functionality.
- Never change the GitHub repository.
- Never change the target branch.
- Never force push.
- Never commit secrets.
- Never push failed or unvalidated changes.
- Preserve all existing Antigravity rules.
- Apply this workflow consistently after completed tasks.
