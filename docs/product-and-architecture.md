# StockWise Objective and Design Plan

## Objective - StockWise Web App

The purpose of StockWise, the personal investing research platform web app, is to provide the resources to analyze a stock in several ways and learn about investing all on the same platform. It should be simple for a user with no knowledge of investing to get started and learn, while also allowing a more in depth analysis approach for more advanced users (Surface-Level analysis layer → Advanced Analysis layer underneath). It will have several different pages/features on the web app including the following:

## UI Design

### General Concepts

These should remain consistent throughout the design of the entire StockWise platform:

#### Clarity → Progressive Complexity

This is a platform for beginner/intermediate users first. It will provide a clean concise display of information that is intended to educate, not overwhelm

The platform will provide paths for experienced users to delve deeper into financials, metrics, data, etc.

#### Transparency

Show where information is coming from (not all on the screen at once, but provide avenues to research further what is being provided)

### Home Page

User starts on the home page. The home page will have a couple different sections on the page itself.

StockWise title

Menu Bar to the right of the title: from here the user can select a couple different options: Analyze, Market Buzz, Learn, Stock Discovery, Journal, and Profile.

There will be a ‘Welcome to StockWise’ Section with a search box and a button that says Get Started that takes you directly to the stock analysis tool whether there is a stock input in the search bar or not. Later on, I would like to have it suggest the current most popular stocks being searched in the home search bar.

There will be a section titled “Trending Tickers” on the home page that lists popular stocks with their current price and the current fair value range of the stock according to StockWise’s analysis.

There will be a section titled “Market Movers” that will show the stocks with the biggest moves of the day. This will have two subsections, one for Increasing and decreasing.

There will be a section titled “Todays Narratives” that lists recent market moving news stories related to stocks and the economy as a whole. This will include a title, a timestamp, and a short summary of the story.

### Analyze a Stock

The analysis page will include several considerations of analysis:

Several valuation models (mathematically driven, not AI based)

DCF & FCF

dividend discount

PEG, PE, EV/EBITDA

StockWise’s fair value range

Bull/bear case analysis based on valuations, news, current economic climate, and industry

Risks and scenarios that would invalidate the analysis

Recent events for the specified company via web scraper - last 7 days, 30 days, last earnings report, this will link directly to the Market Buzz page.

The valuation models will need to be concise and not overwhelming to new users, while also encouraging the user to research more in depth into the stock. And for each valuation model section, it will have an expandable section explaining what it is with adjustable inputs to change how it may be evaluated for advanced investors.

### Market Buzz

This will show recent important events for popular stocks, market moving events, and news on the economy in general. It will allow the user to also search recent events by the individual stock or specific topic. The top of the page will include an AI summary of economy wide events or a summary of the user provided search. I think it could be unique to also allow the user to give a timeframe that they would like the events to be from.

### Learn

This will be a page dedicated to educational tools and resources as well as interesting financial topics that would be useful for people just starting out in investing. This will need to be fully fledged out later on.

### Stock Discovery

The web app will have a page dedicated to less complex stock discovery. Search for companies in a specific industry/sector. Search for specific financials. Search for a specific valuation outcome maybe?

This page will include a second section for Intelligent Stock Discovery. The platform will provide a method of searching for stocks that fit the users risk appetite, their current portfolio balance(risk appetite, industry, preferred margin of safety, diversification, investing goals and age based on user profile, etc.). The stock discovery will give a list of stocks that fit the user's portfolio and then an explanation of why they fit.

### Investment Journal

The platform will provide a journal of past analysis. Will provide prediction vs reality; how a past analysis compares to how a stock is doing. Was the analysis thesis incorrect? Did an event happen that caused the analysis to be invalid? If the user is not logged in or signed up, they will be prompted to do so here.

### Profile

This will have a settings option that will allow a switch to dark mode(more ideas on this and other potential settings can be fully fleshed out later on) among other settings that will be added later in development.

A Users profile will also provide a portfolio where they can input what investments they have, at what price and how many shares which will feed into the intelligent stock discovery.

The user can set specific investing goals for their account based on Age, goals, desired total amount in holdings, etc. If the user is not logged in or signed up, they will be prompted to do so here.

## Color Scheme & Concepts

I want the colors to be a welcoming and encouraging color scheme, and a unique palette that stands out from other investing platforms. It will use a palette of deep forest green, muted sage, and warm ivory. I will add in an option for a dark mode later on.

The design should be very clean and easy to read and follow.

## Where will AI be used?

Summarize news from web scraper - What events are positive, what are negative? Have any companies had similar events in history and how did they react?

Investment Thesis and Bear and Bull cases - What do the numbers and news together say about the company? based on news events, the sector/industry and how the numbers have changed in recent history, and how the company compares to the sector.

Analyze/summarize the valuation model results - Give a consolidated fair value range based on the fair value range of the different analysis models, recent news, bear and bull cases and the investment thesis.

Financial models will NOT be influenced by AI, they are mathematical calculations, they should always produce the same result given the same numbers. AI will come into play as a set of multiple analysis models. One AI model with decipher bull and bear cases and an investment thesis for the company based on summaries of the news and the direction of the financials of the company. Another AI model will be a consolidation model that will take all the relevant calculated fair value ranges as well as the output from the thesis model and determine a fair value range, this is the consolidated single fair value range that will be StockWise's suggested fair price.

## Application architecture

The product is organized around a frontend that presents the research experience and a backend that provides validated data and business logic. Financial model calculations are deterministic and separate from AI-generated summaries or synthesis. The intended AI roles are the ones described above: summarize news, develop a thesis with bull/bear cases, and consolidate calculated valuation ranges with thesis output.

The current codebase follows this request path for the implemented stock data feature:

```text
React + TypeScript frontend
  -> frontend HTTP service
  -> FastAPI route
  -> backend stock service
  -> Yahoo Finance provider adapter
```

For current implementation details, see [frontend architecture](../frontend/docs/architecture.md), [backend architecture](../backend/docs/architecture.md), and the [backend API](../backend/docs/api.md). This document is the product and design guideline; those documents describe code and workflows currently in place.
