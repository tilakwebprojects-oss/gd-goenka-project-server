const { Types } = require("mongoose");
const whishlistModel = require("../models/wishlist");
// const productVariantModel = require("../models/productVariant");
const { clearSearch } = require("../utilities/Helper");
const { paginationAggregate } = require("../utilities/pagination");

class MasterService {
	static async listProductIds(query = {}) {
		const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
		let response = { data: [], extra: { ...$extra }, status: false };
		try {
			const search = {
				userId: query.userId ? Types.ObjectId(query.userId) : "",
			};

			clearSearch(search);
			let $aggregate = [
				{ $match: search },
				{ $sort: { _id: -1 } },
				{
					$project: {
						userId: 1,
						productId: 1
					},
				},

			];

			response = await paginationAggregate(whishlistModel, $aggregate, $extra);
			response.status = true;
			return response;
		} catch (err) {
			throw err;
		}
	}

	static async save(data) {
		const response = { data: {}, status: false };

		try {
			let docData = await whishlistModel.findOne({ productId: Types.ObjectId(data?.productId), userId: Types.ObjectId(data?.userId) }) || new whishlistModel();
			docData.userId = data.userId;
			docData.productId = data.productId;

			await docData.save();

			response.data = docData;
			response.status = true;

			return response;
		} catch (err) {
			throw err;
		}
	}

	static async remove(query) {
		const response = { status: false, ids: [] };
		try {
			const search = {
				userId: query.userId ? Types.ObjectId(query.userId) : "",
				productId: query.productId ? Types.ObjectId(query.productId) : ""
			};

			clearSearch(search);

			await whishlistModel.deleteMany({ ...search });

			response.status = true;

			return response;
		} catch (err) {
			throw err;
		}
	}
}

module.exports = MasterService;