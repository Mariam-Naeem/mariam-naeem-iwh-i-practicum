


const express = require('express');
const axios = require('axios');
require('dotenv').config();
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.HUBSPOT_ACCESS_TOKEN;


app.get('/', async (req, res) => {
  const url = 'https://api.hubapi.com/crm/v3/objects/2-194109362?properties=name,age,type';
  const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
  };

  try {
    const resp = await axios.get(url, { headers });
    const petsData = resp.data.results || [];
    console.log('Pets from HubSpot:', petsData);
    res.render('homepage', {
      title: 'Integrating With HubSpot I Practicum — Pets',
      pets: petsData
    });
  } catch (err) {
    console.error('Error fetching pets:', err.response?.data || err.message);
    res.render('homepage', {
      title: 'Integrating With HubSpot I Practicum — Pets',
      pets: []
    });
  }
});


app.get('/update-cobj', (req, res) => {
  res.render('updates', {
    title: 'Update Custom Object Form | Integrating With HubSpot I Practicum'
  });
});


app.post('/update-cobj', async (req, res) => {
  const { name, age, type } = req.body;

  
  if (!name || !age || !type) {
    return res.send('❌ Please fill all fields!');
  }

  const newPet = {
    properties: { name, age, type }
  };

  const createUrl = 'https://api.hubapi.com/crm/v3/objects/2-194109362';
  const headers = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
  };

  try {
    await axios.post(createUrl, newPet, { headers });
    console.log('✅ New pet created successfully');
    res.redirect('/');
  } catch (err) {
    console.error('❌ Error creating pet:', err.response?.data || err.message);

    res.send(`Error adding pet: ${JSON.stringify(err.response?.data || err.message)}`);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Listening on http://localhost:${PORT}`));
