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

## License

No license is currently specified for this project.
