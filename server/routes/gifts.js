import express from 'express'
import { getGifts, createGift, updateGift, deleteGift} from '../controllers/gifts.js'

const router = express.Router()

// GET /gifts/
router.get('/', getGifts)

// POST /gifts/
router.post('/', createGift)

// DELETE /gifts/:id
router.delete('/:id', deleteGift)

// PATCH /gifts/:id
router.patch('/:id', updateGift)

export default router