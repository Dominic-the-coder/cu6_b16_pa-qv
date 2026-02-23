/*
    instruction: setup the mechanic schema according to the following requirements:
    - name: (String, required)
    - specialization: (String) - Area of expertise (e.g., engine, transmission, electrical)
    - contact: (String) - Contact information for the mechanic
*/

const mongoose = require("mongoose");

const MechanicSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    specialization: {
        type: String
    },
    contact: {
        type: String
    }
});

module.exports = mongoose.model("Mechanic", MechanicSchema);
