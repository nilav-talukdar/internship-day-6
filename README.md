# Contact Form

A simple web-based contact form built with HTML, CSS, and JavaScript. This project demonstrates a responsive contact form UI with client-side validation.

## Features

- Responsive design
- Form fields: Name, Email, Message
- Client-side validation for required fields and email format
- Success and error messages

## Project Structure

```
form/
├── index.html         # Main HTML file with the form
├── src/
│   ├── main.js        # JavaScript for form logic and validation
│   └── style.css      # Styles for the form
├── public/
│   └── vite.svg       # Favicon
├── package.json       # Project metadata (if using a bundler like Vite)
└── bun.lockb          # Lock file (if using Bun)
```

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/nilav-talukdar/internship-day-6.git
   cd form
   ```
2. **Install dependencies** (if using Vite or Bun)
   ```bash
   npm install
   # or
   bun install
   ```
3. **Run the project locally**
   ```bash
   npm run dev
   # or
   bun run dev
   ```
4. **Open in browser**
   Visit `http://localhost:3000` (or the port shown in your terminal).

## Usage

- Fill in your name, email, and message.
- Click **Submit**.
- Errors will be shown for invalid or empty fields.
- On success, a confirmation message will appear.

## Customization

- Update styles in `src/style.css`.
- Modify form logic in `src/main.js`.

## License

This project is open source and available under the [MIT License](LICENSE).
