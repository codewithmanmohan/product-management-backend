import { body, param, validationResult } from "express-validator";
import Product from "../models/Product.js";

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }
  next();
};

export const validateRegister = [
  body("username")
    .trim()
    .isLength({ min: 3 })
    .withMessage("Username must be at least 3 characters long")
    .escape(),

  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email")
    .escape(),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage(
      "Password must contain at least one uppercase letter, one lowercase letter, and one number",
    ),
];

export const validateLogin = [
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email")
    .escape(),

  body("password").notEmpty().withMessage("Password is required").trim(),
];

export const validateProductCreate = [
  body("productName")
    .trim()
    .notEmpty()
    .withMessage("Product name is required")
    .isLength({ max: 120 })
    .withMessage("Product name must be less than 120 characters")
    .escape(),

  body("metaTitle")
    .trim()
    .isLength({ min: 5, max: 60 })
    .withMessage("Meta title must be between 5 and 60 characters")
    .escape(),

  body("productUrl")
    .trim()
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage(
      "Product URL must contain lowercase letters, numbers, and hyphens only",
    )
    .escape(),

  body("price")
    .trim()
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ min: 0 })
    .withMessage("Price must be a valid positive number"),

  body("discountedPrice")
    .optional({ checkFalsy: true })
    .isFloat({ min: 0 })
    .withMessage("Discounted price must be a valid positive number")
    .custom((value, { req }) => {
      if (value === undefined || value === null || value === "") {
        return true;
      }

      const discountedPriceNum = parseFloat(value);
      const priceNum = parseFloat(req.body.price);

      if (isNaN(discountedPriceNum) || isNaN(priceNum)) {
        throw new Error("Invalid price values");
      }

      if (discountedPriceNum >= priceNum) {
        throw new Error(
          `Discounted price (${discountedPriceNum}) must be less than the original price (${priceNum})`,
        );
      }
      return true;
    }),

  body("description")
    .trim()
    .isLength({ min: 20 })
    .withMessage("Description must be at least 20 characters long"),

  body("mainImage").isURL().withMessage("Main image must be a valid URL"),

  body("gallery")
    .isArray({ min: 1 })
    .withMessage("At least one gallery image is required"),

  body("gallery.*.url")
    .notEmpty()
    .withMessage("Each gallery image must have a URL or description"),

  body("category")
    .isIn(["mobile", "electronics", "fashion", "home", "books", "other"])
    .withMessage("Invalid category value"),
];

export const validateProductUpdate = [
  body("productName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Product name cannot be empty"),

  body("metaTitle")
    .optional()
    .trim()
    .isLength({ min: 5, max: 60 })
    .withMessage("Meta title must be between 5 and 60 characters"),

  body("productUrl")
    .optional()
    .trim()
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage(
      "Product URL must contain lowercase letters, numbers, and hyphens only",
    ),

  body("price")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Price cannot be empty")
    .isFloat({ min: 0 })
    .withMessage("Price must be a valid number"),
  body("discountedPrice")
    .optional({ checkFalsy: true })
    .isFloat({ min: 0 })
    .withMessage("Discounted price must be a valid number")
    .custom((value, { req }) => {
      if (value === undefined || value === null || value === "") {
        return true;
      }

      const discountedPriceNum = parseFloat(value);
      const priceNum = parseFloat(req.body.price);

      if (isNaN(discountedPriceNum) || isNaN(priceNum)) {
        throw new Error("Invalid price values");
      }

      if (discountedPriceNum >= priceNum) {
        throw new Error(
          `Discounted price (${discountedPriceNum}) must be less than the original price (${priceNum})`,
        );
      }
      return true;
    }),

  body("description")
    .optional()
    .trim()
    .isLength({ min: 20 })
    .withMessage("Description must be at least 20 characters long"),

  body("gallery")
    .optional()
    .isArray({ min: 1 })
    .withMessage("If provided, at least one gallery image is required"),

  body("gallery.*.url")
    .if(() => true)
    .notEmpty()
    .withMessage("Each gallery image must have a URL or description"),

  body("category")
    .optional()
    .isIn(["mobile", "electronics", "fashion", "home", "books", "other"])
    .withMessage("Invalid category value"),
];

export const validateProductId = [
  param("id").isMongoId().withMessage("Invalid product ID"),
];
