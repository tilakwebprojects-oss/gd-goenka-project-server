const { Types } = require("mongoose");
const model = require("../models/Headings");
const { paginationAggregate } = require("../utilities/pagination");
const { clearSearch } = require("../utilities/Helper");

class sectionHeadingService {
  // Author service :

  static async list(query = {}) {
    const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
    let response = { data: [], extra: { ...$extra }, status: false };

    try {
      const search = {
        _id: query._id ? Types.ObjectId(query._id) : "",
        type: query.type ? query.type : '',
        isDeleted: false,
      };

      clearSearch(search);

      const $aggregate = [
        { $match: search },
        { $sort: { _id: -1 } },
      ];
      response = await paginationAggregate(model, $aggregate, $extra);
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
        ? await model.findById(_id)
        : new model();

      docData.type = data.type;
      docData.title = data.title;
      docData.subTitle = data.subTitle;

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
        await model.updateMany(
          { $or: [{ _id: { $in: ids } }] },
          { isDeleted: true }
        );
      } else if (typeof ids === "string") {
        await model.updateOne({ _id: ids }, { isDeleted: true });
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

module.exports = sectionHeadingService;
