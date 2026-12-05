#!/usr/bin/env bash
set -euo pipefail

TARGET=""
PROJECT_PATH=""
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SOURCE_SKILLS="${SCRIPT_DIR}/skills"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)
      TARGET="$2"
      shift 2
      ;;
    --project-path)
      PROJECT_PATH="$2"
      shift 2
      ;;
    *)
      echo "Unknown argument: $1"
      echo "Usage: ./install.sh --target <antigravity|claude|cursor|codex|project> [--project-path /path/to/repo]"
      exit 1
      ;;
  esac
done

case "$TARGET" in
  antigravity) DEST_DIR="${HOME}/.gemini/config/skills" ;;
  claude)      DEST_DIR="${HOME}/.claude/skills" ;;
  cursor)      DEST_DIR="${HOME}/.cursor/skills" ;;
  codex)       DEST_DIR="${HOME}/.codex/skills" ;;
  project)
    if [[ -z "$PROJECT_PATH" ]]; then
      echo "Error: --project-path is required when --target project"
      exit 1
    fi
    DEST_DIR="${PROJECT_PATH}/.agent/skills"
    ;;
  *)
    echo "Usage: ./install.sh --target <antigravity|claude|cursor|codex|project> [--project-path /path/to/repo]"
    exit 1
    ;;
esac

mkdir -p "$DEST_DIR"

count=0
for skill_dir in "${SOURCE_SKILLS}"/*/; do
  skill_name="$(basename "$skill_dir")"
  rm -rf "${DEST_DIR:?}/${skill_name}"
  cp -R "$skill_dir" "${DEST_DIR}/${skill_name}"
  echo "Installed: ${skill_name}"
  count=$((count + 1))
done

echo ""
echo "Done! Installed ${count} skills to: ${DEST_DIR}"
