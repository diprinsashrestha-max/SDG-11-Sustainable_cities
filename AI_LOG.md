# AI_LOG

AI tool used: Claude (Anthropic), in the Claude chat app.

## The 5 most important prompts and what I did with each answer

1. **I pasted the assignment brief and asked Claude to analyse it, list the resources I need, and make a table of what I do and what the AI codes.**
   I used the table as my checklist. I kept the real-data collection, Git, GitHub Pages, Lighthouse, NETWORK.md and this log for myself.

2. **"Make an algorithm."**
   Claude gave step-by-step pseudocode: one `state` object, then filter, sort and render on every change, with the summary using the same filtered list. I used it to understand how search, filter, sort and summary work together, because the viva asks for this.

3. **"Let's choose a topic first: SDG 11 Sustainable Cities."**
   Claude suggested five topics (bus fares, public toilets, parks, waste pickup, streetlights). I chose waste collection in my area, because I was able to survey 15 people about it.

4. **I uploaded a screenshot of my spreadsheet (15 survey answers) and asked Claude to build the website from it.**
   Claude created `index.html`, `style.css`, `script.js`, `data.json` and `sources.md`. It turned my text answers into numbers (for example "once a week" = 1 pickup per week, "Very clean" = 5). It also flagged four problems in my data: a `#VALUE!` tole, a "Z" answer, a blank tole, and two columns that looked swapped. I checked these against my own notes and fixed them in `data.json`: FIX_TODO

5. **I pasted my terminal errors ("not a git repository", "couldn't find remote ref main") and asked what to do.**
   Claude explained that `lala` was not a repository and that my GitHub repo was empty. I deleted the extra `.git` folder, worked inside the cloned `SDG-11-Sustainable_cities` folder, and pushed with `git push -u origin HEAD`.

## A place where the AI was wrong or unhelpful, and how I found out

My first fix told me to run `git init` in my `lala` folder and then `git pull origin main`. That failed with `fatal: couldn't find remote ref main`, because my new GitHub repo was empty and had no `main` branch yet. I found out when I ran the command and saw the error. I also found that I already had a cloned repo folder inside `lala`, so the extra `git init` was not needed. I removed it and used the clone instead.

## A feature I wrote or rewrote myself
I changed the colors.
