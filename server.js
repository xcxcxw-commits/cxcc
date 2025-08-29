const express = require('express');
const app = express();

// Redirect all traffic
app.get('*', (req, res) => {
    const targetUrl = req.query.url || 'https://dkfwrp04.eu1.hs-salescrm-engage.com/Ctc/UF+23284/dkfwrP04/Jl22-6qcW7lCdLW6lZ3mPW8s_K3Q25wPVmW3sGvf06VK0KgW6jKplK94XJjCW5qrmgg4p_QqXVklqCY4TqcwxVh9wFy7xXlzkW61TG8X4vNpdbW3vBYk37pdqvKVwxCm42sy1yFW53zvr03cXVs0MzWpCTklTgvN1WhDLVppy0XV-PCZt1WrTWZW6qqTN8569TMRV8pMJJ3cdFv1W8fCZb88F57ydW8kh263902nzDVW_kgr2tkv-DN5tbNvd5j0VSW2KcdWF5jp4JDW3T_D2z8QzmpRW87mvBp8GR34tW3W9xB648SdqyW1Fn38P2D9_rlf2XnRDP04';
    res.redirect(302, targetUrl);
});

// Start server
const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Redirect app listening on port ${port}`));