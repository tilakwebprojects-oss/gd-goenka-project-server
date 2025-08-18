const { Types } = require("mongoose");
const courseCategoryModel = require("../models/course-category");
const { paginationAggregate } = require("../utilities/pagination");
const { clearSearch } = require("../utilities/Helper");

class Service {
  // Author service :
  static async details(data) {
    const response = { data: {}, status: false, };
    try {
      // _id = Types.ObjectId(_id);
      response.data = await courseCategoryModel.findOne({
        slug: data,
        isDeleted: false,
      })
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
        title: query.key
          ? { $regex: new RegExp(query.key || ""), $options: "i" }
          : "",
        isDeleted: false,
      };

      clearSearch(search);

      const $aggregate = [
        { $match: search },
        { $sort: { index: 1 } },
        {
          $project: {
            title: 1,
            color: 1,
            index: 1,
            categoryimage: 1,

          },
        },
      ];
      response = await paginationAggregate(
        courseCategoryModel,
        $aggregate,
        $extra
      );
      response.status = true;
      return response;
    } catch (err) {
      throw err;
    }
  }


  static async lisFront(query = {}) {
    const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
    let response = { data: [], extra: { ...$extra }, status: false };

    try {
      const search = {
        _id: query._id ? Types.ObjectId(query._id) : "",
        title: query.key
          ? { $regex: new RegExp(query.key || ""), $options: "i" }
          : "",
        isDeleted: false,
      };

      clearSearch(search);

      const $aggregate = [
        { $match: search },
        { $sort: { index: 1 } },
        {
          $lookup: {
            from: "courses", // Name of the courses collection
            localField: "_id", // Field in courseCategoryModel
            foreignField: "categoryIds", // Field in courseModel
            as: "courseDetail", // Output array of matched courses
            pipeline: [
              { $match: {isDeleted : false, status : true} },
              {
                $project: {
                  name: 1, // Include only the 'name' field
                  slug: 1,
                  thumnailImage: 1,
                  sortDescription: 1,
                  courseDuration: 1,
                  courseEligibility: 1,
                  rating: 1,
                  academicsLogo: 1,
                  academicsLogoTwo: 1,

                },
              },
            ]
          },
        },
        {
          $project: {
            title: 1,
            color: 1,
            categoryimage: 1,
            index: 1,
            courseDetail: 1

          },
        },
      ];
      response = await paginationAggregate(
        courseCategoryModel,
        $aggregate,
        $extra
      );
    
      console.log(response,"aaaaaaaaaaaaaaa")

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
        ? await courseCategoryModel.findById(_id)
        : new courseCategoryModel();

      docData.title = data.title;
      docData.color = data.color;
      docData.categoryimage = data.categoryimage;
      docData.index = data.index,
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
        await courseCategoryModel.updateMany(
          { $or: [{ _id: { $in: ids } }] },
          { isDeleted: true }
        );
      } else if (typeof ids === "string") {
        await courseCategoryModel.updateOne({ _id: ids }, { isDeleted: true });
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

module.exports = Service;
