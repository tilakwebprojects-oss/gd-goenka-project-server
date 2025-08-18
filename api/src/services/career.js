const { Types } = require("mongoose");
const careerModel = require("../models/career");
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
            title: 1,
            slug:1,
            location: 1,
            experience: 1,
            category: 1,
            salary: 1,
            skill:1,
            roll:1,
            hrEmail: 1,
            hrNumber: 1,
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

      docData.title = data.title;
      docData.slug = data.slug;
      docData.location = data.location;
      docData.experience = data.experience;
      docData.category = data.category;
      docData.salary = data.salary;
      docData.roll = data.roll;
      docData.skill = data.skill;
      docData.hrEmail = data.hrEmail;
      docData.hrNumber = data.hrNumber;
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
