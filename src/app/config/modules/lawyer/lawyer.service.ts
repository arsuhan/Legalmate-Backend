import { JwtPayload } from "jsonwebtoken";
import httpStatus from "http-status";
import ApiError from "../../utils/AppError";
import { sendFileToCludinary } from "../../utils/sendFileToCludinary";
import { Lawyer } from "./lawyer.model";
import { TEducation, TExperience, TLawyer, TLicense } from "./lawyer.interface";
// import { User } from "../user/user.model";



// Helper function
const checkLawyerStatus = async (id: string) => {
   const lawyer = await Lawyer.findOne({ user: id });
   if (!lawyer) throw new ApiError(httpStatus.NOT_FOUND, "Lawyer not found");
   if (lawyer.isDeleted || lawyer.status === "rejected") {
      throw new ApiError( 
         httpStatus.BAD_REQUEST, 
         "Cannot perform action on deleted or rejected lawter");   
   }
   return lawyer;
   
};


const uploadImageIntoDB = async (userData: JwtPayload, file: any) => {
   const lawyer = await Lawyer.findOne({ user: userData.userId })
   if (!lawyer) throw new ApiError(404, "Not found.!"); 

   if (file) {
      const fileName =`${lawyer.name}-${Date.now()}`
      const { secure_url } = await sendFileToCludinary(fileName, file.path, "image") as { secure_url: string} 
      
      const result = await Lawyer.findOneAndUpdate(
         { user: userData.userId },
         { profileImage: secure_url },
         { new: true}
      )
      return result
   } 
   else throw new ApiError(httpStatus.BAD_GATEWAY, "Please providade an image first.!"); 
   // const uploadLawyerImageIntoDB = async( userData: any, file: any) => {
   //    const user = await User.findById(userData.userId)
   //    if (!user) {
   //       throw new ApiError(404, "Lawyer not found.!"); 
   //    }
      
   //    console.log(file);
   //    if (file) {
   //       const imageName =`${user.name}-${Date.now()}`
   //       const cloudinary_response = await sendFileToCludinary(imageName, file?.path) 
   //    } 
   // }
};


const getAllLawyersFromDB = async () => { 
   return await Lawyer.find({ isDeleted: false })
 };


const getSingleLawyersFromDB = async (id: string) => { 
   const lawyer = await Lawyer.findById(id).populate("user");
   if (!lawyer) throw new ApiError(httpStatus.NOT_FOUND, "Lawyer not found");
   return lawyer
   
 }


 const addLawyerProfileInDB = async (id: string, payload: Partial<TLawyer>) => { 
   console.log(id);
   await checkLawyerStatus(id);
   const result = await Lawyer.findOneAndUpdate({ user: id }, payload, {
      new: true,
   }) 
   return result
   
 };


 const addLawyerLicenseInDB = async (id: string, data: TLicense) => { 
   await checkLawyerStatus(id);
   const result = await Lawyer.findOneAndUpdate(
      { user: id },
      { $push: { license: data } },  //set
      { new: true }

   ) ;
   return result
   
 }


//..............TODO.............


const addLawyerDocumentInDB = async (id: string, files: Express.Multer.File[]) => {
   await checkLawyerStatus(id);

   const lawyer = await Lawyer.findOne({ user: id })
   if (!lawyer) throw new ApiError(404, "Not found.!");


   if (!files || files.length === 0) {
      throw new ApiError(httpStatus.BAD_GATEWAY, "Please provided at least one file.!");
      
   } 
   let uploadedUrls : string[] = []

   for (const file of files) {
      const fileName =`${lawyer.name}-${Date.now()}`
      const { secure_url } = await sendFileToCludinary(fileName, file.path, "raw") as { secure_url: string}
      uploadedUrls.push(secure_url)     
   }
    
      
      const result = await Lawyer.findOneAndUpdate(
         { user: id },
         { $push: { documents: {$each: uploadedUrls } } },
         { new: true}
      )
      return result
     
}


const deleteLawyerDocumentInDB = async (id: string, document: string) => { 
   await checkLawyerStatus(id);
   const result = await Lawyer.findOneAndUpdate(
      { user: id },
      { $pull: { documents: document } },
      { new: true }

   ) ;
   return result
   
 }


 const addLawyerEducationInDB = async (id: string, data: TEducation) => { 
   await checkLawyerStatus(id);
   const result = await Lawyer.findOneAndUpdate(
      { user: id },
      { $set: { education: data } },
      { new: true }

   ) ;
   return result
   
 }


  const deletedLawyerEducationInDB = async (id: string, data: TEducation) => { 
   await checkLawyerStatus(id);
   const result = await Lawyer.findOneAndUpdate(
      { user: id },
      { $pull: { education: data } },
      { new: true }

   ) ;
   return result
   
 }


   const addLawyerExperienceInDB = async (id: string, data: TExperience) => { 
   await checkLawyerStatus(id);
   const result = await Lawyer.findOneAndUpdate(
      { user: id },
      { $push: { experience: data } },  //set
      { new: true }

   ) ;
   return result
   
 }


  const deleteLawyerExperienceInDB = async (id: string, data: TExperience) => { 
   await checkLawyerStatus(id);
   const result = await Lawyer.findOneAndUpdate(
      { user: id },
      { $pull: { experience: data } },
      { new: true }

   ) ;
   return result
   
 }


  const updateLawyerStatusInDB = async (id: string, status: string) => { 
   // await checkLawyerStatus(id);
   console.log(id, status);
   if (status === "approved") {
      await Lawyer.findOneAndUpdate(
         { user: id },
         { $set: { status: status, isVerified: true } },
         { new: true }
      );
      
   }
   const result = await Lawyer.findOneAndUpdate(
         { user: id },
         { $set: { status: status, isVerified: false } },
         { new: true }

   ) ;
   return result
   
 };

 const deleteLawyerInDB = async (id: string) => {
   // await checkLawyerStatus(id);
   const result = await Lawyer.findOneAndUpdate(
         { user: id },
         { $set: { isDeleted: true, status: "rejected", isVerified: false } },
         { new: true }

   ) ;
   return result

 }



 export const LawyerServices = {
     
    checkLawyerStatus,
    uploadImageIntoDB,
    getAllLawyersFromDB,
    getSingleLawyersFromDB,
    addLawyerProfileInDB,
    addLawyerLicenseInDB,
    addLawyerDocumentInDB,
    deleteLawyerDocumentInDB,
    addLawyerEducationInDB,
    deletedLawyerEducationInDB,
    addLawyerExperienceInDB,
    deleteLawyerExperienceInDB,
    updateLawyerStatusInDB,
    deleteLawyerInDB
 }