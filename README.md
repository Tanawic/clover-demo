# Clover: Pooled Covered Calls on Tokenized Stocks

Web3 course project, 2026. Prototype web app with simulated data.

Live demo: https://tanawic.github.io/clover-demo/

One standard US equity option contract covers 100 shares, so small holders often cannot write covered calls. Clover explores how holders of tokenized stocks could pool their shares, write the call together and split the premium.

**Status:** prototype. Prices, rates and balances are sample values. The app never connects to a real wallet and accepts no funds.

Run locally: `npm install && npm run dev`, then open `http://localhost:3000/clover-demo/`.

Built with Next.js, TypeScript and Tailwind CSS.
