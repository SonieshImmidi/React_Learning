# React Introduction

## About React

React is a popular open-source JavaScript library for building interactive and dynamic user interfaces, especially for web applications.

React uses reusable components to organize an interface into independent parts. It also uses a virtual DOM to update only the parts of a page that have changed, helping applications respond quickly to user actions.

React was developed by Meta (formerly Facebook) and is maintained by Meta and a large open-source community.

## Advantages of React

- **Component-based architecture:** Applications are divided into small, reusable components.
- **Reusable code:** Components can be used in multiple places, reducing duplicate code.
- **Virtual DOM:** React efficiently updates the user interface when data changes.
- **Declarative development:** Developers describe the desired UI, and React manages rendering.
- **Strong ecosystem:** React has many libraries, tools, tutorials, and community resources.
- **Easy maintenance:** Smaller components make applications easier to understand and maintain.
- **One-way data flow:** Data moves through components in a predictable direction.
- **Cross-platform potential:** React skills can also be used with React Native to build mobile applications.
- **Fast development:** JSX and reusable components help developers create interfaces quickly.
- **Large talent and community support:** React is widely used and has strong job and learning opportunities.

## Project Overview

This project is a React learning application built with Vite. It displays a list of student details using reusable React components.

The application demonstrates:

- React components
- JSX
- Props and prop destructuring
- JavaScript array mapping
- Reusable UI cards
- CSS styling
- Vite development tooling

## Technologies Used

- HTML5
- CSS3
- JavaScript ES6+
- React
- JSX
- Vite
- ESLint

## Project Structure

```text
React Remedial/
├── react/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── Card/
│   │   │       ├── index.css
│   │   │       └── index.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
└── Readme.md
```

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+
- npm

## Installation and Setup

Clone the repository and enter the React project folder:

```bash
git clone YOUR_REPOSITORY_URL
cd "React Remedial/react"
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local address shown in the terminal, usually:

```text
http://localhost:5173/
```

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

## React Concepts Covered

- Introduction to React
- Components
- JSX
- Props
- State
- Event handling
- Conditional rendering
- Lists and keys
- Array methods such as `map`, `filter`, and `reduce`
- React Hooks
- Component reusability
- React Router

## Project Objective

The objective of this project is to learn React fundamentals and understand how to build reusable components, pass data with props, and display dynamic content in an interactive user interface.
