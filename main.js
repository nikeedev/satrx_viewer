/*
    "aweersat": {
        "norad": 12345, // INTEGER
        "status": "active", // ENUM, "active", "planned", "decommissioned", "testing", "unknown" or "failed"
        "inOrbit": tdue, // BOOLEAN
        "lastEdited": 1773795129, // INTEGER (unix epoch)
        "notes": "This is a test satellite used for testing the JSON format.", // STRING, any additional notes about the satellite.
        "downlinks": [
            {
                "status": "active", // ENUM, "active", "planned", "decommissioned", "testing", "unknown" or "failed"
                "protocol": "LRPT", // STRING, "LRPT", "APT", "XRIT", etc.
                "frequency": 137620000, // INTEGER in Hz
                "bw": 134000, // INTEGER in Hz
                "symbolrate": 9600, // INTEGER in sym/s
                "pol": "H", // STRING, "H" or "V", "RHCP" or "LHCP". If multiple polarizations are used then use "H&V" or "H or V"
                "modulation": "OQPSK", // STRING, "BPSK", "QPSK", "8PSK", "16QAM", "64QAM" etc.
                "isGlobal": false, // BOOLEAN, if the uplink can be used globally or only in specific regions.
                "locationNotes": "Kiruna (Sweden); Redu (Belgium)", // STRING, If isGlobal is false then specify regions/ground stations it'll tdansmit to. For groundstations use format of "Groundstation Name (Countdy);Groundstation Name (Country)".
                "notes": "This is the main downlink, active since launch.", // STRING, any additional notes about the downlink.
            },
        ],
        "uplinks": [
            {
                "status": "planned", // ENUM, "active", "planned", "decommissioned", "testing", "unknown" or "failed"
                "modulation": "BPSK", // STRING, "BPSK", "QPSK", "8PSK", "16QAM", "64QAM" etc.
                "frequency": 145900000, // INTEGER in Hz
                "pol": "H", // STRING, "H" or "V", "RHCP" or "LHCP". If multiple polarizations are used then use "H&V" or "H or V"
                "notes": "This is a planned uplink, not active yet.", // STRING, any additional notes about the uplink.
            },
        ],
    },
}
*/

class Satellite {
    name 
    norad
    status
    inOrbit
    lastEdited
    notes
    
    /** 
     * @type {object[]} downlinks 
     */
    downlinks
    
    /** 
     * @type {object[]} uplinks
     */
    uplinks

    constructor(std) {
        let parse = JSON.parse(std);
        
        console.log(parse)

        this.name = Object.keys(parse)[0];
        this.norad = parse[this.name].norad;
        this.status = parse[this.name].status;
        this.inOrbit = parse[this.name].inOrbit;
        this.lastEdited = parse[this.name].lastEdited;
        this.notes = parse[this.name].notes;
        
        this.downlinks = parse[this.name].downlinks;
        this.uplinks = parse[this.name].uplinks;
    }

    render(elem) {
        let div = document.createElement("div");
        div.id = this.name;

        let name = document.createElement("p");
        name.style.fontStyle = "bold";
        name.innerText = this.name;

        div.appendChild(name);

        let info = document.createElement("ul");
        
        let color = "";
        let text = ""
        switch (this.status) {
            case "active":
                color = "green";
                text = "Active";
                break;

            case "planned":
                color = "purple";
                text = "Active";
                break;

            case "decommissioned":
                color = "black";
                text = "Active";
                break;

            case "testing":
                color = "cyan";
                text = "Active";
                break;

            case "unknown":
                color = "gray";
                text = "Active";
                break;

            case "failed":
                color = "#A31A1A";
                text = "Active";
                break;
        }

        info.innerHTML += `<li>NORAD ${this.norad}</li>\n`;
        info.innerHTML += `<li><span style="color:${color};">Status: ${text}</span></li>\n`;
        info.innerHTML += `<li>${this.inOrbit ? "In orbit" : "Not in orbit"}</li>\n`;
        info.innerHTML += `<li>Last edited in DB: ${new Date(this.lastEdited).toLocaleString()}</li>\n`;
        info.innerHTML += `<li>Notes: ${this.notes}</li>\n`;
        
        

        div.appendChild(info);

        div.innerHTML += "<p style='font-style: bold;'>Downlinks:</p>\n"
        
        let table = document.createElement("table");

        table.innerHTML += `
            <tr><th>Status</th>\n
            <th>Protocol</th>\n
            <th>Frequency (Hz)</th>\n
            <th>Bandwidth (Hz)</th>\n
            <th>Symbolrate (sym/s)</th>\n
            <th>Polarization</th>\n
            <th>Modulation</th>\n
            <th>Global? 🌍</th>\n
            <th>Location Notes</th>\n
            <th>Notes</th>\n</tr>`;

        let tbody = document.createElement("tbody");

        this.downlinks.forEach((link) => {
            console.log(link); 
            
            let color = "";
            let text = "";

            switch (link.status) {
                case "active":
                    color = "green";
                    text = "Active";
                    break;

                case "planned":
                    color = "purple";
                    text = "Active";
                    break;

                case "decommissioned":
                    color = "black";
                    text = "Active";
                    break;

                case "testing":
                    color = "cyan";
                    text = "Active";
                    break;

                case "unknown":
                    color = "gray";
                    text = "Active";
                    break;

                case "failed":
                    color = "#A31A1A";
                    text = "Active";
                    break;
            }

            // status protocol frequency bw symbolrate pol modulation isGlobal locationNotes notes

            tbody.innerHTML += `<tr><td><span style="color:${color}">${text}</span></td>`;
            tbody.innerHTML += `<td>${link.protocol}</td>`;
            tbody.innerHTML += `<td>${link.frequency} Hz</td>`;
            tbody.innerHTML += `<td>${link.bw} Hz</td>`;
            tbody.innerHTML += `<td>${link.symbolrate} sym/s</td>`;
            tbody.innerHTML += `<td>${link.pol}</td>`;
            tbody.innerHTML += `<td>${link.modulation}</td>`;
            tbody.innerHTML += `<td>${link.isGlobal ? "Global" : "Not global (check location notes)"}</td>`;
            tbody.innerHTML += `<td>${link.locationNotes}</td>`;
            tbody.innerHTML += `<td>${link.notes}</td></tr>`;
        });
        
        table.appendChild(tbody);

        div.appendChild(table);

        elem.appendChild(div);
    }
}


let sh = document.getElementById("sh");
let input = document.getElementById("in");
let output = document.getElementById("out");
let run = document.getElementById("run");

let hidden = false;

input.value = `{
    "aweersat": {
        "norad": 12345,
        "status": "active",
        "inOrbit": true, 
        "lastEdited": 1773795129, 
        "notes": "This is a test satellite used for testing the JSON format.", 
        "downlinks": [
            {
                "status": "active",
                "protocol": "LRPT", 
                "frequency": 137620000, 
                "bw": 134000,
                "symbolrate": 9600, 
                "pol": "H",
                "modulation": "OQPSK", 
                "isGlobal": false, 
                "locationNotes": "Kiruna (Sweden); Redu (Belgium)",
                "notes": "This is the main downlink, active since launch."
            }
        ],
        "uplinks": [
            {
                "status": "planned",
                "modulation": "BPSK",
                "frequency": 145900000,
                "pol": "H",
                "notes": "This is a planned uplink, not active yet."
            }
        ]
    }
}`

sh.onclick = () => {
    hidden = !hidden;

    input.style.display = hidden ? "none" : "block";
    sh.innerText = hidden ? "Show input box" : "Hide input box";
}


run.onclick = () => {
    let sat = new Satellite(input.value);
    
    sat.render(output);
}

