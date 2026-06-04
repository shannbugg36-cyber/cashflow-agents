#!/bin/bash
# GitHub token setup - read from env if available
if [ -z "$GH_TOKEN" ]; then
  echo "Need a GitHub token. Please go to:"
  echo ""
  echo "  https://github.com/settings/tokens"
  echo ""
  echo "Click 'Generate new token (classic)' → check 'repo' → Generate"
  echo "Copy the token (ghp_...) and come back."
  exit 1
fi

cd /home/team/shared
rm -rf .git
git init -b main
git remote add origin https://oauth2:${GH_TOKEN}@github.com/shannbugg36-cyber/cashflow-agents.git
cat > .gitignore << 'EOF'
venv/
__pycache__/
*.pyc
*.pyo
.env
node_modules/
dist/
.vscode/
.idea/
*.swp
*.swo
EOF
git add -A
git commit -m "Initial commit: CashFlow Agents full product"
git push -u origin main --force
echo "=== PUSHED SUCCESSFULLY ==="