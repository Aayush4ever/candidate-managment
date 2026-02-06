const pool = require("../config/db");

/**
 * GET all candidates
 */
exports.getAllCandidates = async (req, res, next) => {
  try {
    const result = await pool.query(
      "SELECT * FROM candidates ORDER BY created_at DESC"
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

/**
 * GET candidate by ID
 */
exports.getCandidateById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM candidates WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

/**
 * CREATE candidate
 */
exports.createCandidate = async (req, res, next) => {
  try {
    const {
      name,
      age,
      email,
      phone,
      skills,
      experience,
      applied_position,
      status,
    } = req.body;

    if (!name || !age || !email) {
      return res.status(400).json({
        message: "Name, age, and email are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO candidates 
       (name, age, email, phone, skills, experience, applied_position, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       RETURNING *`,
      [
        name,
        age,
        email,
        phone,
        skills,
        experience,
        applied_position,
        status || "Applied",
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

/**
 * UPDATE candidate
 */
exports.updateCandidate = async (req, res, next) => {
  try {
    const { id } = req.params;

    const allowedFields = [
        "name",
        "age",
        "email",
        "phone",
        "skills",
        "experience",
        "applied_position",
        "status",
      ];
      
      const fields = Object.keys(req.body).filter((field) =>
        allowedFields.includes(field)
      );
          if (fields.length === 0) {
      return res.status(400).json({ message: "No fields to update" });
    }

    const updates = fields
      .map((field, index) => `${field} = $${index + 1}`)
      .join(", ");

    const values = Object.values(req.body);

    const query = `
      UPDATE candidates
      SET ${updates}
      WHERE id = $${values.length + 1}
      RETURNING *
    `;

    const result = await pool.query(query, [...values, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE candidate
 */
exports.deleteCandidate = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM candidates WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    res.json({ message: "Candidate deleted successfully" });
  } catch (err) {
    next(err);
  }
};
