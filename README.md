# BlogZz

BlogZz is a modern, feature-rich blogging platform built with React and Appwrite. It allows users to create, read, update, and delete blog posts with a rich text editing experience. The application features a responsive design with a custom red and orange theme.

## Features

- **User Authentication**: Secure signup and login functionality using Appwrite Auth.
- **Rich Text Editor**: Integrated TinyMCE for creating formatted blog posts.
- **Post Management**: Create, edit, and delete posts with ease.
- **Image Uploads**: Support for featured images for blog posts.
- **Responsive Design**: Fully responsive UI built with Tailwind CSS.
- **State Management**: Redux Toolkit for efficient state management.
- **Modern UI**: Glassmorphism effects and smooth transitions.

## Technologies Used

- **Frontend**: React.js, React Router DOM
- **State Management**: Redux Toolkit, React Redux
- **Styling**: Tailwind CSS
- **Backend as a Service**: Appwrite (Auth, Database, Storage)
- **Forms**: React Hook Form
- **Editor**: TinyMCE React component
- **Build Tool**: Vite

## Installation and Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BlogZz
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory and add your Appwrite configuration keys:
   ```
   VITE_APPWRITE_URL=""
   VITE_APPWRITE_PROJECT_ID=""
   VITE_APPWRITE_DATABASE_ID=""
   VITE_APPWRITE_COLLECTION_ID=""
   VITE_APPWRITE_BUCKET_ID=""
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

## Project Structure

- `src/appwrite`: Appwrite configuration and service methods.
- `src/components`: Reusable UI components (Header, Footer, Input, Button, etc.).
- `src/pages`: Page components (Home, Login, Signup, AllPosts, etc.).
- `src/store`: Redux store and slices.
- `src/conf`: Environment variable configuration.

## Contributing

Contributions are welcome. Please open an issue or submit a pull request for any improvements.
