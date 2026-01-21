// server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Symptom to test mapping
const symptomTestMap = {
    'fever': ['Complete Blood Count (CBC)', 'Blood Culture'],
    'cough': ['Chest X-Ray', 'Sputum Culture'],
    'headache': ['CT Scan', 'MRI'],
    'nausea': ['Abdominal Ultrasound', 'Endoscopy'],
    'fatigue': ['Thyroid Function Test', 'Vitamin D Test'],
    'shortness-breath': ['Pulmonary Function Test', 'CT Angiography'],
    'stomach pain': ['X-rays', 'Blood test  '],

};

// API endpoint for symptom analysis
app.post('/analyze', (req, res) => {
    const { patientName, symptoms } = req.body;
    
    if (!symptoms || !Array.isArray(symptoms)) {
        return res.status(400).json({ error: 'Invalid symptoms data' });
    }
    
    // Analyze symptoms and recommend tests
    const recommendedTests = [];
    
    symptoms.forEach(symptom => {
        const tests = symptomTestMap[symptom.toLowerCase()];
        if (tests) {
            tests.forEach(test => {
                if (!recommendedTests.includes(test)) {
                    recommendedTests.push(test);
                }
            });
        }
    });
    
    // If no specific tests found, recommend general checkup
    if (recommendedTests.length === 0) {
        recommendedTests.push('General Physical Examination');
    }
    
    res.json({
        patientName,
        symptoms,
        tests: recommendedTests,
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
