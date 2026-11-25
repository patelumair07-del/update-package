# Calderform — Public Beta 0.6

The Calderform pre-launch site. It introduces JobDesk and includes a free job price calculator that works out a selling price from hours, hourly rate, other costs, target margin and a contingency allowance. It can also check a proposed quote against that price.

## Technology
- A single static `public/index.html` file with inline CSS and vanilla JavaScript. No framework and no build step.
- The calculator runs entirely in the browser. Amounts are handled as integer pence (BigInt) and rounded up to the nearest penny.
- Hosted on Netlify. `netlify.toml` publishes the `public/` directory.

## Run locally
Open `public/index.html` in a browser, or run `netlify dev`.

## Updating
To release a new package, replace `public/index.html` with the new version.
