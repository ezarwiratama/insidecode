import { Router } from "express";
import { asyncHandler } from "../middleware/error";
import { getHealth } from "../controllers/healthController";
import {
  getProjectBySlug,
  getProjects,
} from "../controllers/projectController";
import { getServices } from "../controllers/serviceController";
import { getFaqs } from "../controllers/faqController";
import { createInquiry } from "../controllers/inquiryController";

export const apiRouter = Router();

apiRouter.get("/health", asyncHandler(getHealth));
apiRouter.get("/projects", asyncHandler(getProjects));
apiRouter.get("/projects/:slug", asyncHandler(getProjectBySlug));
apiRouter.get("/services", asyncHandler(getServices));
apiRouter.get("/faqs", asyncHandler(getFaqs));
apiRouter.post("/inquiries", asyncHandler(createInquiry));
