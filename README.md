[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/10ULwQo3)
# Faculty of Information and Communication Technology <br/> ITCS257 Frontend Application Development <br/> Basic React
## Objectives

In this lab, students will be introduced to the fundamental concepts of React, a popular JavaScript library for building user interfaces. The primary objectives are:

- To understand the basics of React components, JSX syntax, and component hierarchy
- To implement and use React props for passing data between components
- To manage component state using React hooks, particularly useState
- To gain practical experience in building interactive UI components with proper state management
- To practice implementing form validation and user feedback in React applications
- To apply modern frontend development tools, including Vite and TypeScript

## Exercise Tasks

This exercise set is designed to assess your understanding of basic React concepts. Complete the following tasks to demonstrate your knowledge of React components, JSX, props, and state management.

### Exercise 1: Setting Up a React Project with Vite

In this exercise, you'll create a new React project using Vite, TypeScript, and Tailwind CSS.

- Create a new project using the following command:

```bash
npm create vite@latest react-basics -- --template react-swc-ts
```

- Navigate to the project directory and install dependencies:

```bash
cd react-basics
npm install
```

- Start the development server:

```bash
npm run dev
```

- Next, you need to setup Tailwind for your project. You start by installing Tailwind CSS using the following command:

```bash
npm install tailwindcss @tailwindcss/vite
```

- Then you will config the Vite plugin in the file `vite.config.ts`  as follow:

```tsx
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

- Next, you need to remove all pre-defined css in `App.css` and `index.css`. Finally, you will add the follow statement in `index.css`.  You are ready to use Tailwind CSS in the project.

```tsx
@import "tailwindcss";
```

Further reading: https://tailwindcss.com/docs/installation/using-vite

### Exercise 2: Creating a Profile Card Component

Create a reusable ProfileCard component that displays user information.

- Create a new file named `ProfileCard.tsx` in the src/components directory
- The component should accept the following props:

```tsx
interface ProfileCardProps {
  name: string;
  role: string;
  avatar?: string; // URL to profile image (optional)
  isActive?: boolean; // Whether the user is active (optional, default: false)
}

```

- Implement the component to display the information in an attractive card format
- Use conditional rendering to show different styles or information based on the isActive prop
- Example:

![Profile](expected_output/CleanShot_2568-08-26_at_12.12.552x.png)

### Exercise 3: Building a Counter with Multiple States

Create a counter component that demonstrates your understanding of state management.

- Create a new file named `AdvancedCounter.tsx` in the src/components directory
- Implement a counter with the following features:
    - Display the current count
    - Buttons to increment and decrement the count
    - A button to reset the count to zero
    - Track and display the number of times each button has been clicked
    - Add a feature to double the current count value
- Examples:

![Counter](expected_output/CleanShot_2568-08-26_at_12.14.182x.png)

![Interacted Counter](expected_output/CleanShot_2568-08-26_at_12.14.572x.png)

### Exercise 4: Form with State Management

Create a form component that demonstrates handling form inputs with React state.

- Create a `UserForm.tsx` component with:
    - Input fields for name, email, and age
    - State variables to track each input value
    - A submit button that displays the collected information
    - Form validation using TypeScript (e.g., ensure email format is valid, age is a number)
        - All fields are required.
        - Ensure email format is valid
        - Age must be a number between 10 and 80
    - Display validation errors when appropriate
- Examples:

![UserForm1](expected_output/CleanShot_2568-08-26_at_12.17.222x.png)

![UserForm2](expected_output/CleanShot_2568-08-26_at_12.17.422x.png)

![UserForm3](expected_output/CleanShot_2568-08-26_at_12.19.562x.png)

![UserForm4](expected_output/CleanShot_2568-08-26_at_12.20.322x.png)

### The user interface of the application

![All](expected_output/CleanShot_2568-08-26_at_12.23.072x.png)

## Submission

1. **Include a Generative AI usage declaration and reflection** at the beginning of your code file. Clearly state if AI tools were used and briefly reflect on your work.
2. **Push your code** to the provided GitHub Classroom repository for this assignment. Make sure all your code is committed and pushed before the submission deadline.
3. Submit the lab by the end of the next class session to the LAs. Late submissions may not be accepted.

## AI Usage Declaration and Reflection

Students must add an AI Declaration and Reflection of Today's Learning to the top of their code file.

A reflection is not a summary of what you did or what the AI generated.
Instead, it is a personal explanation of your learning process.

- If you used AI, focus on how AI impacted your learning or understanding of the code.
- If you did not use AI, focus on your learning, tools, and experience from the lab.

Here are examples:

### Example 1 – No AI Used

```tsx
/*
AI Declaration:
No Generative AI tools were used for this lab.
All code was written manually by the student.

Reflection:
[ Your Reflection goes here
Today’s lab helped me learn [key takeaway].
I practiced ...
]
*/

```

### Example 2 – AI Used for Reference

```tsx
/*
AI Declaration:
I used ChatGPT only to clarify HTML semantic tags.
No code was directly copied without modification.

Reflection:
[ Write 1–2 sentences reflecting on your learning or how AI impacted your understanding]
*/

```

### Example 3 – AI Assisted in Debugging

```tsx
/*
AI Declaration:
I used ChatGPT to help debug the table structure in my invoice layout.
I wrote all the other code, and I understand the entire implementation.

Reflection:
[ Write 1–2 sentences reflecting on your learning or how AI impacted your understanding ]
*/

```
