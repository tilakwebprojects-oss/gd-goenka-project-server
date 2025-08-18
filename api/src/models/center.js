const mongoose = require("mongoose");
const modelSchema = new mongoose.Schema(
    {
        stateId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "state"
        },
        cityId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "city"
        },
        banner: {
            type: Array,
        },
        name: {
            type: String,
        },
        slug: {
            type: String,
        },

        description: {
            type: String,
        },
        thumnailImage: {
            type: String,
        },

       
        aboutDescription: {
            type: String,
        },

        address: {
            type: String,
        },
        latitude: {
            type: Number,
        },
          // New fields
      nowOpen: {
        type: Boolean,
        default: false,
      },
      openShortly: {
        type: Boolean,
        default: false,
      },
      comingSoon: {
        type: Boolean,
        default: false,
      },

        longitude: {
            type: Number,
        },

        location: {
            type: String
        },
        

        isDeleted: {
            type: Boolean,
            default: false
        }
    }, { timestamps: false });


const centerModel = mongoose.model('center', modelSchema);
module.exports = centerModel;