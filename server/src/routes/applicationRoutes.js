import { Router } from 'express'
import {
  createApplication,
  deleteApplication,
  getApplication,
  getApplications,
  getApplicationStats,
  updateApplication,
} from '../controllers/applicationController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

router.use(requireAuth)

router.post('/', createApplication)
router.get('/', getApplications)
router.get('/stats', getApplicationStats)
router.get('/:id', getApplication)
router.put('/:id', updateApplication)
router.delete('/:id', deleteApplication)

export default router
