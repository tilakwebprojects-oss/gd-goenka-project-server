const { Types } = require("mongoose");
const coupon = require("../models/coupon");
const { paginationAggregate } = require("../utilities/pagination");
const { clearSearch, getDateWithoutTime } = require("../utilities/Helper");
const CartService = require("./cart");
const _ = require("lodash");

class couponServices {
	static async save(data) {
		const _id = data._id;
		const response = { data: {}, status: false };
		try {
			const docData = _id ? await coupon.findById(_id) : new coupon();

			docData.userIds = data.userIds;
			docData.excludedUserIds = data.excludedUserIds;
			docData.categoryIds = data.categoryIds;
			docData.productIds = data.productIds;
			docData.excludedProductIds = data.excludedProductIds;
			docData.title = data.title;
			docData.code = data.code;
			docData.forFirstPurchase = data.forFirstPurchase ? data.forFirstPurchase : false;
			docData.description = data.description;
			docData.expiryDate = data.expiryDate;
			docData.maxDiscountValue = data.maxDiscountValue;
			docData.minimunOrderPrice = data.minimunOrderPrice;
			docData.discountValue = data.discountValue;
			docData.discountType = data.discountType;
			docData.hideForUser = data.hideForUser;
			docData.noOfUses = data.noOfUses;
			docData.status = data.status;

			await docData.save();
			response.data = docData;
			response.status = true;
			return response;
		} catch (err) {
			throw err;
		}
	}

	static async getFinalPrice(data) {
		const response = { data: {}, status: false };
		try {
			const cartPrice = (await CartService.calculateCartPrice({ userId: data.userId }))?.data;
			const couponData = await coupon.findOne({ code: data.code, status: true, isDeleted: false });

			if (couponData.discountType === "flat") {
				response.data = {
					...cartPrice,
					couponDiscountPrice: couponData.discountValue?.toFixed(2),
					finalPrice: (cartPrice.finalPrice * 1 - couponData.discountValue * 1)?.toFixed(2),
					isCredit: Boolean(couponData.creditEndDate && new Date(couponData.creditEndDate) >= getDateWithoutTime(new Date()))
				};
			} else {
				response.data = {
					...cartPrice,
					couponDiscountPrice: (cartPrice.finalPrice * 1 * couponData.discountValue / 100)?.toFixed(2),
					finalPrice: (cartPrice.finalPrice * 1 - (cartPrice.finalPrice * 1 * couponData.discountValue / 100) * 1)?.toFixed(2),
					isCredit: Boolean(couponData.creditEndDate && new Date(couponData.creditEndDate) >= getDateWithoutTime(new Date()))
				};
			}
			response.status = true;

			return response;
		} catch (err) {
			throw err;
		}
	}

	static async list(query = {}) {
		const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
		let response = { data: [], extra: { ...$extra }, status: false };

		try {
			const search = {
				_id: query._id ? Types.ObjectId(query._id) : "",
				userId: query.userId ? Types.ObjectId(query.userId) : "",
				// $or: [
				// 	{
				// 		code: { '$regex': new RegExp(query.key || ''), $options: 'i' }
				// 	},
				// 	{
				// 		title: { '$regex': new RegExp(query.key || ''), $options: 'i' }
				// 	},
				// 	{
				// 		description: { '$regex': new RegExp(query.key || ''), $options: 'i' }
				// 	},
				// ],
				status: query.forFront ? true : "",
				isDeleted: false
			};

			clearSearch(search);
			const $aggregate = [
				{ $match: search },
				// { $sort: { priority: -1 } },
				{
					$lookup: {
						from: "users",
						localField: "userIds",
						foreignField: "_id",
						as: "userDetails",
						pipeline: [
							{
								$project: {
									name: 1,
								},
							},
						],
					},
				},
				// { $unwind: "$userDetails" },
				{
					$project: {
						userIds: 1,
						excludedUserIds: 1,
						categoryIds: 1,
						productIds: 1,
						excludedProductIds: 1,
						title: 1,
						code: 1,
						description: 1,
						expiryDate: 1,
						creditEndDate: 1,
						discountValue: 1,
						maxDiscountValue: 1,
						minimunOrderPrice: 1,
						discountType: 1,
						status: 1,
						termAndCondition: 1,
						userDetails: 1,
						forFirstPurchase: 1,
						hideForUser: 1,
						noOfUses: 1,
						totalTimesCouponUsed:1
					},
				},
			];
			response = await paginationAggregate(coupon, $aggregate, $extra);
			response.status = true;
			return response;
		} catch (err) {
			throw err;
		}
	}
	static async listFront(query = {}) {
		const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
		let response = { data: [], extra: { ...$extra }, status: false };
		try {
			const search = {
				$or: [
					{ userIds: Types.ObjectId(query.userId) },
					{ userIds: [] },
				],
				$or: [
					{ noOfUses: { $gt: 0 } },
					{ noOfUses: { $exists: false } },
				],
				code: query.code ? query.code : '',
				status: true,
				hideForUser: false,
				expiryDate: { $gte: getDateWithoutTime(new Date) },
			};
			const searchExclude = {
				$or: [
					{ excludedUserIds: { $nin: [Types.ObjectId(query.userId)] } },
					{ excludedUserIds: [] },
				],
			};

			clearSearch(search);
			clearSearch(searchExclude);

			const $aggregate = [
				{ $match: search },
				{ $match: searchExclude },
				{ $sort: { priopirty: -1 } },
				{
					$project: {
						title: 1,
						code: 1,
						description: 1,
						expiryDate: 1,
						maxDiscountValue: 1,
						minimunOrderPrice: 1,
						discountValue: 1,
						discountType: 1,
						forFirstPurchase: 1,
						excludedProductIds: 1,
						excludedUserIds: 1,
					},
				},
			];
			response = await paginationAggregate(coupon, $aggregate, $extra);
			response.status = true;
			return response;
		} catch (err) {
			throw err;
		}
	}

	static async details(_id, code) {
		const response = { data: {}, status: false };
		try {
			const search = _id ? { _id: Types.ObjectId(_id) } : { code };
			response.data = await coupon.findOne({ ...search });
			response.status = true;
			return response;
		} catch (error) {
			throw error;
		}
	}

	static async delete(ids) {
		const response = { status: false, ids: [] };
		try {
			if (Array.isArray(ids)) {
				await coupon.deleteMany({ $or: [{ _id: { $in: ids } }] });
			} else if (typeof ids === "string") {
				await coupon.deleteOne({ _id: ids });
				response.id = ids;
			}
			response.status = true;
			response.id = ids;

			return response;
		} catch (error) {
			throw error;
		}
	}

	static async calculateDiscountPrice(query, priceObj, cartData) {
		const response = { data: { ...priceObj }, status: false, message: "" };
		try {
			const { data: [couponData] } = (await this.listFront({ userId: query.userId, code: query.couponCode }));//.data?.length > 0 ? true : false;
			let finalPrice = priceObj.finalPrice * 1;
			if (couponData) {

				if (couponData.excludedProductIds) {
					const uniqueCartItems = Array.from(new Set(cartData.map(v => v.productId)));
					const excludedProductIds = couponData.excludedProductIds?.map(v => v.toString());
					const intersectedElements = _.intersection(uniqueCartItems, excludedProductIds);

					if (intersectedElements.length && intersectedElements.length === uniqueCartItems.length) {
						response.message = "This coupon is not available on any product from your cart";
					}
					if (intersectedElements.length) {
						intersectedElements.map(v => {
							finalPrice = finalPrice - cartData.find(vv => vv.productId.toString() == v).productOriginalPrice * 1;
						});
					}
				}


				if (!response.message?.length) {
					if (couponData.minimunOrderPrice && couponData.minimunOrderPrice > priceObj.price) {
						response.message = "Minimum order amount should be " + couponData.minimunOrderPrice;
					} else if (couponData.discountType === 'Flat') {
						if (!couponData.minimunOrderPrice) {
							response.data.couponDiscount = finalPrice >= couponData.discountValue ? couponData.discountValue : finalPrice;
						} else {
							response.data.couponDiscount = couponData.discountValue;
						}
					} else if (couponData.discountType === 'Percent') {
						if (!couponData.minimunOrderPrice) {
							response.data.couponDiscount = ((finalPrice * couponData.discountValue) / 100);
						} else {
							response.data.couponDiscount = ((finalPrice * couponData.discountValue) / 100);
						}
					}

					if (couponData.maxDiscountValue && couponData.maxDiscountValue < response.data.couponDiscount) {
						response.data.couponDiscount = couponData.maxDiscountValue;
					}
				}

			} else {
				response.message = "Coupon is not available";
			}

			response.status = Boolean(response.data.couponDiscount);
			return response;
		} catch (error) {
			throw error
		}
	}
}

module.exports = couponServices;
