#!/bin/bash

# Script to create a new HTML template project
# Usage: ./create-project.sh <project-name> [template-type]
# Template types: basic, portfolio (default: basic)

PROJECT_NAME=$1
TEMPLATE_TYPE=${2:-basic}

# Check if project name is provided
if [ -z "$PROJECT_NAME" ]; then
    echo "Error: Project name is required"
    echo "Usage: ./create-project.sh <project-name> [template-type]"
    echo "Template types: basic, portfolio (default: basic)"
    exit 1
fi

# Check if template type is valid
if [[ "$TEMPLATE_TYPE" != "basic" && "$TEMPLATE_TYPE" != "portfolio" ]]; then
    echo "Error: Invalid template type. Use 'basic' or 'portfolio'"
    exit 1
fi

# Create project directory
mkdir -p "$PROJECT_NAME"
cd "$PROJECT_NAME" || exit

# Create directory structure
mkdir -p css js assets/images assets/fonts

# Copy template files based on selected template
TEMPLATE_DIR="../assets/${TEMPLATE_TYPE}-template"

# Copy HTML file
cp "${TEMPLATE_DIR}/index.html" .

# Copy CSS file
cp "${TEMPLATE_DIR}/css/style.css" css/

# Copy JS file
cp "${TEMPLATE_DIR}/js/main.js" js/

echo "Project '$PROJECT_NAME' created successfully using $TEMPLATE_TYPE template!"
echo ""
echo "Project structure:"
echo "$PROJECT_NAME/"
echo "├── index.html"
echo "├── css/"
echo "│   └── style.css"
echo "├── js/"
echo "│   └── main.js"
echo "└── assets/"
echo "    ├── images/"
echo "    └── fonts/"
echo ""
echo "To start working on your project:"
echo "1. Open index.html in your browser"
echo "2. Edit the HTML, CSS, and JS files as needed"