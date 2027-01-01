# Meal Planner

A shared meal planner, shopping list and food inventory for one household. Plain HTML and JavaScript served by GitHub Pages, with data in Supabase.

No household data is in this repository. The publishable key in `app.js` is meant to be public; every table also needs the private household code, which is part of the app's private link and is never stored here.

- `food.js` reads ingredient lines, converts units, totals the week and picks stores
- `app.js` is the interface
- `smart.js` works out diets, tools, shelf life and defrosting; `routes.js` plans the drive
- `print.html` is the printable weekly plan; `mac/` holds the optional helper that prints it on a schedule

## Demo

`demo/` is generated from the main app with sample data. After any change to the app, run `python3 tools/build_demo.py` and commit both. Do not edit files in `demo/` by hand.
