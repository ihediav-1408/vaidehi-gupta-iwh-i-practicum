# Vaidehi Gupta — Integrating With HubSpot I: Foundations Practicum

## Project Overview

This project demonstrates an integration between a Node.js application and HubSpot CRM using the HubSpot CRM API.

The application retrieves records from a custom HubSpot object named **Tech Projects**, displays them in a table, and allows users to create new records through a web form.

## HubSpot Custom Object

- **Object:** Tech Projects
- **Object Type ID:** `2-258351096`
- **Properties:**
  - Name
  - Technology
  - Project Status
- **Association:** Contacts

**HubSpot developer test account custom objects URL:**

`https://app.hubspot.com/contacts/149917482/objects/2-258351096/views/all/list`

## Technologies Used

- Node.js
- Express.js
- Axios
- Pug
- dotenv
- HubSpot CRM API
- Git and GitHub

## Application Features

1. **Homepage (`GET /`)** — Retrieves Tech Projects records from HubSpot and displays their properties in a table.
2. **Update Form (`GET /update-cobj`)** — Displays a form for creating new Tech Projects records.
3. **Create Record (`POST /update-cobj`)** — Sends submitted form data to HubSpot and redirects to the homepage.

## Project Structure

```text
vaidehi-gupta-iwh-i-practicum/
├── public/
│   └── css/
│       └── style.css
├── views/
│   ├── homepage.pug
│   ├── updates.pug
│   └── contacts.pug
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Setup Instructions

1. Clone this repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   PRIVATE_APP_ACCESS=your_private_app_access_token
   ```

4. Start the application:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000` in your browser.

## Security

The HubSpot private app access token is stored locally in `.env` and loaded using dotenv. The `.env` file is excluded through `.gitignore` and must never be committed or shared publicly.

## Author

Vaidehi Gupta

GitHub: https://github.com/ihediav-1408