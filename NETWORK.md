# NETWORK.md: Unit 1 analysis of my live site

Live URL: https://diprinsashrestha-max.github.io/SDG-11-Sustainable_cities/
How I checked: Chrome DevTools (F12) > Network tab, with "Disable cache" off, on my live site.

## 1. The two requests
| Request | Method | Status code |
|---------|--------|-------------|
| The page (`SDG-11-Sustainable_cities/`) | GET | CHECK_TODO (usually 200) |
| `data.json` | GET | CHECK_TODO (usually 200) |

Screenshot: `screenshots/requests.png` (add the picture here)

## 2. Three response headers
Copy three real headers from your screenshot, then keep the matching explanation.
- **content-type** (my value: CHECK_TODO): tells the browser what kind of file it received, so it knows to show HTML as a page and read JSON as data.
- **cache-control** (my value: CHECK_TODO): tells the browser how long it may reuse the file without asking the server again.
- **server** (my value: CHECK_TODO): names the software that sent the response.
(Other options: `etag`, `last-modified`, `content-length`, `date`.)

Screenshot: `screenshots/headers.png`

## 3. What happens on a second load
I reloaded the page and looked at the status column. My result: CHECK_TODO (for example 304 Not Modified, or "(from disk cache)").
A 304 means the browser asked "has this file changed?" and the server said no, so the browser reused its saved copy instead of downloading it again. This saves time and data.

Screenshot: `screenshots/second-load.png`

## 4. Anatomy of my page URL
`https://diprinsashrestha-max.github.io/SDG-11-Sustainable_cities/`
- **Scheme:** `https`, the protocol used. The S means the connection is encrypted.
- **Host:** `diprinsashrestha-max.github.io`, the server's name (my GitHub username plus GitHub's Pages domain).
- **Path:** `/SDG-11-Sustainable_cities/`, the folder on that server. The server sends `index.html` from it by default.

## 5. DNS result
Command: `nslookup diprinsashrestha-max.github.io`
Result: paste the output here, or add a screenshot `screenshots/nslookup.png`.
DNS turns the host name into an IP address, which is how my browser finds GitHub's server. My IP address result: CHECK_TODO

## 6. Static or dynamic?
My site is **static**. GitHub Pages sends the same HTML, CSS, JavaScript and `data.json` files to every visitor, and no server code runs. The page only looks dynamic because JavaScript in the browser builds the cards from `data.json`. The favourites and added places are saved in the visitor's own browser (localStorage), not on a server.

## 7. From typing the URL to seeing the page
1. The browser reads the URL: scheme, host and path.
2. It asks DNS for the IP address of the host.
3. It opens a secure HTTPS connection to that server.
4. It sends a GET request for the path.
5. GitHub Pages replies with `index.html` and status 200.
6. The browser reads the HTML and requests `style.css` and `script.js`.
7. `script.js` runs, requests `data.json` with `fetch()`, and builds the cards.
