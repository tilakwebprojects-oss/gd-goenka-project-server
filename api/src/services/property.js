const { Types } = require("mongoose");
const propertyModel = require("../models/property");
const { paginationAggregate } = require("../utilities/pagination");
const { clearSearch } = require("../utilities/Helper");

class propertyService {
  // Author service :
  static async details(slug) {
    const response = { data: {}, status: false };
    try {
      // _id = Types.ObjectId(_id);

      const aggregate = [
        { $match: { slug: slug } },
        {
          $lookup: {
            from: "amenities",
            localField: "amentiesIds",
            foreignField: "_id",
            as: "amenitiesDetails",
          },
        },
        {
          $lookup: {
            from: "faqs",
            localField: "faqIds",
            foreignField: "_id",
            as: "faqsDetails",
          },
        },
        {
          $lookup: {
            from: "developers",
            localField: "developerId",
            foreignField: "_id",
            as: "developerDetails",
          },
        },
        {
          $unwind: {
            path: "$developerDetails",
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $lookup: {
            from: "properties",
            localField: "propertyIds",
            foreignField: "_id",
            as: "propertyDetails",
          },
        },
        {
          $lookup: {
            from: "blogs",
            localField: "blogIds",
            foreignField: "_id",
            as: "blogDetails",
          },
        },
      ];
      response.data = (await propertyModel.aggregate([...aggregate]))?.[0];

      response.status = true;
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async list(query = {}) {
    const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
    let response = { data: [], extra: { ...$extra }, status: false };
    try {
      const search = {
        _id: query._id ? Types.ObjectId(query._id) : "",
        title: query.key
          ? { $regex: new RegExp(query.key || ""), $options: "i" }
          : "",
        isDeleted: false,
        typeIds: query.typeId ? Array.isArray(query.typeId) ? { $in: query.typeId.map(x => Types.ObjectId(x)) } : { $in: [Types.ObjectId(query.typeId)] } : '',
        stateId: query.stateId ? Array.isArray(query.stateId) ? { $in: query.stateId.map(x => Types.ObjectId(x)) } : { $in: [Types.ObjectId(query.stateId)] } : '',
        cityId: query.cityId ? Array.isArray(query.cityId) ? { $in: query.cityId.map(x => Types.ObjectId(x)) } : { $in: [Types.ObjectId(query.cityId)] } : '',
        brandIds: query.brandId ? Array.isArray(query.brandId) ? { $in: query.brandId.map(x => Types.ObjectId(x)) } : { $in: [Types.ObjectId(query.brandId)] } : '',
        featureProperty : query.getFeaturedProperties ? true : ''
      };

      clearSearch(search);
      const $aggregate = [
        { $match: search },
        { $sort: { _id: -1 } },
        {
          $lookup: {
            from: "types",
            localField: "typeIds",
            foreignField: "_id",
            as: "typeDetails",
          },
        },
        {
          $lookup: {
            from: "amenities",
            localField: "amentiesIds",
            foreignField: "_id",
            as: "amenitiesDetails",
          },
        },
        {
          $lookup: {
            from: "faqs",
            localField: "faqIds",
            foreignField: "_id",
            as: "faqsDetails",
          },
        },
        {
          $lookup: {
            from: "developers",
            localField: "developerId",
            foreignField: "_id",
            as: "developerDetails",
          },
        },
        {
          $lookup: {
            from: "properties",
            localField: "propertyIds",
            foreignField: "_id",
            as: "propertyDetails",
          },
        },
        {
          $lookup: {
            from: "blogs",
            localField: "blogIds",
            foreignField: "_id",
            as: "blogDetails",
          },
        },
        {
          $project: {
            title: 1,
            slug: 1,
            cascaderTypeIds: 1,
            location: 1,
            stateId: 1,
            cityId: 1,
            price: 1,
            area: 1,
            logo: 1,
            size: 1,
            propertyDetail: 1,
            featureProperty: 1,
            propertyDescription: 1,
            keyFeature: 1,
            propertyFeatureDetail: 1,
            residenceHighlightHeading: 1,
            residenceHighlightImage: 1,
            residenceHighlightDetail: 1,
            residenceHighlightPoints: 1,
            amenitiesHeading: 1,
            amentiesDetail: 1,
            amentiesIds: 1,
            gallaryHeading: 1,
            gallaryDetail: 1,
            gallaryDescription: 1,
            recidenceHeading: 1,
            residenceDetail: 1,
            priceHeading: 1,
            priceDescription: 1,
            priceDetail: 1,
            locationHeading: 1,
            locationDetail: 1,
            locationImage: 1,
            locationPoints: 1,
            faqIds: 1,
            videoHeading: 1,
            videoDescription: 1,
            video: 1,
            developerId: 1,
            propertyIds: 1,
            typeDetails: 1,
            contactHeading: 1,
            contactDescription: 1,
            broucherHeading: 1,
            broucherDescription: 1,
            amenitiesDetails: 1,
            faqsDetails: 1,
            developerDetails: 1,
            propertyDetails: 1,
            similarPropertyHeading: 1,
            blogDetails: 1,
            blogHeading: 1,
            blogIds: 1,
            featureImage: 1,
            thumbnailImage: 1,
            brandIds: 1,
            metaDescription:1,
            metaTitle:1
          },
        },
      ];
      response = await paginationAggregate(propertyModel, $aggregate, $extra);
      response.status = true;
      return response;
    } catch (err) {
      throw err;
    }
  }
  static async stateWiseCount(query = {}) {
    const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
    let response = { data: [], extra: { ...$extra }, status: false };

    try {
      const search = {
        _id: query._id ? Types.ObjectId(query._id) : "",
        name: query.key
          ? { $regex: new RegExp(query.key || ""), $options: "i" }
          : "",
        isDeleted: false,
        typeIds: query.typeId ? Array.isArray(query.typeId) ? { $in: query.typeId.map(x => Types.ObjectId(x)) } : { $in: [Types.ObjectId(query.typeId)] } : '',
      };

      clearSearch(search);

      const $aggregate = [
        { $match: search },
        { $sort: { _id: -1 } },
        {
          $group: {
            _id: "$stateId",
            count: { $sum: 1 }
          }
        },
        {
          $lookup: {
            from: "states",
            localField: "_id",
            foreignField: "_id",
            as: "info",
            pipeline: [
              {
                $project: {
                  _id: 0,
                  __v: 0,
                  createdAt: 0,
                  isDeleted: 0,
                  updatedAt: 0
                }
              }
            ]
          }
        },
        {
          $unwind: { path: "$info", preserveNullAndEmptyArrays: true } // Unwind the stateInfo array
        }

      ];
      const topStates = await paginationAggregate(propertyModel, $aggregate, $extra);

      // const $aggregateCity = [
      //   { $match: search },
      //   { $sort: { _id: -1 } },
      //   {
      //     $group: {
      //       _id: "$cityId",
      //       count: { $sum: 1 }
      //     }
      //   },
      //   {
      //     $lookup: {
      //       from: "cities",
      //       localField: "_id",
      //       foreignField: "_id",
      //       as: "info",
      //       pipeline: [
      //         {
      //           $project: {
      //             _id: 0,
      //             __v: 0,
      //             createdAt: 0,
      //             isDeleted: 0,
      //             updatedAt: 0
      //           }
      //         }
      //       ]
      //     }
      //   },
      //   {
      //     $unwind: { path: "$info", preserveNullAndEmptyArrays: true }
      //   }
      // ];
      // const topCities = await paginationAggregate(propertyModel, $aggregateCity, $extra);

      // topStates.data.sort((a, b) => b.count - a.count);
      // // topCities.data.sort((a, b) => b.count - a.count);
      response.data = [...topStates.data]
      response.status = true;
      return response;
    } catch (err) {
      throw err;
    }
  }

  static async save(data) {
    const _id = data._id;
    const response = { data: {}, status: false };
    try {
      const docData = _id
        ? await propertyModel.findById(_id)
        : new propertyModel();

      docData.brandIds = data.brandIds;
      docData.title = data.title;
      docData.slug = data.slug;
      docData.cascaderTypeIds = data.cascaderTypeIds;
      docData.location = data.location;
      docData.stateId = data.stateId;
      docData.cityId = data.cityId;
      docData.price = data.price;
      docData.area = data.area;
      docData.logo = data.logo;
      docData.size = data.size;
      docData.propertyDetail = data.propertyDetail;
      docData.featureProperty = data.featureProperty;
      docData.propertyDescription = data.propertyDescription;
      docData.keyFeature = data.keyFeature;
      docData.propertyFeatureDetail = data.propertyFeatureDetail;
      docData.residenceHighlightHeading = data.residenceHighlightHeading;
      docData.residenceHighlightImage = data.residenceHighlightImage;
      docData.residenceHighlightDetail = data.residenceHighlightDetail;
      docData.residenceHighlightPoints = data.residenceHighlightPoints;
      docData.amenitiesHeading = data.amenitiesHeading;
      docData.amentiesDetail = data.amentiesDetail;
      docData.amentiesIds = data.amentiesIds;
      docData.gallaryHeading = data.gallaryHeading;
      docData.gallaryDetail = data.gallaryDetail;
      docData.gallaryDescription = data.gallaryDescription;
      docData.recidenceHeading = data.recidenceHeading;
      docData.residenceDetail = data.residenceDetail;
      docData.priceHeading = data.priceHeading;
      docData.priceDescription = data.priceDescription;
      docData.priceDetail = data.priceDetail;
      docData.contactHeading = data.contactHeading;
      docData.contactDescription = data.contactDescription;
      docData.broucherHeading = data.broucherHeading;
      docData.broucherDescription = data.broucherDescription;
      docData.locationHeading = data.locationHeading;
      docData.locationDetail = data.locationDetail;
      docData.locationImage = data.locationImage;
      docData.locationPoints = data.locationPoints;
      docData.faqIds = data.faqIds;
      docData.videoHeading = data.videoHeading;
      docData.videoDescription = data.videoDescription;
      docData.video = data.video;
      docData.developerId = data.developerId;
      docData.propertyIds = data.propertyIds;
      docData.blogIds = data.blogIds;
      docData.blogHeading = data.blogHeading;
      docData.similarPropertyHeading = data.similarPropertyHeading;
      docData.featureImage = data.featureImage;
      docData.thumbnailImage = data.thumbnailImage;
      docData.metaDescription = data.metaDescription;
      docData.metaTitle = data.metaTitle;

      docData.status = data.status || docData.status;

      await docData.save();

      response.data = docData;
      response.status = true;
      return response;
    } catch (err) {
      throw err;
    }
  }

  static async delete(ids) {
    const response = { status: false, ids: [] };
    try {
      if (Array.isArray(ids)) {
        await propertyModel.updateMany(
          { $or: [{ _id: { $in: ids } }] },
          { isDeleted: true }
        );
      } else if (typeof ids === "string") {
        await propertyModel.updateOne({ _id: ids }, { isDeleted: true });
        response.id = ids;
      }
      response.status = true;
      response.id = ids;

      return response;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = propertyService;
