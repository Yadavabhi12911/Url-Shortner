import express from 'express';
import { createLink, getLinks, getLinkStats, deleteLink } from '../controllers/link.controller.js';

const router = express.Router();

router.route('/').post(createLink).get(getLinks);
router.route('/:code').get(getLinkStats).delete(deleteLink);

export default router;
