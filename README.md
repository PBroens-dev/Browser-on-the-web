# Browser on the Web

A lightweight Vercel-hosted web browser interface powered by [Hyperbeam](https://hyperbeam.com/). The app requests a virtual browser session from a serverless API and embeds it in the page.

## Features

- Starts a Hyperbeam browser session from a serverless function
- Embeds the virtual browser in a responsive container
- Handles missing configuration and invalid API responses
- Uses the `@hyperbeam/web` browser SDK from jsDelivr

## Project structure

```text
.
├── api/
│   └── start-session.js   # Creates a Hyperbeam session
├── public/
│   └── index.html         # Browser interface
└── README.md
```

## Setup

### 1. Create a Hyperbeam API key

Create an API key in your Hyperbeam account.

### 2. Configure Vercel

Add the following environment variable to the Vercel project:

```text
HYPERBEAM_API_KEY=your_api_key
```

It must be available to serverless functions. Redeploy after changing it.

### 3. Deploy

Deploy the repository to Vercel. Vercel will serve:

- The static interface from `public/index.html`
- The session API from `api/start-session.js`

## Local development

Install the Vercel CLI, then run:

```bash
npm install -g vercel
vercel dev
```

Set `HYPERBEAM_API_KEY` in the local Vercel environment or in `.env.local`.

## How it works

When the page loads, `public/index.html` sends a `POST` request to `/api/start-session`.

The serverless function:

1. Reads `HYPERBEAM_API_KEY` from the environment.
2. Sends a session request to `https://engine.hyperbeam.com/v0/vm`.
3. Validates the JSON response.
4. Returns the `embed_url` to the browser.
5. Initializes the Hyperbeam SDK with the returned URL.

## API route

### `POST /api/start-session`

Creates a Hyperbeam virtual browser session.

Successful response:

```json
{
  "embed_url": "https://...",
  "session_id": "..."
}
```

The route returns an error if the API key is missing, Hyperbeam rejects the request, or Hyperbeam returns an invalid response.

## Troubleshooting

- **Missing API key:** Confirm `HYPERBEAM_API_KEY` is set in Vercel and redeploy.
- **404 response:** Ensure the session endpoint is `https://engine.hyperbeam.com/v0/vm`.
- **Invalid JSON:** Inspect the Vercel function logs for the upstream status and response body.
- **No embed URL:** Verify that the Hyperbeam account and API key permit session creation.

## License

No license is currently specified for this project.
