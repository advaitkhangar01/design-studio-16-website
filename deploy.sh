#!/usr/bin/env bash
# ==============================================================================
# Design Studio 16 Website — Production Deployment Script
# ==============================================================================
# Exclusively deploys the public Design Studio 16 Next.js website.
# Does not touch databases, Nginx, SSL certificates, or any other PM2 process.
# ==============================================================================

set -Eeuo pipefail

# ------------------------------------------------------------------------------
# Deployment Configuration
# ------------------------------------------------------------------------------
readonly APP_NAME="Design Studio 16 Website"
readonly APP_DIR="/var/www/design-studio-16-website"
readonly REPO_URL="https://github.com/advaitkhangar01/design-studio-16-website"
readonly DEPLOY_BRANCH="rebuild/clean-slate"
readonly EXPECTED_NODE_VERSION="v20.20.2"
readonly PM2_APP_NAME="ds16-website"
readonly APP_HOST="127.0.0.1"
readonly APP_PORT="3001"
readonly LOCAL_BASE_URL="http://${APP_HOST}:${APP_PORT}"
readonly PRIMARY_DOMAIN_URL="https://designstudio16.co.in"
readonly SECONDARY_DOMAIN_URL="https://www.designstudio16.co.in"

readonly -a LOCAL_HEALTH_URLS=(
  "${LOCAL_BASE_URL}/"
  "${LOCAL_BASE_URL}/projects"
  "${LOCAL_BASE_URL}/services"
  "${LOCAL_BASE_URL}/contact"
)

readonly -a PUBLIC_HEALTH_URLS=(
  "${PRIMARY_DOMAIN_URL}"
  "${SECONDARY_DOMAIN_URL}"
)

readonly STARTUP_WAIT_SECONDS=4
readonly CURL_CONNECT_TIMEOUT=5
readonly CURL_MAX_TIME=15
readonly HEALTH_CHECK_RETRIES=5
readonly HEALTH_CHECK_RETRY_DELAY=3

# ------------------------------------------------------------------------------
# Runtime State Tracking
# ------------------------------------------------------------------------------
CURRENT_STEP="Initialization"
PM2_RESTARTED=0
DEPLOY_START_TIME="$(date -u '+%Y-%m-%d %H:%M:%S UTC')"
DEPLOY_START_EPOCH="$(date '+%s')"
PREV_COMMIT="unknown"
LATEST_COMMIT="unknown"
CURRENT_BRANCH="unknown"

# Track step statuses for the final summary
INSTALL_STATUS="PENDING"
TYPECHECK_STATUS="PENDING"
BUILD_STATUS="PENDING"
PM2_STATUS="PENDING"
LOCAL_HEALTH_STATUS="PENDING"
PUBLIC_HEALTH_STATUS="PENDING"

# ------------------------------------------------------------------------------
# Terminal Colors (with fallback for non-interactive terminals)
# ------------------------------------------------------------------------------
if [[ -t 1 ]] && [[ -z "${NO_COLOR:-}" ]]; then
  readonly COLOR_RESET=$'\033[0m'
  readonly COLOR_BOLD=$'\033[1m'
  readonly COLOR_RED=$'\033[0;31m'
  readonly COLOR_GREEN=$'\033[0;32m'
  readonly COLOR_YELLOW=$'\033[0;33m'
  readonly COLOR_BLUE=$'\033[0;34m'
  readonly COLOR_CYAN=$'\033[0;36m'
else
  readonly COLOR_RESET=""
  readonly COLOR_BOLD=""
  readonly COLOR_RED=""
  readonly COLOR_GREEN=""
  readonly COLOR_YELLOW=""
  readonly COLOR_BLUE=""
  readonly COLOR_CYAN=""
fi

# ------------------------------------------------------------------------------
# Logging Helpers
# ------------------------------------------------------------------------------
log_info() {
  printf '%s[INFO]%s %s\n' "${COLOR_BLUE}" "${COLOR_RESET}" "$*"
}

log_ok() {
  printf '%s[ OK ]%s %s\n' "${COLOR_GREEN}" "${COLOR_RESET}" "$*"
}

log_warn() {
  printf '%s[WARN]%s %s\n' "${COLOR_YELLOW}" "${COLOR_RESET}" "$*"
}

log_err() {
  printf '%s[FAIL]%s %s\n' "${COLOR_RED}" "${COLOR_RESET}" "$*" >&2
}

log_step() {
  CURRENT_STEP="$1"
  printf '\n%s==> %s%s\n' "${COLOR_BOLD}${COLOR_CYAN}" "$CURRENT_STEP" "${COLOR_RESET}"
}

print_separator() {
  printf '%s==============================================================================%s\n' "${COLOR_CYAN}" "${COLOR_RESET}"
}

show_post_restart_diagnostics() {
  printf '\n' >&2
  log_err "Deployment failed AFTER restarting PM2 process '${PM2_APP_NAME}'."
  log_info "No other PM2 processes or system services were modified."
  log_info "Diagnostic commands you can run:"
  printf '  pm2 status %s\n' "${PM2_APP_NAME}" >&2
  printf '  pm2 describe %s\n' "${PM2_APP_NAME}" >&2
  printf '  pm2 logs %s --lines 50 --nostream\n' "${PM2_APP_NAME}" >&2
  printf '  curl -i --max-time 10 %s/\n' "${LOCAL_BASE_URL}" >&2
  printf '\n' >&2
  if command -v pm2 >/dev/null 2>&1; then
    log_info "Recent PM2 logs for '${PM2_APP_NAME}':"
    pm2 logs "${PM2_APP_NAME}" --lines 50 --nostream || true
  fi
}

fail_deployment() {
  local exit_code="$1"
  local message="$2"

  log_err "Step failed: ${CURRENT_STEP}"
  log_err "${message}"

  if [[ "${PM2_RESTARTED}" -eq 0 ]]; then
    log_info "PM2 process '${PM2_APP_NAME}' was NOT restarted."
  else
    show_post_restart_diagnostics
  fi

  exit "${exit_code}"
}

on_unexpected_error() {
  local exit_code="$?"
  local line_no="${1:-unknown}"

  log_err "Unexpected error during step '${CURRENT_STEP}' at line ${line_no} (exit code ${exit_code})."
  if [[ "${PM2_RESTARTED}" -eq 0 ]]; then
    log_info "PM2 process '${PM2_APP_NAME}' was NOT restarted."
  else
    show_post_restart_diagnostics
  fi

  exit "${exit_code}"
}

trap 'on_unexpected_error "$LINENO"' ERR

# ------------------------------------------------------------------------------
# Reusable HTTP Health Check Function
# ------------------------------------------------------------------------------
check_url_health() {
  local url="$1"
  local attempt
  local http_code=""

  for (( attempt = 1; attempt <= HEALTH_CHECK_RETRIES; attempt++ )); do
    http_code="$(
      curl -sS -o /dev/null -w '%{http_code}' \
        --connect-timeout "${CURL_CONNECT_TIMEOUT}" \
        --max-time "${CURL_MAX_TIME}" \
        "${url}" 2>/dev/null || printf '000'
    )"

    if [[ "${http_code}" == "200" ]]; then
      log_ok "${url} -> HTTP ${http_code} (attempt ${attempt}/${HEALTH_CHECK_RETRIES})"
      return 0
    fi

    if (( attempt < HEALTH_CHECK_RETRIES )); then
      log_warn "${url} -> HTTP ${http_code} (attempt ${attempt}/${HEALTH_CHECK_RETRIES}); retrying in ${HEALTH_CHECK_RETRY_DELAY}s..."
      sleep "${HEALTH_CHECK_RETRY_DELAY}"
    fi
  done

  log_err "${url} -> HTTP ${http_code} (failed after ${HEALTH_CHECK_RETRIES} attempts; expected HTTP 200)"
  return 1
}

# ------------------------------------------------------------------------------
# Step 1: Display Deployment Banner
# ------------------------------------------------------------------------------
print_separator
printf '%s  %s — Production Deployment%s\n' "${COLOR_BOLD}" "${APP_NAME}" "${COLOR_RESET}"
print_separator
printf '  Start time      : %s\n' "${DEPLOY_START_TIME}"
printf '  Directory       : %s\n' "${APP_DIR}"
printf '  Repository      : %s\n' "${REPO_URL}"
printf '  Target branch   : %s\n' "${DEPLOY_BRANCH}"
printf '  PM2 process     : %s\n' "${PM2_APP_NAME}"
printf '  Local binding   : %s\n' "${LOCAL_BASE_URL}"
printf '  Primary domain  : %s\n' "${PRIMARY_DOMAIN_URL}"
printf '  Secondary domain: %s\n' "${SECONDARY_DOMAIN_URL}"
print_separator

# ------------------------------------------------------------------------------
# Step 2: Verify Application Directory
# ------------------------------------------------------------------------------
log_step "Step 2/15: Verifying application directory"

if [[ ! -d "${APP_DIR}" ]]; then
  fail_deployment 2 "Expected application directory does not exist: ${APP_DIR}"
fi

ACTUAL_DIR="$(pwd -P)"
EXPECTED_DIR="$(cd "${APP_DIR}" && pwd -P)"

if [[ "${ACTUAL_DIR}" != "${EXPECTED_DIR}" ]]; then
  fail_deployment 2 "Script must be run from '${EXPECTED_DIR}', but current directory is '${ACTUAL_DIR}'."
fi

log_ok "Running inside expected directory: ${ACTUAL_DIR}"

# ------------------------------------------------------------------------------
# Step 3: Verify Required Tools
# ------------------------------------------------------------------------------
log_step "Step 3/15: Verifying required tools (git, node, npm, pm2, curl)"

for tool in git node npm pm2 curl; do
  if ! command -v "${tool}" >/dev/null 2>&1; then
    fail_deployment 3 "Required command '${tool}' is not installed or not in PATH."
  fi
done

NODE_VERSION="$(node -v)"
NPM_VERSION="$(npm -v)"
GIT_VERSION="$(git --version)"
PM2_VERSION="$(pm2 -v)"

log_ok "git  : ${GIT_VERSION}"
log_ok "node : ${NODE_VERSION}"
log_ok "npm  : v${NPM_VERSION}"
log_ok "pm2  : v${PM2_VERSION}"
log_ok "curl : $(curl --version | head -n 1)"

if [[ "${NODE_VERSION}" != "${EXPECTED_NODE_VERSION}" ]]; then
  log_warn "Detected Node.js ${NODE_VERSION}, expected ${EXPECTED_NODE_VERSION}. Continuing with installed version."
fi

# ------------------------------------------------------------------------------
# Step 4: Verify Current Git Branch
# ------------------------------------------------------------------------------
log_step "Step 4/15: Verifying Git branch"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  fail_deployment 4 "Current directory '${ACTUAL_DIR}' is not a valid Git repository."
fi

CURRENT_BRANCH="$(git rev-parse --abbrev-ref HEAD)"
if [[ "${CURRENT_BRANCH}" != "${DEPLOY_BRANCH}" ]]; then
  fail_deployment 4 "Current Git branch is '${CURRENT_BRANCH}', but production deployments require '${DEPLOY_BRANCH}'."
fi

ORIGIN_URL="$(git remote get-url origin 2>/dev/null || printf 'unknown')"
log_ok "Verified Git branch: ${CURRENT_BRANCH}"
log_info "Remote origin: ${ORIGIN_URL}"

# ------------------------------------------------------------------------------
# Step 5: Verify Clean Git Working Tree
# ------------------------------------------------------------------------------
log_step "Step 5/15: Verifying Git working tree is clean"

GIT_STATUS_OUTPUT="$(git status --porcelain)"
if [[ -n "${GIT_STATUS_OUTPUT}" ]]; then
  log_err "Uncommitted or untracked changes detected in the working tree:"
  printf '%s\n' "${GIT_STATUS_OUTPUT}" >&2
  fail_deployment 5 "Deployment stopped to protect local changes. Commit, stash, or remove them manually before retrying. No files were modified."
fi

PREV_COMMIT="$(git rev-parse --short HEAD)"
log_ok "Working tree is clean (current commit: ${PREV_COMMIT})"

# ------------------------------------------------------------------------------
# Step 6: Fetch Latest Changes from Remote
# ------------------------------------------------------------------------------
log_step "Step 6/15: Fetching latest changes from origin/${DEPLOY_BRANCH}"

if ! git fetch origin "${DEPLOY_BRANCH}"; then
  fail_deployment 6 "Failed to fetch latest changes from origin/${DEPLOY_BRANCH}."
fi

log_ok "Fetched origin/${DEPLOY_BRANCH}"

# ------------------------------------------------------------------------------
# Step 7: Pull Updates (Fast-Forward Only)
# ------------------------------------------------------------------------------
log_step "Step 7/15: Pulling updates (fast-forward only)"

if ! git pull --ff-only origin "${DEPLOY_BRANCH}"; then
  fail_deployment 7 "Fast-forward pull failed for origin/${DEPLOY_BRANCH}. Resolve branch divergence manually before deploying."
fi

LATEST_COMMIT="$(git rev-parse --short HEAD)"
if [[ "${PREV_COMMIT}" == "${LATEST_COMMIT}" ]]; then
  log_ok "Already up to date at commit ${LATEST_COMMIT}"
else
  log_ok "Updated from ${PREV_COMMIT} to ${LATEST_COMMIT}"
fi

# ------------------------------------------------------------------------------
# Step 8: Install Dependencies
# ------------------------------------------------------------------------------
log_step "Step 8/15: Installing dependencies (npm ci --no-audit --no-fund)"

if ! npm ci --no-audit --no-fund; then
  INSTALL_STATUS="FAILED"
  fail_deployment 8 "Dependency installation failed ('npm ci --no-audit --no-fund')."
fi

INSTALL_STATUS="OK"
log_ok "Dependencies installed successfully"

# ------------------------------------------------------------------------------
# Step 9: Run TypeScript Validation
# ------------------------------------------------------------------------------
log_step "Step 9/15: Running TypeScript validation (npm run typecheck)"

if ! npm run typecheck; then
  TYPECHECK_STATUS="FAILED"
  fail_deployment 9 "TypeScript validation failed ('npm run typecheck')."
fi

TYPECHECK_STATUS="OK"
log_ok "TypeScript validation passed"

# ------------------------------------------------------------------------------
# Step 10: Build Production Application
# ------------------------------------------------------------------------------
log_step "Step 10/15: Building production application (npm run build)"

if ! npm run build; then
  BUILD_STATUS="FAILED"
  fail_deployment 10 "Production build failed ('npm run build')."
fi

BUILD_STATUS="OK"
log_ok "Production build completed successfully"

# ------------------------------------------------------------------------------
# Step 11: Verify Existing PM2 Process and Restart
# ------------------------------------------------------------------------------
log_step "Step 11/15: Restarting PM2 process '${PM2_APP_NAME}'"

# Confirm the process already exists; never silently create a new process
if ! pm2 describe "${PM2_APP_NAME}" >/dev/null 2>&1; then
  PM2_STATUS="MISSING"
  fail_deployment 11 "PM2 process '${PM2_APP_NAME}' does not exist. This script will not create a new process automatically."
fi

if ! pm2 restart "${PM2_APP_NAME}" --update-env; then
  PM2_STATUS="FAILED"
  fail_deployment 11 "Failed to restart PM2 process '${PM2_APP_NAME}'."
fi

PM2_RESTARTED=1
PM2_STATUS="OK"
log_ok "Restarted PM2 process '${PM2_APP_NAME}'"

# ------------------------------------------------------------------------------
# Step 12: Wait for Application Initialization
# ------------------------------------------------------------------------------
log_step "Step 12/15: Waiting ${STARTUP_WAIT_SECONDS}s for Next.js to initialize"
sleep "${STARTUP_WAIT_SECONDS}"
log_ok "Wait complete"

# ------------------------------------------------------------------------------
# Step 13: Verify Local Application Endpoints
# ------------------------------------------------------------------------------
log_step "Step 13/15: Verifying local endpoints (${LOCAL_BASE_URL})"

LOCAL_HEALTH_FAILED=0
for url in "${LOCAL_HEALTH_URLS[@]}"; do
  if ! check_url_health "${url}"; then
    LOCAL_HEALTH_FAILED=1
  fi
done

if [[ "${LOCAL_HEALTH_FAILED}" -ne 0 ]]; then
  LOCAL_HEALTH_STATUS="FAILED"
  fail_deployment 12 "One or more local HTTP health checks failed on ${LOCAL_BASE_URL}."
fi

LOCAL_HEALTH_STATUS="OK"
log_ok "All local HTTP health checks returned HTTP 200"

# ------------------------------------------------------------------------------
# Step 14: Verify Production Domains
# ------------------------------------------------------------------------------
log_step "Step 14/15: Verifying production domains"

PUBLIC_HEALTH_FAILED=0
for url in "${PUBLIC_HEALTH_URLS[@]}"; do
  if ! check_url_health "${url}"; then
    PUBLIC_HEALTH_FAILED=1
  fi
done

if [[ "${PUBLIC_HEALTH_FAILED}" -ne 0 ]]; then
  PUBLIC_HEALTH_STATUS="FAILED"
  fail_deployment 13 "One or more production domain health checks failed."
fi

PUBLIC_HEALTH_STATUS="OK"
log_ok "All production domain health checks returned HTTP 200"

# ------------------------------------------------------------------------------
# Step 15: Final Deployment Summary and PM2 Status
# ------------------------------------------------------------------------------
log_step "Step 15/15: Final deployment status"

DEPLOY_END_TIME="$(date -u '+%Y-%m-%d %H:%M:%S UTC')"
DEPLOY_END_EPOCH="$(date '+%s')"
DEPLOY_DURATION="$(( DEPLOY_END_EPOCH - DEPLOY_START_EPOCH ))"

print_separator
printf '%s  DEPLOYMENT SUCCESSFUL — %s%s\n' "${COLOR_BOLD}${COLOR_GREEN}" "${APP_NAME}" "${COLOR_RESET}"
print_separator
printf '  Start time      : %s\n' "${DEPLOY_START_TIME}"
printf '  Completion time : %s (%ss elapsed)\n' "${DEPLOY_END_TIME}" "${DEPLOY_DURATION}"
printf '  Git branch      : %s\n' "${CURRENT_BRANCH}"
printf '  Previous commit : %s\n' "${PREV_COMMIT}"
printf '  Latest commit   : %s\n' "${LATEST_COMMIT}"
printf '  npm ci          : %s\n' "${INSTALL_STATUS}"
printf '  Typecheck       : %s\n' "${TYPECHECK_STATUS}"
printf '  Build           : %s\n' "${BUILD_STATUS}"
printf '  PM2 restart     : %s (%s)\n' "${PM2_STATUS}" "${PM2_APP_NAME}"
printf '  Local checks    : %s\n' "${LOCAL_HEALTH_STATUS}"
printf '  Domain checks   : %s\n' "${PUBLIC_HEALTH_STATUS}"
print_separator

log_info "Current PM2 status for '${PM2_APP_NAME}':"
pm2 status "${PM2_APP_NAME}"
