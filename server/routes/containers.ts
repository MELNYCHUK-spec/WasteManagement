import { Router } from 'express';
import { pool } from '../db/pool';

const router = Router();

router.get('/', async (_req, res) => {
  const { rows } = await pool.query(
    `SELECT id, name, address, latitude, longitude, capacity_kg, fill_percent,
            status, waste_type, last_collection, last_update
     FROM containers ORDER BY fill_percent DESC`,
  );
  res.json(rows);
});

export default router;
