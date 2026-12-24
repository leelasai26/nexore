
const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    instructor: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true
    },

    thumbnail: {
      type: String,
      default: ""
    },

    rating: {
      type: Number,
      default: 0
    },

    lessons: [
      {
        title: String,
        videoUrl: String,
        duration: String
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
