# Password Generator

A simple web app to generate strong, random passwords using a variety of character sets, including:

- Uppercase English letters (A-Z)
- Lowercase English letters (a-z)
- Numbers (0-9)
- Special characters (!@#$%^&*()-_=+[]{}|;:,.<>?/)
- Arabic letters
- Japanese Hiragana and Katakana

## Features

- Generate a random password with a single click
- Supports multiple languages and character sets
- Copy generated password to clipboard
- Responsive and clean UI

## Usage

1. Click the **Generate** button to create a new password.
2. Click **Copy** to copy the password to your clipboard.
3. Click **Regenerate** to create a new password.

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [react-hot-toast](https://react-hot-toast.com/) for notifications
- Tailwind CSS for styling

## Getting Started

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd password-generator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

- `src/App.tsx` – Main application logic and UI
- `src/ui/Input.tsx` – Input component for displaying the password
- `dist/index.html` – Main HTML file

##