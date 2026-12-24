# Currency Converter

A simple and responsive Currency Converter built using **HTML, CSS and Vanilla JavaScript**. It fetches exchange-rate data from an external API and converts an entered amount between selected currencies.

## Live Demo

[Open Currency Converter](https://currency-converter-kskb.onrender.com/)

## Features

- Convert an amount between supported currencies.
- Select the source and target currencies from dropdowns.
- Display country flags alongside the currency selections.
- Swap the source and target currencies using the swap icon.
- Fetch exchange rates from the [Fawaz Ahmed Currency API](https://github.com/fawazahmed0/exchange-api).
- Display the date of the exchange-rate data returned by the API.
- Show the converted amount rounded to two decimal places.
- Display a message if the exchange-rate request fails.

> **Note:** The API data is updated daily. These are not live, second-by-second market rates.

## Built With

- **HTML5** – page structure
- **CSS3** – layout and styling
- **JavaScript (Vanilla JS)** – DOM manipulation, event handling, Fetch API, JSON parsing, and asynchronous requests
- **Fawaz Ahmed Currency API** – exchange-rate data
- **FlagsAPI** – country flag images
- **Font Awesome** – swap icon

## Project Structure

```text
CurrencyConverter/
├── index.html
├── style.css
├── app.js
└── codes.js
```

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/shubhamshivane21-create/JavaScript---Projects.git
   ```

2. Open the `CurrencyConverter` folder in Visual Studio Code:

   ```bash
   cd JavaScript---Projects/CurrencyConverter
   ```

3. Open `index.html` using the **Live Server** extension in VS Code.

4. Enter an amount, choose the currencies, and click **Get Exchange Rate**.

No API key is required. An internet connection is needed to retrieve exchange rates and flag images.

## API Reference

This project uses the Fawaz Ahmed Currency API. The application requests the latest available rates using the selected source currency as the base currency.

- Repository: https://github.com/fawazahmed0/exchange-api
- API endpoint pattern:

  ```text
  https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{currencyCode}.json
  ```

Replace `{currencyCode}` with the selected source currency in lowercase (for example, `usd` or `inr`).

## Learning Outcomes

While building this project, I practised:

- Selecting and updating HTML elements with the DOM
- Handling button clicks and dropdown change events
- Working with JavaScript objects and currency-code mappings
- Using `fetch()` to make an API request
- Handling asynchronous code with `async` / `await`
- Reading JSON data and using it in a calculation
- Handling request errors with `try...catch`

## Repository

[JavaScript Projects – GitHub](https://github.com/shubhamshivane21-create/JavaScript---Projects/tree/main/CurrencyConverter)

---

Built as a practice project while learning JavaScript and working with APIs.
