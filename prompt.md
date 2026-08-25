# AI-Assisted Development Prompt Log

This file records the actual prompts used to develop and review this Todo application. It is organized by development phase and does not include hypothetical or unused prompts.

## 1. Requirement Analysis and Architecture Planning

> You are a senior frontend engineer.
>
> Analyze the Todo App problem statement provided to you.
>
> The application must allow users to add tasks, edit tasks inline, delete tasks, mark tasks as completed or active, filter tasks using All, Active, and Completed, persist tasks using browser localStorage, work well on desktop and mobile, and provide a clean and intuitive experience for first-time users.
>
> Technical constraint: Use React with JavaScript and Vite. Do not use TypeScript. Do not introduce a backend or database because localStorage is the required persistence mechanism.
>
> Before writing any code: identify the functional requirements and edge cases; define the Todo data structure; suggest a component architecture, state approach, localStorage handling, and testing strategy; and identify the minimum viable product. Do not implement anything yet.

## 2. Project Structure

> Based on the approved analysis, create the initial React + JavaScript + Vite project structure.
>
> Use functional React components and modern JavaScript. Keep components small and focused. Separate UI components from business logic and utilities. Do not implement advanced features yet. Create a clean structure suitable for this Todo application.

## 3. Core Todo Implementation

> Implement the core Todo functionality.
>
> Requirements: add a new task, display tasks in a list, mark a task as completed or active, delete a task, use a stable unique ID for every task, prevent empty or whitespace-only tasks, and keep Todo state management separate from presentation where practical.
>
> Use React hooks and modern JavaScript. Do not implement editing, filtering, styling polish, or advanced features yet.

## 4. Feature-Specific Prompts

### LocalStorage Persistence

> Implement localStorage persistence for the Todo application.
>
> Load existing tasks from localStorage when the application starts. Save tasks whenever state changes. Use JSON serialization/deserialization correctly and a clear, consistent key. Malformed or invalid JSON must not crash the application and should fall back to an empty task list. Handle localStorage access failures gracefully where practical. Do not change unrelated Todo functionality.

### Inline Editing

> Implement inline editing for Todo items.
>
> Each task should have an Edit action. Clicking Edit should allow the user to modify the task text in place. Provide clear Save and Cancel actions. Prevent empty or whitespace-only saves. Preserve the existing task ID and completion status. Make editing intuitive for first-time users and keyboard-friendly where appropriate. Do not change the existing localStorage architecture.

### Task Filtering

> Implement task filtering.
>
> The application must provide exactly these primary filters: All, Active, and Completed. All displays every task, Active displays incomplete tasks, and Completed displays completed tasks. The selected filter should be visually identifiable. Changing a filter must not modify underlying Todo data. Keep the filtering logic simple and maintainable. Do not change unrelated functionality.

## 5. UI/UX Refinement

> Improve the user experience of the existing Todo application without changing its core business logic.
>
> Focus on clear visual hierarchy; a simple, clean layout; an obvious Add action; clear completed-task appearance; intuitive Edit and Delete actions; visible All, Active, and Completed filters; a useful empty-state message; appropriate spacing and typography; responsive desktop/mobile layout; accessible controls; visible keyboard focus states; and no unnecessary visual complexity.
>
> Use the existing React + JavaScript architecture. Do not add unnecessary features.

## 6. Testing

> Add foundational unit and component tests using Vitest and React Testing Library.
>
> Prioritize tests for adding a valid task; rejecting empty and whitespace-only input; completing and uncompleting a task; editing and cancelling an edit; deleting a task; All, Active, and Completed filters; loading and saving localStorage data; and malformed localStorage handling.
>
> Tests should focus on observable user behavior rather than implementation details. Keep tests clear, maintainable, and focused on important functionality. Run the complete test suite and report the results.

## 7. Code Review and Edge-Case Analysis

### Initial Code Review

> Act as a senior software engineer performing a code review. Review the current Todo application against the original problem statement. Do not modify the code yet.
>
> Check for missing requirements, incorrect functionality, bugs, state management issues, localStorage problems, input validation issues, edge cases, accessibility issues, responsive design issues, code duplication, poor separation of concerns, unnecessary complexity, and security or reliability concerns. Also check whether the implementation is appropriate for a 120-minute coding assessment. Classify findings as Critical, High, Medium, or Low.

### Dedicated Edge-Case Review

> Perform a dedicated edge-case review of the Todo application.
>
> Consider empty input, whitespace-only input, very long task text, duplicate task names, multiple tasks, editing a completed task, deleting while a filter is active, completion changes while viewing Active or Completed, empty lists, no matching filter results, refresh/reopen behavior, malformed or missing localStorage, storage access failures, rapid actions, small mobile screens, and keyboard-only interaction. Identify any problems. Do not modify the code yet.

### Production-Readiness Review

> Perform a final production-readiness review of the codebase.
>
> Check project structure, component responsibilities, state management, code duplication, naming, error handling, maintainability, accessibility, unnecessary dependencies, unnecessary complexity, test quality, and responsiveness. Do not modify the code. Give a concise list of recommended improvements, prioritized by impact versus remaining assessment time.

## 8. Final Verification

> Perform a final acceptance review.
>
> Compare the current application against every requirement in the original Todo App problem statement. Create a checklist with Requirement, Implemented?, Evidence/file, and Any remaining issue.
>
> Verify Add, Edit, Delete, Complete/incomplete, All filter, Active filter, Completed filter, localStorage persistence, Refresh persistence, Responsive design, First-time usability, Input validation, Empty states, and Unit tests. Do not modify the code. Identify anything that should be fixed before submission, prioritized by importance.

## 9. Project Documentation

> Create a professional README.md for this project.
>
> Include the project title, overview, features, technology stack, project structure, architecture and design choices, localStorage persistence approach, validation and error handling, testing approach, setup instructions, application/test/build commands, assessment trade-offs, and future improvements. Keep the documentation concise, accurate, and professional. Do not claim features that are not actually implemented.
