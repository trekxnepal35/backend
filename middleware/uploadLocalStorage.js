// import multer from "multer";
// import path from "path";
// import { fileURLToPath } from "url";


// // ------------------------------------
// // Get current directory
// // ------------------------------------

// const __filename =
//   fileURLToPath(import.meta.url);

// const __dirname =
//   path.dirname(__filename);


// // ------------------------------------
// // Upload folder
// // ------------------------------------

// const uploadFolder = path.join(
//   __dirname,
//   "..",
//   "uploads"
// );


// // ------------------------------------
// // Storage
// // ------------------------------------

// const storage = multer.diskStorage({

//   destination: function (
//     req,
//     file,
//     cb
//   ) {

//     cb(null, uploadFolder);

//   },


//   filename: function (
//     req,
//     file,
//     cb
//   ) {

//     const uniqueName =
//       Date.now() +
//       "-" +
//       Math.round(
//         Math.random() * 1000000000
//       );

//     const extension =
//       path.extname(
//         file.originalname
//       );

//     cb(
//       null,
//       uniqueName + extension
//     );

//   },

// });


// // ------------------------------------
// // Upload configuration
// // ------------------------------------

// const upload = multer({

//   storage: storage,

//   limits: {
//     fileSize: 2 * 1024 * 1024,
//   },

//   fileFilter: function (
//     req,
//     file,
//     cb
//   ) {

//     if (
//       file.mimetype.startsWith("image/")
//     ) {

//       cb(null, true);

//     } else {

//       cb(
//         new Error(
//           "Only image files are allowed."
//         )
//       );

//     }

//   },

// });


// export default upload;