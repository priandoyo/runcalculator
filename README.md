
# Run Calculator
### A Simple Web Application Development and Deployment Workshop

A hands-on workshop demonstrating how to build, understand, and deploy a simple web application using HTML, CSS, and JavaScript.

The project is intentionally simple: a running calculator that converts distance and pace between miles and kilometers.

The purpose is not to build a sophisticated running platform like Garmin or Strava. Instead, it demonstrates the fundamentals of web application development, client-side processing, source code organization, version control, and automated deployment.

**Live Application:** https://priandoyo.github.io/runcalculator/

**GitHub Repository:** https://github.com/priandoyo/runcalculator

---

## 1. Application Overview

Run Calculator is a lightweight web application that performs basic running calculations.

Its primary functions include:

- Convert distance from miles to kilometers.
- Convert distance from kilometers to miles.
- Convert running pace from minutes per mile to minutes per kilometer.
- Convert running pace from minutes per kilometer to minutes per mile.

### Application Screenshot

![Run Calculator Application](screenshot.png)

The application runs directly in a web browser. Users enter their values, and JavaScript performs the calculations immediately.

There is no need to install an application or connect to a backend server.

---

## 2. Architecture Overview

Run Calculator uses a simple client-side architecture.

```text
                 USER
                   |
                   v
             Web Browser
                   |
          +--------+--------+
          |                 |
          v                 v
       HTML              CSS
     Structure          Styling
          |                 |
          +--------+--------+
                   |
                   v
              JavaScript
              Calculation
                   |
                   v
             Display Result
```

### Application Components

| Component | Technology | Responsibility |
|---|---|---|
| Presentation | HTML | Defines the application structure and input fields. |
| Styling | CSS | Controls layout, colors, fonts, and appearance. |
| Application logic | JavaScript | Processes user input and performs calculations. |
| Execution environment | Web Browser | Runs the application. |
| Source code repository | GitHub | Stores and manages application code. |
| Hosting | GitHub Pages | Publishes the application on the internet. |
| Automation | GitHub Actions | Builds and deploys the website. |

### Why No Backend Is Required

This application does not require a backend because all calculations happen inside the user's browser.

For example:

1. The user enters a distance.
2. JavaScript reads the input.
3. JavaScript performs the conversion.
4. The browser displays the result.

No database, API, application server, or external service is required.

This is an example of a static web application with client-side processing.

---

## 3. Understanding the Source Code

The application consists of three primary source code files.

```text
runcalculator/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── screenshot.png
└── screenshot-workflow.png
```

Each file has a different responsibility.

### 3.1 index.html — Application Structure

HTML stands for HyperText Markup Language.

It defines the structure and content of the web application.

Typical HTML elements include:

- Headings
- Labels
- Input fields
- Buttons
- Result containers

Example:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Run Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>Run Calculator</h1>

    <label for="distance">Distance (miles)</label>
    <input type="number" id="distance">

    <button onclick="convertDistance()">
        Convert
    </button>

    <p id="result"></p>

    <script src="script.js"></script>
</body>
</html>
```

The HTML file defines what users see and interact with.

### 3.2 style.css — Application Appearance

CSS stands for Cascading Style Sheets.

It controls the visual presentation of the application.

Typical CSS properties include:

- Background colors
- Font sizes
- Margins and padding
- Borders
- Layout
- Responsive design

Example:

```css
body {
    font-family: Arial, sans-serif;
    max-width: 600px;
    margin: 40px auto;
    padding: 20px;
}

h1 {
    text-align: center;
}

input {
    padding: 10px;
    width: 100%;
    box-sizing: border-box;
}

button {
    padding: 10px 20px;
    cursor: pointer;
}
```

CSS separates the visual presentation from the application logic.

### 3.3 script.js — Application Logic

JavaScript provides the functionality of the application.

It reads user input, performs calculations, and updates the displayed results.

Example:

```javascript
function milesToKm(miles) {
    return miles * 1.60934;
}

function kmToMiles(km) {
    return km / 1.60934;
}

function convertDistance() {
    const miles = Number(
        document.getElementById("distance").value
    );

    const km = milesToKm(miles);

    document.getElementById("result").innerText =
        km.toFixed(2) + " km";
}
```

JavaScript is executed directly by the browser.

It does not require a separate application server for this example.

---

## 4. Understanding the Calculation

The application uses standard distance conversion formulas.

### Distance Conversion

One mile is equivalent to approximately 1.60934 kilometers.

**Miles to Kilometers**

```text
Kilometers = Miles × 1.60934
```

**Kilometers to Miles**

```text
Miles = Kilometers ÷ 1.60934
```

### Running Pace Conversion

Running pace is usually expressed as time per unit of distance.

For example:

- 8:00 min/mile means eight minutes to run one mile.
- 4:58 min/km means approximately four minutes and 58 seconds to run one kilometer.

**Pace Conversion**

```text
Pace (min/km) = Pace (min/mile) ÷ 1.60934

Pace (min/mile) = Pace (min/km) × 1.60934
```

The application uses JavaScript to calculate and display the converted values.

---

## 5. Client-Side vs. Server-Side Applications

An important concept in web application development is understanding where application logic is executed.

### Client-Side Application

In this project:

```text
User
 |
 v
Browser
 |
 +-- HTML
 |
 +-- CSS
 |
 +-- JavaScript
 |
 v
Calculation Result
```

All processing happens inside the browser.

Advantages:

- Simple architecture.
- No application server required.
- No database required.
- Low infrastructure cost.
- Fast execution for simple calculations.

### Server-Side Application

A more complex application might use this architecture:

```text
User
 |
 v
Web Browser
 |
 v
Web Server
 |
 v
Backend Application
 |
 v
Database
 |
 v
Response
```

A backend becomes useful when an application needs:

- User authentication.
- Persistent data storage.
- Centralized business logic.
- Integration with external APIs.
- Shared data between users.
- Access control and authorization.

The key lesson is that not every application needs a backend.

Choose the architecture based on the actual requirements.

---

## 6. Understanding Git and GitHub

Git is a distributed version control system.

GitHub is a platform for hosting Git repositories and collaborating on source code.

In this project, GitHub is used to:

- Store source code.
- Maintain application history.
- Track changes.
- Manage project files.
- Integrate with deployment automation.

### Typical Git Workflow

```text
Developer
    |
    v
Modify Source Code
    |
    v
Git Add
    |
    v
Git Commit
    |
    v
Git Push
    |
    v
GitHub Repository
```

### Basic Git Commands

Check the current repository status:

```bash
git status
```

Add modified files:

```bash
git add .
```

Commit changes:

```bash
git commit -m "Update run calculator"
```

Push changes to GitHub:

```bash
git push origin main
```

Retrieve the latest changes:

```bash
git pull origin main
```

These commands demonstrate the basic development workflow.

---

## 7. GitHub Pages — Application Hosting

GitHub Pages is a static website hosting service provided by GitHub.

It allows developers to publish websites directly from a GitHub repository.

For this project, GitHub Pages serves the HTML, CSS, and JavaScript files.

### Deployment Architecture

```text
Developer
    |
    v
GitHub Repository
    |
    v
GitHub Pages
    |
    v
Static Website
    |
    v
User's Browser
```

The application is accessible through:

https://priandoyo.github.io/runcalculator/

### Why GitHub Pages?

GitHub Pages is suitable for this application because:

- The application is static.
- There is no backend server.
- There is no database.
- The source code is already hosted on GitHub.
- Hosting is straightforward.
- Deployment can be automated.

---

## 8. GitHub Actions — Deployment Automation

GitHub Actions is an automation and CI/CD platform integrated into GitHub.

CI/CD stands for:

- Continuous Integration (CI)
- Continuous Delivery or Continuous Deployment (CD)

In this project, GitHub Actions handles the GitHub Pages build and deployment workflow.

### Deployment Workflow

```text
Developer Updates Code
         |
         v
Push Changes to GitHub
         |
         v
GitHub Repository
         |
         v
GitHub Actions Workflow
         |
         v
Build and Deployment
         |
         v
GitHub Pages
         |
         v
Updated Website
```

The practical benefit is that developers do not need to manually upload files to a hosting server after every change.

### Deployment Workflow Screenshot

![GitHub Actions Deployment Workflow](screenshot-workflow.png)

You can inspect the deployment executions here:

https://github.com/priandoyo/runcalculator/actions

### Important Concepts

| Concept | Explanation |
|---|---|
| Trigger | An event that starts an automation workflow. |
| Workflow | A collection of automated jobs. |
| Job | A set of steps executed together. |
| Step | An individual task in a job. |
| Build | Prepares the application for deployment. |
| Deployment | Publishes the application to its hosting environment. |

GitHub Pages can use its built-in deployment workflow. A custom YAML workflow is not necessarily required for a simple static website.

---

## 9. Hands-On Workshop

The following exercises demonstrate the complete development lifecycle.

### Exercise 1 — Explore the Application

1. Open the live application.
2. Enter a distance in miles.
3. Convert the distance into kilometers.
4. Try the reverse conversion.
5. Experiment with different running paces.

Application:

https://priandoyo.github.io/runcalculator/

### Exercise 2 — Explore the Source Code

Open the GitHub repository:

https://github.com/priandoyo/runcalculator

Explore these files:

1. `index.html`
2. `style.css`
3. `script.js`

Identify which file controls the structure, presentation, and functionality.

### Exercise 3 — Modify the Application

Make a small modification to the application.

For example:

- Change the application title.
- Change the background color.
- Add a new conversion function.
- Modify the result formatting.

Save the changes and test them in your browser.

### Exercise 4 — Commit and Push Changes

Use Git to commit and push the modifications.

```bash
git add .

git commit -m "Modify run calculator"

git push origin main
```

### Exercise 5 — Observe Deployment

1. Open the GitHub repository.
2. Navigate to the Actions tab.
3. Observe the deployment workflow.
4. Check whether the workflow completes successfully.
5. Open the live application.
6. Verify that your changes have been published.

This demonstrates how source code changes can automatically trigger deployment.

---

## 10. Development Lifecycle

This small project demonstrates several fundamental concepts in modern software development.

```text
       DEVELOPMENT
            |
            v
       Source Code
            |
            v
      Version Control
            |
            v
        GitHub
            |
            v
    CI/CD Automation
            |
            v
     Application Build
            |
            v
       Deployment
            |
            v
      Live Application
```

### Technologies Used

| Technology | Category | Purpose |
|---|---|---|
| HTML | Frontend | Application structure |
| CSS | Frontend | Application presentation |
| JavaScript | Programming | Application functionality |
| Git | Version Control | Source code management |
| GitHub | Repository Hosting | Source code repository |
| GitHub Pages | Hosting | Static website hosting |
| GitHub Actions | Automation | Deployment workflow |

---

## 11. Key Learning Points

By completing this workshop, participants should understand:

1. **Web Application Fundamentals:** How HTML, CSS, and JavaScript work together.
2. **Client-Side Processing:** How a browser can execute application logic without a backend.
3. **Software Architecture:** How to choose an appropriate architecture based on application requirements.
4. **Version Control:** How Git manages source code changes.
5. **Source Code Repository:** How GitHub stores and manages software projects.
6. **Application Hosting:** How GitHub Pages publishes static websites.
7. **CI/CD:** How GitHub Actions automates the deployment process.
8. **Software Development Lifecycle:** How source code moves from development to a live application.

---

## 12. Conclusion

Run Calculator is intentionally a small application.

However, it demonstrates an important principle in software engineering: a useful application does not necessarily require a complex architecture.

A simple application can be developed using HTML, CSS, and JavaScript, managed through Git and GitHub, and deployed automatically using GitHub Pages and GitHub Actions.

The complete development lifecycle can be demonstrated without provisioning a virtual machine, installing a web server, configuring a database, or building a backend API.

**The objective is to understand the fundamentals of application development, version control, automation, and deployment — not to introduce unnecessary infrastructure.**

---

## 13. References

- Git Documentation: https://git-scm.com/doc
- GitHub Documentation: https://docs.github.com/
- GitHub Pages: https://docs.github.com/en/pages
- GitHub Actions: https://docs.github.com/en/actions
- HTML Documentation: https://developer.mozilla.org/en-US/docs/Web/HTML
- CSS Documentation: https://developer.mozilla.org/en-US/docs/Web/CSS
- JavaScript Documentation: https://developer.mozilla.org/en-US/docs/Web/JavaScript

---

**Project:** Run Calculator  
**Repository:** https://github.com/priandoyo/runcalculator  
**Live Application:** https://priandoyo.github.io/runcalculator/
