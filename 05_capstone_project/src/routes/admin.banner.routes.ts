
import {Router} from 'express';
import { authenticate } from '../middlewares/auth.middleware';
import { requireAdmin } from '../middlewares/admin.middleware';
import { uploadSingleBannerImage } from '../middlewares/banner.middleware';
import { createAdminBannerService, fetchAdminBanners } from '../services/admin.banner.services';

export const adminBannerRouter = Router();

adminBannerRouter.use(authenticate, requireAdmin);

adminBannerRouter.post("/", uploadSingleBannerImage, async(req, res, next) => {
    try {
        const banner = await createAdminBannerService(req.file);

        res.status(201).json({
            success: true,
            data: {banner}
        })
    } catch (error) {
        next(error);
    }
});

adminBannerRouter.get("/", async(req, res, next) => {
    try {
        const banner = await fetchAdminBanners();

        res.status(200).json({
            success: true,
            message: 'Banners fetched successfully!',
            data: {
                banner
            }
        })
    } catch (error) {
        next(error)
    }
});