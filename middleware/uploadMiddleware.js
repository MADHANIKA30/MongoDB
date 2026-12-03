import multer from "multer";
const storage = multer.memoryStorage();

const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
    fileFilter: (req, file, cb) => {
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Invalid file type. Only JPEG, PNG, and GIF are allowed."));
        }
    },
});

export const uploadSingleFile = (req, res, next) => {
    upload.single("file")(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            return res.status(400).json({  
                error:
                    err.code === "LIMIT_FILE_SIZE"
                        ? "File size exceeds the limit of 5MB."
                        : err.message,
            });
        }

        if (err) {
            return res.status(400).json({ error: err.message });
        }

        next();
    });
};

export default upload;