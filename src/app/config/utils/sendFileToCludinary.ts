import { v2 as cloudinary } from 'cloudinary';
import config from '..';
import multer from "multer"
import fs from "fs"

    cloudinary.config({ 
        cloud_name: config.cloudinary_cloud_name, 
        api_key: config.cloudinary_api_key, 
        api_secret: config.cloudinary_api_secret
    });
    
     export const sendFileToCludinary = (fileName: string, path: string, type: string) => {
        return new Promise((resolved, reject) => {
         cloudinary.uploader.upload( path, { public_id: fileName, resource_type: type == "image" ? "image" : "raw" },
            function(error, result) {
                if (error) reject(error)
                resolved(result)

              fs.unlink(path, (err => {
                if (err) console.log(err);
                else console.log("File Is Deleted");
              }));

            }
        )
    })
}


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, process.cwd() + "/uploads")
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9)
      cb(null, file.fieldname + "-" + uniqueSuffix)
    }
  })
  
  export const upload = multer({ storage: storage })