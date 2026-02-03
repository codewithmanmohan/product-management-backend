import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    metaTitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },

    productUrl: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    discountedPrice: {
      type: Number,
      min: 0,
      validate: {
        validator: function (value) {
          if (value == null || value === undefined) return true;

          const priceValue = this.get("price") || this.price;

          if (!priceValue) return true;

          return value < priceValue;
        },
        message: function (props) {
          return `Discounted price (${props.value}) must be less than the original price (${this.get("price") || this.price})`;
        },
      },
    },

    description: {
      type: String,
      required: true,
      minlength: 20,
    },

    mainImage: {
      type: String,
      required: true,
    },

    gallery: [
      {
        url: {
          type: String,
          required: true,
        },
        alt: String,
      },
    ],

    category: {
      type: String,
      enum: ["mobile", "electronics", "fashion", "home", "books", "other"],
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "inactive", "draft"],
      default: "draft",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

productSchema.virtual("finalPrice").get(function () {
  return this.discountedPrice ?? this.price;
});

export default mongoose.model("Product", productSchema);
