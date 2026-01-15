import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  image:{
    type: String,
    required: true,
  },
  slug: {
    type: String,
    unique: true,  // Ensures no duplicate slugs
    lowercase: true,
    trim: true,
  },
  },{ 
    timestamps: true //createdAt and updatedAt
}); 

// Pre-save middleware to auto-generate slug
productSchema.pre("validate", async function () {
  if (!this.slug && this.name) {
    const baseSlug = this.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    let slug = baseSlug;
    let count = 1;

    while (await mongoose.model("Product").findOne({ slug })) {
      slug = `${baseSlug}-${count++}`;
    }

    this.slug = slug;
  }
});

const Product = mongoose.model('Product', productSchema);

export default Product;