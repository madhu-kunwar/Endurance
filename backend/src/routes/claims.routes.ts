import { Router } from 'express';
import * as claimsController from '../controllers/claims.controller';
import { requireAuth } from '../middleware/auth.middleware';
import multer from 'multer';
import path from 'path';

const uploadDir = path.resolve(__dirname, '../../uploads');
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + file.originalname;
    cb(null, unique);
  },
});

const upload = multer({ storage });

const router = Router();

router.get('/', requireAuth, claimsController.listClaims);
router.post('/', requireAuth, claimsController.createClaim);
router.get('/:id', requireAuth, claimsController.getClaim);
router.post('/:id/submit', requireAuth, claimsController.submitClaim);
router.post('/:id/files', requireAuth, upload.single('file'), claimsController.uploadFile);

export default router;
