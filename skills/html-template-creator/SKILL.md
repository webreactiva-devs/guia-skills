---
name: html-template-creator
description: Create HTML templates with plain CSS and vanilla JavaScript. Use when Claude needs to build static web pages, prototypes, or frontend components with clean HTML, CSS, and JavaScript without frameworks. Supports responsive layouts, common UI components, animations, and interactive elements.
---

# HTML Template Creator

Create HTML templates with plain CSS and vanilla JavaScript for static web pages, prototypes, and frontend components.

## When to Use This Skill

Use this skill when creating:
- Static web pages or landing pages
- Prototypes and mockups
- Portfolio websites
- Simple web applications
- Educational examples
- Responsive layouts
- Interactive components without frameworks

## Core Components

### File Structure
Create projects with this standard structure:
```
project-name/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── images/
    └── fonts/
```

### HTML Template Foundation
Always start with a proper HTML5 template:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <!-- Page content goes here -->
    
    <script src="js/main.js"></script>
</body>
</html>
```

### CSS Best Practices
- Use CSS Reset or Normalize.css for consistent styling
- Follow BEM methodology for class naming
- Organize CSS with comments and sections
- Use CSS variables for consistent theming
- Implement responsive design with media queries
- Prefer flexbox and grid for layout

### JavaScript Patterns
- Use DOMContentLoaded event for initialization
- Implement event delegation for dynamic content
- Follow ES6+ syntax when appropriate
- Separate concerns with modules/functions
- Handle errors gracefully

## Common Templates

### Basic Landing Page
Create a responsive landing page with header, hero section, features, testimonials, and footer.

### Portfolio Template
Design a portfolio with sections for about, projects, skills, and contact.

### Dashboard Layout
Build a dashboard with sidebar navigation, header, and content area.

### Blog Template
Create a blog layout with articles, sidebar, and pagination.

## Responsive Design Guidelines

### Breakpoints
Use these standard breakpoints:
- Mobile: up to 768px
- Tablet: 768px to 1024px
- Desktop: 1024px and above

### Mobile-First Approach
Start with mobile styles and enhance for larger screens using min-width media queries.

## Assets

The skill includes these template assets:

### assets/basic-template/
Complete starter template with HTML, CSS, and JS files

### assets/portfolio-template/
Portfolio website template with multiple sections

### assets/dashboard-template/
Dashboard layout with sidebar and responsive navigation

## Scripts

### scripts/create-project.sh
Automated script to create a new HTML template project with proper file structure

### scripts/add-component.js
Helper script to add common UI components to existing projects

## Implementation Steps

1. Determine the type of template needed based on requirements
2. Choose appropriate template from assets/ directory
3. Customize HTML structure with required content
4. Apply CSS styling following best practices
5. Add JavaScript interactivity as needed
6. Test responsiveness across devices
7. Optimize for performance