# CI/CD Pipeline Documentation

## Overview

This project uses GitHub Actions to automate testing, building, and deployment. Three workflows are configured:

## 1. CI Pipeline (`ci.yml`)

**Triggers:** On push to `main` or `develop` branches, and on pull requests

**Jobs:**
- **test-and-build**: Tests across Node.js 18.x and 20.x
  - Checks out code
  - Sets up Node.js with npm caching
  - Installs dependencies
  - Runs tests (`npm test`)
  - Builds the project (`npm run build`)
  - Uploads build artifacts to GitHub for retention

- **code-quality**: Performs quality checks
  - Scans for unused dependencies
  - Verifies project structure

**Artifacts:** Build outputs are saved for 7 days

## 2. CD Pipeline (`cd.yml`)

**Triggers:** On push to `main` branch, or after successful CI pipeline completion

**Job: deploy**
- Builds the production version
- Deploys to GitHub Pages automatically
- The site will be available at: `https://<username>.github.io/<repo-name>`

**To customize GitHub Pages domain:**
- Edit the `cname:` field in `cd.yml` and add your custom domain

## 3. Security Check (`security-check.yml`)

**Triggers:** On push/PR to `main` or `develop`, and weekly on Sundays

**Checks:**
- Runs `npm audit` to detect dependency vulnerabilities
- Uses Trivy for filesystem scanning
- Reports security findings to GitHub's Security tab

## Setup Instructions

1. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Set source to "GitHub Actions"

2. **Configure Branch Protection (Optional but Recommended):**
   - Settings → Branches → Add rule
   - Require CI checks to pass before merging to `main`

3. **Add vitest to your project** (if not already installed):
   ```bash
   npm install --save-dev vitest @vitest/ui
   ```

4. **Create a test file** (e.g., `src/domain/entites/usecases/CreateTodo.test.js`):
   ```javascript
   import { describe, it, expect } from 'vitest';
   import CreateTodo from './CreateTodo';
   import InMemoryTodoRepository from '../../../data/repositories/InMemoryTodoRepository';

   describe('CreateTodo', () => {
     it('should create a new todo', () => {
       const repo = new InMemoryTodoRepository();
       const createTodo = new CreateTodo(repo);
       const todo = createTodo.execute('Test Todo');
       
       expect(todo).toBeDefined();
       expect(todo.title).toBe('Test Todo');
     });
   });
   ```

5. **Update vitest config** in `vite.config.js` (if not present):
   ```javascript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   export default defineConfig({
     plugins: [react()],
     test: {
       environment: 'jsdom',
       globals: true,
     }
   })
   ```

## Workflow Status

- View pipeline status in your GitHub repository under the "Actions" tab
- Each workflow run shows detailed logs and test results
- Failed runs prevent merging to `main` if branch protection is enabled

## Environment Variables & Secrets

Currently, the workflows use only `secrets.GITHUB_TOKEN` (provided automatically by GitHub).

To add custom secrets:
1. Go to Settings → Secrets and variables → Actions
2. Add new secrets (e.g., deployment keys, API tokens)
3. Reference in workflows: `${{ secrets.SECRET_NAME }}`
