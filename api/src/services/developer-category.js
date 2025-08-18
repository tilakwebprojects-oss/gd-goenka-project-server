const { Types } = require("mongoose");
const developerCategoryModel = require("../models/developer-category");
const developerModel = require("../models/developer")
const { paginationAggregate } = require("../utilities/pagination");
const { clearSearch } = require("../utilities/Helper");

class careerCategoryService {
  // Author service :
  static async details(slug) {
    const response = { data: {}, status: false, };
    try {
      // _id = Types.ObjectId(_id);
      const aggregate = [
        {$match: {slug: slug}},
        {
            $lookup: {
                from: "properties",
                localField: "propertyId",
                foreignField: "_id",
                as: "propertyDetails",
                pipeline: [
                    {
                        $project: {
                            title: 1,
                            price:1,
                            slug:1,
                            thumbnailImage:1,
                            loacation:1,
                            area:1,
                            size:1,
                            featureProperty:1,
                        },
                    },
                ]
            },
        },
        // { $unwind: { path: "$propertyDetails", preserveNullAndEmptyArrays: true } },
        
        ]
      response.data = (await developerModel.aggregate([...aggregate]))?.[0]
      // .populate({ path: 'jobids', match: { slug : data.slug } });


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
        name: query.key
          ? { $regex: new RegExp(query.key || ""), $options: "i" }
          : "",
        isDeleted: false,
      };

      clearSearch(search);

      const $aggregate = [
        { $match: search },
        { $sort: { _id: -1 } },
        {
          $lookup: {
            from: "developers",
            localField: "developerId",
            foreignField: "_id",
            as: "developerDetails",
            pipeline: [
              {
                $project: {
                  featureImage: 1,
                  slug:1,
                  heading: 1,
                  image: 1,
                  description: 1,
                },
              },
            ],
          },
        },
        {
          $project: {
            title: 1,
            developerId: 1,
            developerDetails: 1,
          },
        },
      ];
      response = await paginationAggregate(
        developerCategoryModel,
        $aggregate,
        $extra
      );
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
        ? await developerCategoryModel.findById(_id)
        : new developerCategoryModel();

      docData.title = data.title;
      docData.developerId = data.developerId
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
        await developerCategoryModel.updateMany(
          { $or: [{ _id: { $in: ids } }] },
          { isDeleted: true }
        );
      } else if (typeof ids === "string") {
        await developerCategoryModel.updateOne({ _id: ids }, { isDeleted: true });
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

module.exports = careerCategoryService;
