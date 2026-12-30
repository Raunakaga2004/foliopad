# FolioPad designs

The chosen designs for FolioPad, for website and mobile, in light and dark. All names, prices and amounts are sample data.

![Home on the website](screenshots/home/web.png)

## How to look at them

- **On GitHub:** open the images in [`screenshots/`](screenshots).
- **On your computer:** open `designs/index.html` in a browser for every screen, or `designs/preview.html` for the clickable preview. No server or build is needed. The Figtree font loads from Google Fonts, so offline you see a system font.

## What is here

| Folder or file | Contents |
| --- | --- |
| [`preview.html`](preview.html) | Clickable preview of the app after login, in one file |
| [`index.html`](index.html) | Gallery of every screen |
| [`screens/`](screens) | One HTML file per screen and state |
| [`screenshots/`](screenshots) | An image of each file in `screens/`, with the same name |
| [`colors/`](colors) | CSS variables for the Angular app, and the same colors with usage notes in `tokens.json` |
| [`logo/`](logo) | Logo, symbol and app icon as SVG |

File names start with `web` (1440 px wide) or `mobile` (390 px wide), and dark versions end in `-dark`.

## Screens

| Section | HTML | Screenshots |
| --- | --- | --- |
| Log in | [8 files](screens/login) | [Website](screenshots/login/web.png) · [Mobile](screenshots/login/mobile.png) · [All](screenshots/login) |
| Sign up | [6 files](screens/sign-up) | [Website](screenshots/sign-up/web.png) · [Mobile](screenshots/sign-up/mobile.png) · [All](screenshots/sign-up) |
| Forgot password | [6 files](screens/forgot-password) | [Website](screenshots/forgot-password/web.png) · [Mobile](screenshots/forgot-password/mobile.png) · [All](screenshots/forgot-password) |
| Reset password | [8 files](screens/reset-password) | [Website](screenshots/reset-password/web.png) · [Mobile](screenshots/reset-password/mobile.png) · [All](screenshots/reset-password) |
| Home | [4 files](screens/home) | [Website](screenshots/home/web.png) · [Mobile](screenshots/home/mobile.png) · [All](screenshots/home) |
| Portfolios | [4 files](screens/portfolios) | [Website](screenshots/portfolios/web.png) · [Mobile](screenshots/portfolios/mobile.png) · [All](screenshots/portfolios) |
| New portfolio | [7 files](screens/new-portfolio) | [Website](screenshots/new-portfolio/web.png) · [Mobile](screenshots/new-portfolio/mobile.png) · [All](screenshots/new-portfolio) |
| History of all portfolios | [6 files](screens/home-history) | [Website](screenshots/home-history/web.png) · [Mobile](screenshots/home-history/mobile.png) · [All](screenshots/home-history) |
| App settings | [26 files](screens/app-settings) | [Website](screenshots/app-settings/web-data-providers.png) · [Mobile](screenshots/app-settings/mobile-settings-menu.png) · [All](screenshots/app-settings) |
| One portfolio: Overview | [24 files](screens/portfolio-overview) | [Website](screenshots/portfolio-overview/web-chart-tab.png) · [Mobile](screenshots/portfolio-overview/mobile-chart-tab.png) · [All](screenshots/portfolio-overview) |
| One portfolio: Stocks | [20 files](screens/portfolio-stocks) | [Website](screenshots/portfolio-stocks/web-all-stocks-tab.png) · [Mobile](screenshots/portfolio-stocks/mobile-all-stocks-tab.png) · [All](screenshots/portfolio-stocks) |
| One portfolio: Crypto | [16 files](screens/portfolio-crypto) | [Website](screenshots/portfolio-crypto/web-all-crypto-tab.png) · [Mobile](screenshots/portfolio-crypto/mobile-all-crypto-tab.png) · [All](screenshots/portfolio-crypto) |
| One portfolio: History | [14 files](screens/portfolio-history) | [Website](screenshots/portfolio-history/web-all-tab.png) · [Mobile](screenshots/portfolio-history/mobile-all-tab.png) · [All](screenshots/portfolio-history) |
| One portfolio: Settings | [16 files](screens/portfolio-settings) | [Website](screenshots/portfolio-settings/web-on-a-schedule.png) · [Mobile](screenshots/portfolio-settings/mobile-on-a-schedule.png) · [All](screenshots/portfolio-settings) |
| One stock or coin: trading | [17 files](screens/trading) | [Website](screenshots/trading/web-with-order-book.png) · [Mobile](screenshots/trading/mobile-with-order-book.png) · [All](screenshots/trading) |

The account screens (log in, sign up, forgot and reset password) have working forms through `screens/shared/screen.js`. They are mockups and send nothing. The other screens are static, so use the preview to click around.

## Rules for building

- **Blue** is the brand and actions. Buy and Sell are both blue.
- **Green and red** mean profit and loss or a price change, always with a + or − sign. Red also marks errors. Deposits stay neutral.
- **Amber** marks old or simulated prices.
- The cover stays `#2348E8` in both themes.
- API keys stay on the server. The app shows only the last 4 characters of a saved key.
- Show CoinGecko attribution wherever its data appears.
