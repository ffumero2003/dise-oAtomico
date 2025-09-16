const XLSX = require("xlsx");
const fs = require("fs");


const buf = fs.readFileSync("/sample.xls");
const workbook = XLSX.read(buf, { type: "buffer" });

// Convert to JSON
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const data = XLSX.utils.sheet_to_json(sheet);

fs.writeFileSync("sample.json", JSON.stringify(data, null, 2));
