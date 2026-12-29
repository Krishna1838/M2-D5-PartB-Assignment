# React Fundamentals

This project contains eight exercises to understand the basic concepts of React.

## How to Run

```bash
npm install
npm run dev
```

Open the localhost URL displayed in the terminal.

## Exercises

| Task | Exercise | Concept |
|---|---|---|
| 1 | Profile Cards | JSX and Components |
| 2 | Product Cards | Props |
| 3 | Counter | useState |
| 4 | Live Text Preview | Event Handling and Controlled Inputs |
| 5 | Show/Hide Password | Conditional Rendering |
| 6 | Student List | Lists and Keys |
| 7 | Digital Clock | useEffect |
| 8 | Theme Switcher | useContext |

## Conceptual Understanding

### 1. What is React and why do we use it?
React is a JavaScript library used to build user interfaces. It updates the required parts of the UI without manually updating the DOM.

### 2. What is an SPA? How is it different from an MPA?
An SPA updates content without reloading the entire page, while an MPA usually loads a new HTML page during navigation.

### 3. Does using React automatically make an application an SPA?
No. React is a UI library, while SPA is an application architecture. React can also be used in multi-page applications.

### 4. What are root, createRoot() and root.render()?
The root is the HTML container, createRoot() creates a React root, and root.render() renders the component inside it.

### 5. What is JSX? Mention two differences from HTML.
JSX allows us to write HTML-like code inside JavaScript. It uses className instead of class and requires all tags to be closed.

### 6. What is the difference between props and state?
Props are read-only data received from a parent component, while state is data managed and updated within a component.

### 7. What happens when a state setter is called?
React schedules a re-render when state changes. The DOM is updated only where necessary.

### 8. What are mounting, updating and unmounting?
Mounting means adding a component, updating means rendering it again, and unmounting means removing it.

### 9. What are the render and commit phases?
The render phase calculates what the UI should look like, while the commit phase applies the required changes to the DOM.

### 10. Why do we use keys in lists?
Keys help React identify individual list items when they are added, removed or updated.

### 11. What is useEffect? What does its dependency array control?
useEffect is a Hook used for side effects like timers and API calls. The dependency array controls when the effect runs.

### 12. Why is cleanup required?
Cleanup stops timers and subscriptions when they are no longer needed and prevents unwanted background work.

### 13. What is prop drilling? How does useContext help?
Prop drilling means passing props through multiple component levels. useContext allows components to access shared data directly.

### 14. What are the Rules of Hooks? Explain useRef and useReducer.
Hooks must be called at the top level of React components or custom Hooks. useRef stores values without causing re-renders, while useReducer manages state using actions and a reducer function.

### 15. What is Vite?
Vite is a frontend development tool used to create, run and build applications with a fast development server.

### 16. What is a controlled input?
A controlled input is an input whose value is managed by React state. It helps track and control user input.

## Technologies Used

- React
- JavaScript
- JSX
- CSS
- Vite