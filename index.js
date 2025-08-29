// index.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
 
// ===DETAILS ====
const FULL_NAME = "shreya_saha";                 // lowercase with underscores
const DOB_DDMMYYYY = "02072004";                 // ddmmyyyy format
const EMAIL = "shreya.saha2022@vitstudent.ac.in";
const ROLL = "22BCI0281";
// ======================

function isNumericStr(s) {
  return typeof s === "string" && /^[0-9]+$/.test(s);
}
function isAlphaStr(s) {
  return typeof s === "string" && /^[A-Za-z]+$/.test(s);
}
function alternatingCapsReverseConcat(chars) {
  const rev = chars.slice().reverse();
  return rev.map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase())).join("");
}

app.post("/bfhl", (req, res) => {
  try {
    const data = Array.isArray(req.body?.data) ? req.body.data : [];

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];
    const allAlphaChars = [];
    let sum = 0;

    for (const item of data) {
      const s = String(item);

      if (isNumericStr(s)) {
        const n = parseInt(s, 10);
        sum += n;
        (n % 2 === 0 ? even_numbers : odd_numbers).push(s); // numbers as strings
      } else if (isAlphaStr(s)) {
        alphabets.push(s.toUpperCase());
        for (const ch of s) allAlphaChars.push(ch);
      } else {
        special_characters.push(s);
        for (const ch of s) if (/[A-Za-z]/.test(ch)) allAlphaChars.push(ch);
      }
    }

    return res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB_DDMMYYYY}`, // e.g., shreya_saha_02072004
      email: EMAIL,
      roll_number: ROLL,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),
      concat_string: alternatingCapsReverseConcat(allAlphaChars),
    });
  } catch {
    return res.status(200).json({
      is_success: false,
      user_id: `${FULL_NAME}_${DOB_DDMMYYYY}`,
      error: "Bad request / processing error",
    });
  }
});

app.get("/", (_req, res) => res.send("BFHL API up"));

