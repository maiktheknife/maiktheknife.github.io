#!/usr/bin/env bash
# PreToolUse-Hook (Bash): verhindert, dass Claude auf main/master pusht.
input=$(cat)
cmd=$(jq -r '.tool_input.command // ""' <<<"$input")
cwd=$(jq -r '.cwd // "."' <<<"$input")

# Nur git-push-Aufrufe prüfen (auch "git -C x push", in Ketten mit && ; |)
grep -Eq '(^|[;&|[:space:]])git([[:space:]]+-[^[:space:]]+([[:space:]]+[^-[:space:]][^[:space:]]*)?)*[[:space:]]+push([[:space:]]|$)' <<<"$cmd" || exit 0

deny() {
  jq -n --arg r "$1" '{hookSpecificOutput:{hookEventName:"PreToolUse",permissionDecision:"deny",permissionDecisionReason:$r}}'
  exit 0
}

# 1) main/master explizit als Ziel genannt (main, origin main, HEAD:main, refs/heads/main, +main …)
push_part=$(sed -E 's/.*git([[:space:]]+[^[:space:]]+)*[[:space:]]+push//' <<<"$cmd")
if grep -Eq '(^|[[:space:]:/+])(main|master)([[:space:]]|$|[;&|])' <<<"$push_part"; then
  deny "Push auf main/master ist für Claude gesperrt. Bitte auf einem feature/<name>-Branch arbeiten; der User pusht selbst."
fi

# 2) Aktueller Branch ist main/master (z.B. bloßes "git push")
branch=$(git -C "$cwd" rev-parse --abbrev-ref HEAD 2>/dev/null)
if [[ "$branch" == "main" || "$branch" == "master" ]]; then
  deny "Aktueller Branch ist '$branch' – Push von hier ist für Claude gesperrt. Erst einen feature/<name>-Branch anlegen."
fi
exit 0
