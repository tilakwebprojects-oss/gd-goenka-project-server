const { Schema, model } = require("mongoose");

const propertySchema = new Schema({
  title: {
    type: String,
  },
  slug: {
    type: String,
  },
  cascaderTypeIds: [
    [{
      type: Schema.Types.ObjectId,
      ref: "types"
    }]
  ],
  typeIds: [
    {
      type: Schema.Types.ObjectId,
      ref: "types"
    }
  ],
  location: {
    type: String,
  },
  stateId:
  {
    type: Schema.Types.ObjectId,
    ref: "state"
  }
  ,
  cityId:
  {
    type: Schema.Types.ObjectId,
    ref: "city"
  }
  ,
  brandIds: [{
    type: Schema.Types.ObjectId,
    ref: "trustBrand"
  }],
  price: {
    type: String,
  },
  area: {
    type: String,
  },
  size: {
    type: String,
  },
  logo: {
    type: String,
  },
  propertyDetail: {
    type: String,
  },
  featureProperty: {
    type: Boolean,
  },
  propertyDescription: {
    type: String,
  },
  keyFeature: {
    type: Array,
  },
  propertyFeatureDetail: {
    type: Array,
  },
  residenceHighlightHeading: {
    type: String,
  },
  residenceHighlightImage: {
    type: String,
  },
  residenceHighlightDetail: {
    type: String,
  },
  residenceHighlightPoints: {
    type: Array,
  },
  amenitiesHeading: {
    type: String,
  },
  amentiesDetail: {
    type: String,
  },
  amentiesIds: [
    {
      type: Schema.Types.ObjectId,
      ref: "amenities",
    },
  ],
  gallaryHeading: {
    type: String,
  },
  gallaryDetail: {
    type: String,
  },
  gallaryDescription: {
    type: Array,
  },
  recidenceHeading: {
    type: String,
  },
  residenceDetail: {
    type: Array,
  },
  contactHeading: {
    type: String,
  },
  contactDescription: {
    type: String,
  },
  broucherHeading: {
    type: String,
  },
  broucherDescription: {
    type: String,
  },
  priceHeading: {
    type: String,
  },
  priceDescription: {
    type: String,
  },
  priceDetail: {
    type: Array,
  },
  locationHeading: {
    type: String,
  },
  locationDetail: {
    type: String,
  },
  locationImage: {
    type: String,
  },
  locationPoints: {
    type: Array,
  },
  faqIds: [
    {
      type: Schema.Types.ObjectId,
      ref: "faqs",
    },
  ],
  videoHeading: {
    type: String,
  },
  videoDescription: {
    type: String,
  },
  video: {
    type: String,
  },
  developerId: {
    type: Schema.Types.ObjectId,
    ref: "developers",
  },
  similarPropertyHeading: {
    type: String,
  },
  propertyIds: [
    {
      type: Schema.Types.ObjectId,
      ref: "properties",
    },
  ],

  blogIds: [
    {
      type: Schema.Types.ObjectId,
      ref: "blogs",
    },
  ],

  blogHeading: {
    type: String,
  },
  metaTitle: {
    type: String,
  },
  metaDescription: {
    type: String,
  },

  featureImage: [
    {
      type: String,
    },
  ],
  thumbnailImage: {
    type: String,
  },

  status: {
    type: Boolean,
    default: true,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
});
propertySchema.pre('save', function (next) {
  const doc = this;
  if (!doc.isModified('cascaderTypeIds')) {
    return next();
  }
  try {
    if (doc?.cascaderTypeIds) {
      const flattenedIds = doc.cascaderTypeIds?.reduce((acc, innerArray) => {
        innerArray.forEach(id => {
          acc.add(id.toString());
        });
        return acc;
      }, new Set());
      const uniqueIds = Array.from(flattenedIds);
      doc.typeIds = uniqueIds;
    }
    return next();
  } catch (error) {
    return next(error)
  }
});
const propertyModel = model("property", propertySchema);
module.exports = propertyModel;
