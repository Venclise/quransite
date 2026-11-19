import mongoose, { models, Schema } from "mongoose";
import slugify from "slugify";

const CourseSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    slug: { type: String, unique: true, index: true },
    price: {
        type: Number,
        required: true,
    },
    time: {
        type: Number,
        required: true,
    },
    image: {
        type: [String],
        required: true,
    }
}, { timestamps: true });



CourseSchema.pre('save', async function () {

    if (!this.isModified('title') && this.slug) {
        return;
    }

    let baseSlug = slugify(this.title, {
        lower: true,     
        strict: true,    
        remove: /[*+~.()'"!:@]/g,
    });

    let uniqueSlug = baseSlug;
    let counter = 1;

   
    while (await mongoose.models.Course.findOne({ slug: uniqueSlug, _id: { $ne: this._id } })) {
        uniqueSlug = `${baseSlug}-${counter}`;
        counter++;
    }

    this.slug = uniqueSlug;
});

export const Course = models.Course || mongoose.model("Course", CourseSchema);