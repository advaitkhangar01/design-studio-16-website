# Production Deployment Guide — Design Studio 16 Website

This document describes how to deploy the **Design Studio 16** public website (`designstudio16.co.in` and `www.designstudio16.co.in`) using [`deploy.sh`](./deploy.sh).

## Scope & Safety Boundary

`deploy.sh` is **exclusively** for the Design Studio 16 public website.

- **Permitted to affect:**
  - Application checkout at `/var/www/design-studio-16-website` (branch `rebuild/clean-slate`)
  - `node_modules/` and `.next/` inside `/var/www/design-studio-16-website`
  - PM2 process **`ds16-website`** (bound to `127.0.0.1:3001`)
- **Never touched by this script:**
  - PM2 process `ds16-final` (Design Studio 16 CRM)
  - PM2 process `reachx` (ReachX)
  - PostgreSQL services or databases
  - Nginx configuration
  - SSL certificates
  - Any other applications, domains, or subdomains hosted on the VPS

## Production Environment

| Setting | Value |
| --- | --- |
| Application | Design Studio 16 Website (Next.js 16) |
| Primary domain | `https://designstudio16.co.in` |
| Secondary domain | `https://www.designstudio16.co.in` |
| Server OS | Ubuntu 24.04 LTS |
| Application directory | `/var/www/design-studio-16-website` |
| Repository | `https://github.com/advaitkhangar01/design-studio-16-website` |
| Production branch | `rebuild/clean-slate` |
| Node.js | `v20.20.2` (npm) |
| Host binding & port | `127.0.0.1:3001` |
| PM2 process name | `ds16-website` |

## Prerequisites

Before running `./deploy.sh` on the VPS, ensure:

1. You are inside `/var/www/design-studio-16-website`.
2. `git`, `node`, `npm`, `pm2`, and `curl` are installed and available in `PATH`.
3. The repository is checked out on branch `rebuild/clean-slate`.
4. The Git working tree is completely clean (no uncommitted or untracked changes).
5. The PM2 process `ds16-website` already exists and is configured to run on `127.0.0.1:3001` (the script will **not** create a new PM2 process).
6. Network access is available to pull from `origin` (`github.com`) and verify the public HTTPS domains.

## What `deploy.sh` Does

The script runs with `set -Eeuo pipefail` and executes these steps in order:

1. Displays a deployment banner with start time, paths, branch, PM2 name, and URLs.
2. Verifies the script is running from `/var/www/design-studio-16-website`.
3. Verifies `git`, `node`, `npm`, `pm2`, and `curl` are installed (and warns if Node.js differs from `v20.20.2`).
4. Verifies the active Git branch is `rebuild/clean-slate`.
5. Verifies the Git working tree is clean (exits without modifying files if dirty).
6. Runs `git fetch origin rebuild/clean-slate`.
7. Runs `git pull --ff-only origin rebuild/clean-slate` and records previous/latest commit hashes.
8. Installs dependencies with `npm ci --no-audit --no-fund`.
9. Runs TypeScript validation with `npm run typecheck`.
10. Builds the production app with `npm run build`.
11. Confirms PM2 process `ds16-website` exists, then runs `pm2 restart ds16-website --update-env`.
12. Waits 4 seconds for Next.js to initialize.
13. Performs retried HTTP `200` health checks on:
    - `http://127.0.0.1:3001/`
    - `http://127.0.0.1:3001/projects`
    - `http://127.0.0.1:3001/services`
    - `http://127.0.0.1:3001/contact`
14. Performs retried HTTP `200` health checks on:
    - `https://designstudio16.co.in`
    - `https://www.designstudio16.co.in`
15. Prints a summary of every step, commit hashes, elapsed time, and `pm2 status ds16-website`.

## How to Deploy

On the VPS:

```bash
cd /var/www/design-studio-16-website
chmod +x deploy.sh   # required only once if not already executable
./deploy.sh
```

> **Note:** If `npm ci`, `npm run typecheck`, or `npm run build` fails, `deploy.sh` exits immediately and does **not** restart `ds16-website`.

## Exit Codes

| Code | Meaning |
| --- | --- |
| `0` | Deployment succeeded and all health checks returned HTTP `200` |
| `2` | Wrong working directory |
| `3` | Missing required tool (`git`, `node`, `npm`, `pm2`, `curl`) |
| `4` | Wrong Git branch or not a Git repository |
| `5` | Uncommitted or untracked files in Git working tree |
| `6` | `git fetch` failed |
| `7` | `git pull --ff-only` failed |
| `8` | `npm ci` failed |
| `9` | `npm run typecheck` failed |
| `10` | `npm run build` failed |
| `11` | PM2 process `ds16-website` missing or restart failed |
| `12` | Local HTTP health check failed (after PM2 restart) |
| `13` | Public domain HTTP health check failed (after PM2 restart) |

## Troubleshooting Failures

### Dirty working tree (exit code `5`)

Inspect local changes manually before retrying:

```bash
git status
git diff
```

`deploy.sh` never discards, resets, stashes, or overwrites your changes.

### Fast-forward pull failed (exit code `7`)

The local `rebuild/clean-slate` branch has diverged from `origin/rebuild/clean-slate`. Inspect history with `git status` and `git log --oneline -n 10` before resolving manually.

### Build or typecheck failed (exit codes `8`, `9`, `10`)

The running `ds16-website` process was **not** restarted, so the previous version remains live. Fix the error on the branch, push to `rebuild/clean-slate`, and re-run `./deploy.sh`.

### PM2 process missing (exit code `11`)

Confirm `ds16-website` is registered under the current user's PM2 daemon:

```bash
pm2 status ds16-website
```

### Health check failed after restart (exit codes `12`, `13`)

`deploy.sh` automatically prints the last 50 lines of logs for `ds16-website`. To investigate further without affecting other services:

```bash
pm2 describe ds16-website
pm2 logs ds16-website --lines 50 --nostream
curl -i --max-time 10 http://127.0.0.1:3001/
```

If local endpoints (`127.0.0.1:3001`) return HTTP `200` but public HTTPS domains fail (exit code `13`), check DNS, Nginx routing, or TLS certificate expiry separately — and note that `deploy.sh` requires an exact HTTP `200` (if `www.designstudio16.co.in` is configured with a `301`/`308` redirect, update the health check expectation accordingly).
