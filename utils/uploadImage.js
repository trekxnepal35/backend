import cloudinary from "../config/cloudinary.js";

const uploadImage = (fileBuffer, folder = "nutrition-app") => {

    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: folder
            },

            (error, result) => {

                if (error) {
                    console.error("CLOUDINARY ERROR:", error);
                    reject(error);
                    return;
                }

                console.log("CLOUDINARY RESULT:", result);

                resolve(result);
            }
        );

        stream.end(fileBuffer);
    });
};

export default uploadImage;