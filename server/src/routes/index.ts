import { Router } from "express";
import { asyncHandler } from "../middleware/error";
import { getHealth } from "../controllers/healthController";
import { getProjects } from "../controllers/projectController";
import { getServices } from "../controllers/serviceController";
import { createInquiry } from "../controllers/inquiryController";

export const apiRouter = Router();

apiRouter.get("/health", asyncHandler(getHealth));
apiRouter.get("/projects", asyncHandler(getProjects));
apiRouter.get("/services", asyncHandler(getServices));
apiRouter.post("/inquiries", asyncHandler(createInquiry));
