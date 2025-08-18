const { Types } = require('mongoose');
const applicationModel = require('../models/application');
const { paginationAggregate } = require('../utilities/pagination');
const { clearSearch } = require("../utilities/Helper");

module.exports = class Application {

	static async details(type) {
		const response = { data: {}, status: false };
		try {
			response.data = (await applicationModel.findOne({
				type: type
			}))?.toObject();
			if (type === "contactus" && response.data != undefined) {
				response.data = { ...response.data, data: JSON.parse(response.data.data) }
			}
			response.status = true;
			return response;
		} catch (err) {
			throw err;
		}
	}

	static async list(type) {
		try {
			const response = { data: '', status: false };
			response.data = type === 'contactus' ? JSON.parse((await applicationModel.findOne({ type }))) : type ? (await applicationModel.findOne({ type })).data : await applicationModel.find({}, { data: 1, type: 1, _id: 0 });
			response.status = true;

			return response;
		} catch (e) {
			throw e;
		}
	}
	static async listAdmin(query = {}) {
		const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
		let response = { data: [], extra: { ...$extra }, status: false };
		try {
			const search = {
				_id: query._id ? Types.ObjectId(query._id) : '',
				type: { '$regex': new RegExp(query.key || ''), $options: 'i' },
				isDeleted: false
			};

			clearSearch(search);

			let $aggregate = [
				{ $match: search },
				{ $sort: { _id: -1 } },
			];

			response = await paginationAggregate(applicationModel, $aggregate, $extra);
			response.status = true;
			return response;
		} catch (err) {
			throw err;
		}
	}

	static async save(data) {
		const response = { data: {}, status: false };

		try {
			const docData = await applicationModel.findOne({ type: data.type }) || new applicationModel();
			docData.data = data.data;
			docData.type = data.type;

			await docData.save();

			response.data = docData;
			response.status = true;

			return response;
		} catch (err) {
			throw err;
		}
	}
}