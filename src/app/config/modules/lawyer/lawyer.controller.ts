import { catchAsync } from "../../utils/CatchAsync"
import sendResponse from "../../utils/SendResponse"
import httpStatus from "http-status"
import { LawyerServices } from "./lawyer.service"
import { Request, Response } from "express"




const uploadLawyerImage = catchAsync(async (req: Request, res: Response) => {
            
    const result = await LawyerServices.uploadImageIntoDB( req.user, req.file);
    sendResponse(res, {
        statusacode: httpStatus.OK,
        success: true,
        message: "Image upload successfully.!",
        data: result
    });
    
});


const getAllLawyers = catchAsync(async (req: Request, res: Response) => { 
            
    const result = await LawyerServices.getAllLawyersFromDB()
        sendResponse(res, {
            statusacode: httpStatus.OK,
            success: true,
            message: "Lawyers retived successed.!",
            data: result
    })        
})


const getSingleLawyer = catchAsync(async (req: Request, res: Response) => { 
    const { id } = req.params;
            
    const result = await LawyerServices.getSingleLawyersFromDB(id)
    sendResponse(res, {
        statusacode: httpStatus.OK,
        success: true,
        message: "Lawyer data retived successed",
         data: result
    })
    
})


// const addLawyerProfile = catchAsync(async (req: Request, res: Response) => {      
//     const result = await LawyerServices.addLawyerProfileInDB(
//         req.user.userId,
//         req.body
//     );
//     sendResponse(res, {
//         statusacode: httpStatus.OK,
//         success: true,
//         message: "Lawyer profile update successed",
//          data: result
//     });
    
// });


// const addLawyerLicense = catchAsync(async (req: Request, res: Response) => { 
            
//     const result = await LawyerServices.addLawyerLicenseInDB(
//         req.user.userId,
//         req.body

//     );
//     sendResponse(res, {
//         statusacode: httpStatus.OK,
//         success: true,
//         message: "Lawyer license added successed",
//          data: result
//     })
    
// })


const addLawyerDocument = catchAsync(async (req: Request, res: Response) => {      
    const result = await LawyerServices.addLawyerDocumentInDB(
        req.user.userId,
        req.files
    );
    sendResponse(res, {
        statusacode: httpStatus.OK,
        success: true,
        message: "Lawyer documenr deleted successed",
         data: result
    });  
});



// const deleteLawyerDocument = catchAsync(async (req: Request, res: Response) => {      
//     const result = await LawyerServices.deleteLawyerDocumentInDB(
//         req.user.userId,
//         req.body.document
//     );
//     sendResponse(res, {
//         statusacode: httpStatus.OK,
//         success: true,
//         message: "Lawyer documenr deleted successed",
//          data: result
//     });  
// });



// const addLawyerEducation = catchAsync(async (req: Request, res: Response) => {      
//     const result = await LawyerServices.addLawyerEducationInDB(
//         req.user.userId,
//         req.body
//     );
//     sendResponse(res, {
//         statusacode: httpStatus.OK,
//         success: true,
//         message: "Lawyer educatin added successed",
//          data: result
//     });
    
// });



// const deleteLawyerEducation = catchAsync(async (req: Request, res: Response) => {      
//     const result = await LawyerServices.deleteLawyerEducationInDB(
//         req.user.userId,
//         req.body
//     );
//     sendResponse(res, {
//         statusacode: httpStatus.OK,
//         success: true,
//         message: "Lawyer education deleted successed",
//          data: result
//     });
    
// });



// const addLawyerExperience = catchAsync(async (req: Request, res: Response) => {      
//     const result = await LawyerServices.addLawyerExperienceInDB(
//         req.user.userId,
//         req.body
//     );
//     sendResponse(res, {
//         statusacode: httpStatus.OK,
//         success: true,
//         message: "Lawyer experience added successed",
//          data: result
//     });
    
// });



// const deleteLawyerExperience = catchAsync(async (req: Request, res: Response) => {      
//     const result = await LawyerServices.deleteLawyerExperienceInDB(
//         req.user.userId,
//         req.body
//     );
//     sendResponse(res, {
//         statusacode: httpStatus.OK,
//         success: true,
//         message: "Lawyer experience delete successed",
//          data: result
//     });
    
// });



// const updateLawyerStatus = catchAsync(async (req: Request, res: Response) => {      
//     const result = await LawyerServices.updateLawyerStatusInDB(
//         req.user.userId,
//         req.body.status
//     );
//     sendResponse(res, {
//         statusacode: httpStatus.OK,
//         success: true,
//         message: "Lawyer status update successed",
//          data: result
//     });
    
// });



// const deleteLawyer = catchAsync(async (req: Request, res: Response) => {      
//     const result = await LawyerServices.deleteLawyerInDB(
//         req.user.userId
//     );
//     sendResponse(res, {
//         statusacode: httpStatus.OK,
//         success: true,
//         message: "Lawyer delete successed",
//          data: result
//     });
    
// });



export const LawyerController = {
    uploadLawyerImage,
    getAllLawyers,
    getSingleLawyer,
    // addLawyerProfile,
    // addLawyerLicense,
    // addLawyerDocument,
    // deleteLawyerDocument,
    // addLawyerEducation,
    // deleteLawyerEducation,
    // addLawyerExperience,
    // deleteLawyerExperience,
    // updateLawyerStatus,
    // deleteLawyer
}