# Run Calculator Workshop

A hands-on workshop for building, understanding, testing and publishing a small web application using **HTML, CSS, JavaScript and GitHub Pages**.

> **Live application:** https://priandoyo.github.io/runcalculator/  
> **Source code:** https://github.com/priandoyo/runcalculator

## 1. Workshop Overview

In this workshop, we will build and deploy a simple running pace calculator.

The application asks for a runner's name, running distance and elapsed time. It calculates average running pace in minutes per mile and minutes per kilometer.

The purpose is to demonstrate that **a useful web application does not necessarily need a backend, API or database**.

### Learning Objectives

By the end of this workshop, participants should be able to:

1. Explain client-side and server-side application architectures.
2. Understand the responsibilities of HTML, CSS and JavaScript.
3. Read and explain the Run Calculator source code.
4. Run and test a static web application locally.
5. Use GitHub for source code management.
6. Deploy a web application using GitHub Pages.
7. Understand GitHub Actions and automated deployment.
8. Modify application code and publish changes.

### Suggested Duration

60–90 minutes.

| Session | Topic | Duration |
|---|---|---:|
| 1 | Application concept and architecture | 10 min |
| 2 | HTML, CSS and JavaScript | 20 min |
| 3 | Run and test locally | 10 min |
| 4 | GitHub repository and version control | 10 min |
| 5 | GitHub Pages deployment | 15 min |
| 6 | Practical exercises | 15–25 min |

---

## 2. What Are We Building?

The Run Calculator collects three inputs:

- Name: the runner's name.
- Distance: running distance in miles.
- Duration: hours, minutes and seconds.

It generates four results:

- Average pace in minutes per mile.
- Average pace in minutes per kilometer.
- Distance converted into kilometers.
- Total running duration.

### Example Input

| Input | Value |
|---|---:|
| Runner | Anjar |
| Distance | 6 miles |
| Hours | 1 |
| Minutes | 45 |
| Seconds | 0 |

### Expected Output

| Result | Value |
|---|---:|
| Distance | 6 miles |
| Converted distance | 9.66 km |
| Total duration | 1:45:00 |
| Pace per mile | 17:30 min/mile |
| Pace per kilometer | 10:53 min/km |

### Understanding the Calculation

Convert running time into seconds:

```text
Total seconds = (hours × 3600) + (minutes × 60) + seconds
              = (1 × 3600) + (45 × 60) + 0
              = 6300 seconds
```

Convert miles to kilometers:

```text
Kilometers = miles × 1.60934
           = 6 × 1.60934
           = 9.65604 km
```

Calculate pace per mile:

```text
Pace per mile = 6300 / 6
              = 1050 seconds
              = 17 minutes 30 seconds
```

Calculate pace per kilometer:

```text
Pace per km = 6300 / 9.65604
            ≈ 652.5 seconds
            ≈ 10 minutes 53 seconds
```

Running pace is expressed as time per unit of distance. A lower pace means a faster running speed.

---

## 3. Application Architecture: Client-Side Application

The Run Calculator is a **client-side web application**.

Everything runs inside the user's web browser.

It does not require:

- Python or Flask backend.
- Node.js or Express server.
- REST API.
- Database.
- User authentication.
- Cloud compute instance.

The browser downloads HTML, CSS and JavaScript. The browser's JavaScript engine performs the calculations locally.

### Application Flow

```text
          User opens website
                   |
                   v
              GitHub Pages
             Static Hosting
                   |
                   v
             User's Browser
                   |
          +--------+--------+
          |        |        |
          v        v        v
         HTML     CSS   JavaScript
          |        |        |
          v        v        v
       Structure Design  Calculation
                            |
                            v
                       Display Result
```

### Client-Side vs Server-Side

| Capability | Client-Side | Server-Side |
|---|---|---|
| Interface | Browser | Usually browser |
| Application logic | Browser | Server |
| Backend | Not required | Required |
| API | Not required | Often used |
| Database | Not required | Optional |
| User accounts | Not included | Can be implemented |
| Shared history | Not included | Can be implemented |

### When Would We Need a Backend?

A backend would become useful if we wanted to:

- Save running history centrally.
- Create user accounts.
- Synchronize data across devices.
- Create leaderboards.
- Integrate with Garmin or other running services.

For this calculator, those requirements are outside the scope.

**Key lesson: Do not build infrastructure that the application does not need.**

---

## 4. Project Structure

The application contains three main source files and one documentation file.

```text
runcalculator/
|
|-- index.html
|-- style.css
|-- script.js
|
|-- README.md
```

| File | Responsibility |
|---|---|
| index.html | Page structure, form and result elements |
| style.css | Layout, colors and visual presentation |
| script.js | Input handling, validation and calculation |
| README.md | Project and workshop documentation |

Separating these files makes the application easier to read and maintain.

---

## 5. Understanding HTML: Application Structure

Open `index.html`.

HTML stands for HyperText Markup Language. It defines the structure and content of a web page.

### 5.1 Link CSS and JavaScript

```html
<link rel="stylesheet" href="style.css">
<script src="script.js" defer></script>
```

- `link` loads the CSS stylesheet.
- `script` loads JavaScript.
- `defer` makes the browser execute JavaScript after parsing the HTML.

### 5.2 Create the Input Form

```html
<form id="runForm">

    <label>Your name</label>
    <input id="runner" type="text" value="Anjar">

    <label>Distance (miles)</label>
    <input id="distance" type="number"
           value="6" min="0.01" step="any" required>

    <label>Running duration</label>

    <div class="duration">
        <input id="hours" type="number" value="1">
        <input id="minutes" type="number" value="45">
        <input id="seconds" type="number" value="0">
    </div>

    <button type="submit">Calculate My Pace</button>

</form>
```

Notice the `id` attributes. JavaScript uses these IDs to find the corresponding HTML elements.

For example:

```javascript
document.getElementById('distance')
```

This locates the input field with ID `distance`.

### 5.3 Create the Results Section

```html
<section id="results">

    <h2 id="greeting"></h2>

    <p id="summary"></p>

    <strong id="milePace"></strong>
    <strong id="kmPace"></strong>
    <strong id="kmDistance"></strong>
    <strong id="totalTime"></strong>

</section>
```

JavaScript will populate these elements after the user submits the form.

**Key concept:** HTML defines what elements exist. JavaScript determines what values appear in them.

---

## 6. Understanding CSS: Visual Presentation

Open `style.css`.

CSS stands for Cascading Style Sheets. It controls the appearance of HTML elements.

### 6.1 Page Layout

```css
body {
    margin: 0;
    padding: 24px;
    min-height: 100vh;
    font-family: Arial, sans-serif;
    background: #f3f6f4;

    display: flex;
    justify-content: center;
    align-items: center;
}
```

This centers the application on the screen.

### 6.2 Application Container

```css
.app {
    width: 100%;
    max-width: 520px;
    background: white;
    padding: 28px;
    border-radius: 18px;
}
```

This creates a card-like application container.

### 6.3 Results Layout

```css
.metrics {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}
```

CSS Grid displays the results in two columns.

### 6.4 Hide Results Initially

```css
#results {
    display: none;
}
```

The result section is initially hidden. JavaScript makes it visible after a successful calculation.

**Key concept:** CSS controls appearance, not calculation logic.

---

## 7. Understanding JavaScript: Application Logic

Open `script.js`.

JavaScript makes the application interactive. It reads input, validates data, performs calculations and updates HTML.

### 7.1 Find the Form

```javascript
const form = document.getElementById('runForm');
```

This obtains a reference to the HTML form.

### 7.2 Function 1: formatPace()

```javascript
function formatPace(totalSeconds) {

    const rounded = Math.round(totalSeconds);
    const minutes = Math.floor(rounded / 60);
    const seconds = rounded % 60;

    return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
```

This function converts seconds into minutes and seconds.

Example:

```text
Input: 1050 seconds
Minutes: 17
Seconds: 30
Output: 17:30
```

The function is reused for both mile and kilometer pace.

### 7.3 Listen for Form Submission

```javascript
form.addEventListener('submit', function(event) {

    event.preventDefault();

    // Application logic

});
```

The event listener executes when the user submits the form.

`event.preventDefault()` prevents the browser's normal form submission and page reload.

The function passed to `addEventListener` is an anonymous callback function.

### 7.4 Read User Input

```javascript
const name = document.getElementById('runner').value.trim();

const miles = Number(document.getElementById('distance').value);

const hours = Number(document.getElementById('hours').value);

const minutes = Number(document.getElementById('minutes').value);

const seconds = Number(document.getElementById('seconds').value);
```

The `.value` property reads the input value.

`Number()` converts numeric input into JavaScript numbers.

### 7.5 Calculate Total Time

```javascript
const totalSeconds =
    hours * 3600 +
    minutes * 60 +
    seconds;
```

All duration units are converted into seconds before calculation.

### 7.6 Validate Input

The application checks:

- Distance is positive.
- Duration is greater than zero.
- Hours, minutes and seconds are integers.
- Minutes and seconds are between 0 and 59.
- Hours are not negative.

Invalid input produces an alert and stops processing.

### 7.7 Calculate Distance and Pace

```javascript
const kilometers = miles * 1.60934;

const pacePerMile = totalSeconds / miles;

const pacePerKm = totalSeconds / kilometers;
```

The pace values are calculated in seconds per distance unit.

The `formatPace()` function converts those values into a readable format.

### 7.8 Display Results

```javascript
document.getElementById('milePace').textContent =
    formatPace(pacePerMile) + ' min/mile';

document.getElementById('kmPace').textContent =
    formatPace(pacePerKm) + ' min/km';

document.getElementById('results').style.display = 'block';
```

The `textContent` property updates the HTML elements.

The final statement makes the results section visible.

### Function Count

The JavaScript contains:

- One named function: `formatPace()`.
- One anonymous callback function for form submission.

Therefore, the script has **two function definitions**.

Built-in methods such as `getElementById()`, `Math.round()` and `addEventListener()` are supplied by JavaScript or the browser.

---

## 8. Run the Application Locally

No Python, Node.js, Flask or database installation is required.

### Option A: Open Directly in a Browser

1. Download or clone the repository.
2. Open the project folder.
3. Double-click `index.html`.
4. The application opens in Chrome.

### Option B: Use Python HTTP Server

Open a terminal inside the project folder:

```bash
python3 -m http.server 8080
```

Open:

```text
http://localhost:8080
```

Stop the server with `Ctrl+C`.

This Python command is only a local static file server. It does not add backend application logic.

### Option C: Use GitHub Codespaces

1. Open the repository on GitHub.
2. Click **Code**.
3. Select **Codespaces**.
4. Create a codespace on the `main` branch.
5. Open the terminal.
6. Run:

```bash
python3 -m http.server 8080
```

7. Open port 8080 from the Codespaces Ports panel.

Codespaces is optional. The calculator itself does not need a cloud development environment.

---

## 9. Test the Application

Use these test scenarios:

| Test | Distance | Duration | Expected result |
|---|---:|---:|---|
| Workshop example | 6 miles | 1:45:00 | 17:30/mi; 10:53/km |
| One-mile run | 1 mile | 0:10:00 | 10:00/mi; 6:13/km |
| Five-kilometer run | 3.10686 miles | 0:30:00 | 9:39/mi; 6:00/km |
| Invalid distance | 0 miles | 1:00:00 | Validation alert |
| Zero duration | 5 miles | 0:00:00 | Validation alert |
| Invalid minutes | 5 miles | 1:75:00 | Validation alert |

For every valid scenario, verify that the results appear and the pace values are correct.

For invalid scenarios, confirm that an alert appears.

---

## 10. Deploy Using GitHub Pages

GitHub Pages is a static website hosting service.

It can publish HTML, CSS and JavaScript directly from a GitHub repository.

No backend deployment is needed.

### 10.1 Repository Structure

```text
runcalculator/
|
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

The `index.html` file is the default entry page.

### 10.2 Enable GitHub Pages

1. Open https://github.com/priandoyo/runcalculator
2. Click **Settings**.
3. Select **Pages** in the sidebar.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main`.
6. Select folder `/ (root)`.
7. Click **Save**.

GitHub Pages will publish the website.

Expected URL:

**https://priandoyo.github.io/runcalculator/**

### 10.3 Verify Deployment

Open:

https://github.com/priandoyo/runcalculator/actions

Look for the Pages deployment workflow.

A successful deployment means GitHub has published the repository content.

---

## 11. GitHub Actions and Continuous Deployment

GitHub Pages can use an automated deployment workflow.

The process:

```text
Developer edits code
        |
        v
Commit changes to Git
        |
        v
Push to GitHub
        |
        v
GitHub Pages deployment workflow
        |
        v
Static files are published
        |
        v
Updated website
```

This is an example of **Continuous Deployment**.

You do not need to manually upload files to a hosting server after every change.

You still need to commit and push your changes. GitHub then handles the publishing workflow.

### Does This Need a YAML Workflow File?

Not necessarily.

When you select **Deploy from a branch**, GitHub manages the deployment workflow.

A custom GitHub Actions YAML workflow is only necessary when you want to customize the build and deployment process.

---

## 12. Practical Exercises: Change and Publish

### Exercise A: Change the Application Title

In `index.html`, find:

```html
<h1>🏃 Run Calculator by Anjar</h1>
```

Change it to:

```html
<h1>🏃 My Running Pace Calculator</h1>
```

Commit the change to `main`.

Check the Actions tab and refresh the published website.

### Exercise B: Change the Default Runner

Find:

```html
<input id="runner" type="text" value="Anjar">
```

Change the default name.

Commit and publish again.

### Exercise C: Change Application Colors

In `style.css`, find the button color:

```css
background: #176b45;
```

Try another color and publish the change.

### Exercise D: Add Kilometer Input

Modify the application so users can enter distance in kilometers instead of miles.

Update the HTML and JavaScript calculation logic.

Test both distance units.

### Exercise E: Add Average Speed

Add a new result for average speed in km/h.

Formula:

```text
Speed (km/h) = kilometers / (totalSeconds / 3600)
```

Create an HTML result element, style it using CSS and update it through JavaScript.

---

## 13. Git Workflow

A simple Git workflow:

```bash
# Clone repository
git clone https://github.com/priandoyo/runcalculator.git

# Enter project folder
cd runcalculator

# Edit source files

# Check changes
git status

# Stage changes
git add .

# Commit
git commit -m "Update Run Calculator"

# Push to GitHub
git push origin main
```

After pushing, GitHub Pages publishes the new version from the configured branch.

You can also edit files directly on GitHub using the web editor and commit the changes.

---

## 14. Troubleshooting

| Problem | Possible cause | What to check |
|---|---|---|
| Page not found | Pages not enabled | Settings → Pages |
| CSS missing | Incorrect file path | Check `style.css` reference |
| Button does nothing | JavaScript error | Check `script.js` and Console |
| Results not displayed | Form event or validation problem | Check HTML IDs and Console |
| Old version displayed | Browser cache or deployment delay | Refresh and check Actions |
| Local works but published version fails | Filename or path mismatch | Check capitalization and references |

### Browser Developer Tools

Open Chrome Developer Tools using `F12` or `Ctrl+Shift+I`.

- **Console:** inspect JavaScript errors.
- **Network:** inspect whether HTML, CSS and JavaScript load.
- **Elements:** inspect HTML and CSS.

These tools are useful for debugging client-side applications.

---

## 15. Security and Limitations

A client-side application is simple, but it has limitations.

1. **No server-side validation:** Users can modify browser-side code. Client-side validation is not suitable for enforcing trusted business rules.
2. **No secure storage:** The calculator does not save data. Do not put passwords or API secrets in JavaScript.
3. **No shared persistence:** Results disappear when the page is closed or refreshed.
4. **No authentication:** Anyone with access to the public website can use it.
5. **Static hosting:** GitHub Pages cannot execute Python or Node.js backend code.

These limitations are acceptable for a simple calculator.

---

## 16. Workshop Review

| Concept | What the project demonstrates |
|---|---|
| Frontend development | HTML, CSS and JavaScript |
| Client-side processing | Calculations run in the browser |
| DOM manipulation | Reading and updating HTML |
| Event handling | Form submission |
| Input validation | Checking user input |
| Version control | Git and GitHub |
| Static hosting | GitHub Pages |
| Continuous deployment | Automated publishing after changes |
| Troubleshooting | Browser Console and Network tools |

### Final Architecture

```text
          GitHub Repository
                  |
                  v
             GitHub Pages
             Static Hosting
                  |
                  v
             Public Website
                  |
                  v
            User's Browser
                  |
         +--------+--------+
         |        |        |
        HTML     CSS   JavaScript
         |        |        |
         +--------+--------+
                  |
           Pace Calculation
                  |
                  v
             Display Results
```

## 17. Key Takeaway

The Run Calculator demonstrates that a useful web application does not necessarily require a backend.

It uses three core technologies:

- HTML for structure.
- CSS for presentation.
- JavaScript for application logic.

GitHub provides source code management, while GitHub Pages makes the application accessible through a public website.

The development lifecycle is:

**Write code → Test locally → Commit to GitHub → Deploy with GitHub Pages → Access the website.**

You do not need to provision a server, configure a database, develop an API or manage containers to deliver this application.

**The central lesson: Choose the simplest architecture that meets the application's requirements.**

---

## 18. Resources

- [Run Calculator – Live Application](https://priandoyo.github.io/runcalculator/)
- [Run Calculator – GitHub Repository](https://github.com/priandoyo/runcalculator)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [HTML Documentation – MDN](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [CSS Documentation – MDN](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [JavaScript Documentation – MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

**Workshop Project:** Run Calculator  
**Repository:** `priandoyo/runcalculator`  
**Technology:** HTML, CSS, JavaScript and GitHub Pages  
**Architecture:** Client-side static web application
