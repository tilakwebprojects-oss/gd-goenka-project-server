const { Types } = require("mongoose");
const careerModel = require("../models/career-application");
const { paginationAggregate } = require("../utilities/pagination");
const { clearSearch } = require("../utilities/Helper");

class careerService {
  // Author service :
  static async details(data) {
    const response = { data: {}, status: false };
    try {
      // _id = Types.ObjectId(_id);
      response.data = await careerModel.findOne({
        slug: data,
        isDeleted: false,
      })
      // .populate({ path: 'jobids', select: ['-createdAt', '-updatedAt', '-__v', '-status', '-isDeleted'] });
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
          $project: {
            name: 1,
            phone:1,
            email: 1,
            salary: 1,
            qualification: 1,
            position:1,
            resume:1,
          },
        },
      ];
      response = await paginationAggregate(careerModel, $aggregate, $extra);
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
      const docData = _id ? await careerModel.findById(_id) : new careerModel();

      docData.name = data.name;
      docData.phone = data.phone;
      docData.email = data.email;
      docData.salary = data.salary;
      docData.qualification = data.qualification;
      docData.position = data.position;
      docData.resume = data.resume;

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
        await careerModel.updateMany(
          { $or: [{ _id: { $in: ids } }] },
          { isDeleted: true }
        );
      } else if (typeof ids === "string") {
        await careerModel.updateOne({ _id: ids }, { isDeleted: true });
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

module.exports = careerService;
