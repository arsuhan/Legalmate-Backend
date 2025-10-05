import express from "express"
import USER_ROLE from "../../constants/userRole"
import { LawyerController } from "./lawyer.controller"
import auth from "../../middleWear/auth"
import validateRequest from "../../utils/ValidateRequest"
import { LawyerValidations } from "./lawyer.validation"
import { upload } from "../../utils/sendFileToCludinary"

const router = express.Router()

router.get("/", LawyerController.getAllLawyers)
router.get("/:id", auth(USER_ROLE.admin), LawyerController.getSingleLawyer)


router.post(
    "/upload-image",
    auth(USER_ROLE.lawyer),
    upload.single("file"),
    LawyerController.uploadLawyerImage
)


// router.post(
//     "/basic",
//     auth(USER_ROLE.lawyer, USER_ROLE.admin),
//     validateRequest(LawyerValidations.updateBasicProfileShema),
//     LawyerController.addLawyerProfile  
// )


// router.post(
//     "/license",
//     auth(USER_ROLE.lawyer),
//     validateRequest(LawyerValidations.licenseSchema),
//     LawyerController.addLawyerLicense 
// );


// router.post(
//     "/document",
//     auth(USER_ROLE.lawyer),
//     upload.array("files"),
//     LawyerController.addLawyerDocument 
// );


// router.delete(
//     "/delete-document",
//     auth(USER_ROLE.lawyer),
//     validateRequest(LawyerValidations.deleteDocumentSchema),
//     LawyerController.deleteLawyerDocument 
// );


// router.post(
//     "/education",
//     auth(USER_ROLE.lawyer),
//     validateRequest(LawyerValidations.educationSchema),
//     LawyerController.addLawyerEducation
// );


// router.delete(
//     "/delete-education",
//     auth(USER_ROLE.lawyer),
//     validateRequest(LawyerValidations.deleteEducationSchema),
//     LawyerController.deleteLawyerEducation 
// );


// router.post(
//     "/experience",
//     auth(USER_ROLE.lawyer),
//     validateRequest(LawyerValidations.experienceSchema),
//     LawyerController.addLawyerExperience 
// );


// router.delete(
//     "/delete-experience",
//     auth(USER_ROLE.lawyer),
//     validateRequest(LawyerValidations.deleteExperienceSchema),
//     LawyerController.deleteLawyerExperience 
// );


// router.patch(
//     "/status",
//     auth(USER_ROLE.admin),
//     validateRequest(LawyerValidations.statusSchema),
//     LawyerController.updateLawyerStatus 
// );


// router.delete(
//     "/delete",
//     auth(USER_ROLE.admin),
//     LawyerController.deleteLawyer 
// );


// router.patch("/education", LawyerController.updateAttorneyEducation)
// router.patch("/experience", LawyerController.updateAttorneyExperience)
// router.patch("/license", LawyerController.updateAttorneyLicense)
// router.patch("/documents", LawyerController.updateAttorneyDocuments)


export const LawyerRouter = router