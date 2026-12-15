
require('dotenv').config();

const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// HubSpot configuration
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;
const OBJECT_TYPE_ID = '2-258351096';

const HUBSPOT_API = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE_ID}`;

const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

// Express configuration
app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ROUTE 1: Retrieve and display custom object records
app.get('/', async (req, res) => {
    try {
        const response = await axios.get(HUBSPOT_API, {
            headers,
            params: {
                properties: ['name', 'technology', 'project_status'].join(',')
            }
        });

        res.render('homepage', {
            title: 'Tech Projects | HubSpot Practicum',
            data: response.data.results
        });
    } catch (error) {
        console.error('Error retrieving Tech Projects:',
            error.response?.data || error.message);
        res.status(500).send('Unable to retrieve Tech Projects.');
    }
});

// ROUTE 2: Display the custom object creation form
app.get('/update-cobj', (req, res) => {
    res.render('updates', {
        title: 'Update Custom Object Form | Integrating With HubSpot I Practicum'
    });
});

// ROUTE 3: Create a new custom object record
app.post('/update-cobj', async (req, res) => {
    const newRecord = {
        properties: {
            name: req.body.name,
            technology: req.body.technology,
            project_status: req.body.project_status
        }
    };

    try {
        await axios.post(HUBSPOT_API, newRecord, { headers });
        res.redirect('/');
    } catch (error) {
        console.error('Error creating Tech Project:',
            error.response?.data || error.message);
        res.status(500).send('Unable to create Tech Project.');
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Listening on http://localhost:${PORT}`);
});
