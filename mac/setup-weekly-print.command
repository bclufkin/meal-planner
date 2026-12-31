#!/bin/bash
# Sets up the weekly meal plan printout on the Mac that's connected to your printer.
# Run it once. The day and time are set in Meal Planner under Info.
set -e
DIR="$HOME/Library/Application Support/MealPlannerPrint"; AGENT="$HOME/Library/LaunchAgents/com.mealplanner.print.plist"
if [ "$1" = "remove" ]; then launchctl bootout "gui/$(id -u)" "$AGENT" 2>/dev/null || true; rm -f "$AGENT"; rm -rf "$DIR"; echo "Removed."; exit 0; fi
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$CH" ] || { echo "Google Chrome needs to be installed first."; exit 1; }
echo "Paste your private Meal Planner link, then press Return:"; read -r LINK
KEY=$(printf '%s' "$LINK" | sed -n 's/.*k=\([A-Za-z0-9_-]*\).*/\1/p'); [ -n "$KEY" ] || { echo "That link has no household code in it. Copy it from Meal Planner, Instructions, Copy our private link."; exit 1; }
echo; echo "Printers on this Mac:"; lpstat -e || true
echo "Type the printer's name from that list, or press Return to use the default:"; read -r PRN
mkdir -p "$DIR" "$HOME/Library/LaunchAgents"; umask 077
printf '%s' "$KEY" > "$DIR/key"; printf '%s' "$PRN" > "$DIR/printer"
cat > "$DIR/run.sh" <<'RUN'
#!/bin/bash
# Checks every 10 minutes whether it's time to print this week's plan.
DIR="$(cd "$(dirname "$0")" && pwd)"; KEY=$(cat "$DIR/key"); PRN=$(cat "$DIR/printer" 2>/dev/null)
API="https://odukdqyxjtccofbslypj.supabase.co/rest/v1/settings"; PK="sb_publishable_v6jzqMsOU4JArByNtqatug_VhTcI8Tk"; SITE="${MP_SITE:-https://bclufkin.github.io/meal-planner}"
CH="${MP_CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
S=$(curl -fsS --max-time 30 "$API?k=eq.print&select=v" -H "apikey: $PK" -H "x-household-key: $KEY") || exit 0
val(){ printf '%s' "$S" | sed -n "s/.*\"$1\": *\"\{0,1\}\([^,\"}]*\).*/\1/p"; }
[ "$(val on)" = "true" ] || [ "$1" = "now" ] || exit 0
TODAY=$(date +%F); NOW=$(date +%H:%M)
if [ "$1" != "now" ]; then
  [ "$(date +%w)" = "$(val day)" ] || exit 0
  [[ "$NOW" < "$(val time)" ]] && exit 0
  [ "$(cat "$DIR/last" 2>/dev/null)" = "$TODAY" ] && exit 0
fi
OUT="$DIR/meal-plan.pdf"; rm -f "$OUT"
"$CH" --headless=new --disable-gpu --user-data-dir="$DIR/chrome" --no-pdf-header-footer --virtual-time-budget=30000 --print-to-pdf="$OUT" "$SITE/print.html?auto=1#k=$KEY" >/dev/null 2>&1
[ "$(wc -c < "$OUT" 2>/dev/null || echo 0)" -gt 30000 ] || { echo "$(date): the plan didn't load, trying again later" >> "$DIR/log"; exit 0; }
if [ -n "$PRN" ]; then lp -d "$PRN" -o sides=two-sided-long-edge "$OUT"; else lp -o sides=two-sided-long-edge "$OUT"; fi >> "$DIR/log" 2>&1 || exit 0
echo "$TODAY" > "$DIR/last"
NEW=$(printf '{"k":"print","v":{"on":%s,"day":%s,"time":"%s","last":"%s"}}' "$(val on)" "$(val day)" "$(val time)" "$(date '+%b %-d at %-I:%M %p')")
curl -fsS --max-time 30 -X POST "$API?on_conflict=k" -H "apikey: $PK" -H "x-household-key: $KEY" -H "Content-Type: application/json" -H "Prefer: resolution=merge-duplicates" -d "$NEW" >/dev/null 2>&1
RUN
chmod 700 "$DIR/run.sh"
cat > "$AGENT" <<PL
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict><key>Label</key><string>com.mealplanner.print</string><key>ProgramArguments</key><array><string>/bin/bash</string><string>$DIR/run.sh</string></array><key>StartInterval</key><integer>600</integer><key>RunAtLoad</key><true/></dict></plist>
PL
launchctl bootout "gui/$(id -u)" "$AGENT" 2>/dev/null || true; launchctl bootstrap "gui/$(id -u)" "$AGENT"
echo; echo "All set. Turn on 'Print every week' in Meal Planner under Info."
echo "Print a copy now to test it? (y/n)"; read -r A; [ "$A" = "y" ] && bash "$DIR/run.sh" now && echo "Sent to the printer."
exit 0
