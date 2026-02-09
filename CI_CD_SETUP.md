# CI/CD Setup Guide

This project uses GitHub Actions for continuous integration and deployment to npm.

## Workflows

### 1. CI Workflow (`.github/workflows/ci.yml`)

**Triggers:**
- On every push to the `main` branch
- On every pull request to the `main` branch

**Steps:**
1. Checkout code
2. Setup Bun (latest LTS)
3. Install dependencies
4. Run linting checks
5. Build the project
6. Run tests

**Status:** ✅ Ready to use - requires no additional configuration

---

### 2. Publish Workflow (`.github/workflows/publish.yml`)

**Triggers:**
- On GitHub release creation

**Steps:**
1. Checkout code
2. Setup Bun (latest LTS)
3. Install dependencies
4. Build the project
5. Configure npm for trusted publishing (OIDC)
6. Publish to npm

**Status:** ⚙️ Requires Configuration

---

## Setup Instructions

### Step 1: Create Package on npm

If you haven't already, publish the package manually or set it up on npm:

```bash
npm login
npm publish --access public
```

### Step 2: Configure OIDC for npm (Trusted Publishing)

This project uses **npm's Trusted Publishing** via OIDC (OpenID Connect), which means:
- ✅ No npm secrets or tokens to store
- ✅ No secrets to rotate
- ✅ Automatic OIDC token generation per publish (valid per-publish only)
- ✅ More secure than storing long-lived secrets

**Configuration on npm:**

1. Go to your npm package settings
2. Under **"Publishing access"** → **"Trusted publishers"**
3. Click **"Add a trusted publisher"**
4. Fill in:
   - **Publisher Type:** GitHub Actions
   - **GitHub repository:** `YOUR_USERNAME/actype-support`
   - **Workflow filename:** `.github/workflows/publish.yml`
   
That's it! No npm tokens to create or store in GitHub secrets.

### Step 3: Publish a Release

To trigger the publish workflow:

1. Create a new release on GitHub:
   ```bash
   git tag v0.1.0
   git push origin v0.1.0
   ```

2. Or use GitHub UI:
   - Go to your repository
   - Click **"Releases"** → **"Create a new release"**
   - Set tag and release title
   - Click **"Publish release"**

3. The workflow will automatically:
   - Build the package
   - Run tests
   - Publish to npm

---

## Environment Variables

**None required!** The publish workflow uses OIDC trusted publishing. GitHub Actions automatically provides an OIDC token that npm exchanges for temporary publishing credentials. No secrets need to be stored in GitHub.

---

## Monitoring

### View Workflow Runs

1. Go to your repository on GitHub
2. Click **"Actions"** tab
3. View all workflow runs and their status

### Troubleshooting

**CI fails:**
- Check the logs in GitHub Actions
- Verify all tests pass locally: `bun test`
- Check linting: `bun run lint`

**Publish fails:**
- Verify OIDC configuration on npm
- Check that package name is correct in `package.json`
- Verify version number is incremented
- Check GitHub Actions logs for detailed error messages

---

## Bun Version

The workflows use the **latest LTS version of Bun** maintained by oven.sh.

To pin to a specific version, edit both workflow files and change:
```yaml
bun-version: latest
```

to:
```yaml
bun-version: 1.1.x  # or any specific version
```

---

## Local Development

### Build
```bash
bun run build
```

### Test
```bash
bun test
```

### Lint
```bash
bun run lint
```

### Format
```bash
bun run format
```

---

## Reference Links

- [GitHub Actions Bun Setup](https://github.com/oven-sh/setup-bun)
- [npm Trusted Publishing](https://docs.npmjs.com/generating-tokens)
- [Publishing to npm from GitHub Actions](https://docs.github.com/en/actions/publishing-packages/publishing-nodejs-packages)
