const { Types } = require("mongoose");
const queryModel = require("../models/query");
const { paginationAggregate } = require("../utilities/pagination");
const { clearSearch } = require("../utilities/Helper");

class QueryServices {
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
        { $sort: { createdAt: -1 } },
        {
          $project: {
            name: 1,
            qualification: 1,
            phone: 1,
            courseCategory: 1,
            course: 1,
            state: 1,
            centerName: 1,
            email: 1,
            message: 1,
            companyName: 1,
            landing: 1,
            createdAt : 1,
            type: 1,
          },
        },
      ];
      response = await paginationAggregate(queryModel, $aggregate, $extra);
      response.status = true;
      return response;
    } catch (err) {
      throw err;
    }
  }

  static async save(data) {
    console.log(data, "nameeeeeeeeeee");

    const _id = data._id;
    const response = { data: {}, status: false };
    try {
      const docData = _id ? await queryModel.findById(_id) : new queryModel();
      docData.name = data.name;
      docData.qualification = data.qualification;
      docData.phone = data.phone;
      docData.courseCategory = data.courseCategory;
      docData.course = data.course;
      docData.state = data.state;
      docData.type = data.type;
      docData.email = data.email;
      docData.message = data.message;
      docData.centerName = data.centerName;
      docData.companyName = data.companyName;
      docData.pageUrl = data.pageUrl;
      docData.landing = data.landing;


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
        await queryModel.updateMany(
          { $or: [{ _id: { $in: ids } }] },
          { isDeleted: true }
        );
      } else if (typeof ids === "string") {
        await queryModel.updateOne(
          { _id: Types.ObjectId(ids) },
          { isDeleted: true }
        );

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

module.exports = QueryServices;
