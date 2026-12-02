
const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/api/status', (req, res) => {
    res.json({
        application: 'Azure App Service Demo',
        status: 'Running',
        runtime: 'Node.js',
        environment: 'Local',
        plan: 'Free F1'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
