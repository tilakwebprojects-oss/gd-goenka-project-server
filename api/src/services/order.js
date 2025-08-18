const { Types } = require("mongoose");
const Razorpay = require("razorpay")
const Order = require("../models/order");
const { paginationAggregate } = require("../utilities/pagination");
const { clearSearch, getDateWithoutTime, encryptCCAV, decryptCCAV, isValidObjectId } = require("../utilities/Helper");
const cartService = require("../services/cart");
const couponService = require("../services/coupon");
const addressService = require("../services/address");
const userService = require("../services/user");
const ProductModel = require("../models/product")
const orderDetailService = require("../services/orderDetails");
const couponApplied = require("../models/coupon");
// const deliveryModel = require("../models/delivery");
// const walletServices = require("./walletHistory");
// const io = require("socket.io-client");
// const socket = io.connect(process.env.APPLICATION_API_BASE_URL);
const config = require('../config');
const axios = require('axios');
const crypto = require('crypto');
const userModel = require("../models/user");
const ProductColorSizeModel = require("../models/productColorSize");
const OrderStatus = require("../models/orderStatus");
const orderDetail = require("../models/orderDetail");
const pincodeServices = require("./pincode");
const productServices = require("./product");
const CouponDiscount = require("../models/coupon");
// const smsService = require("./sms")
class OrderServices {
	// Order services :
	static async details(_id) {
		const response = { data: {}, status: false };
		try {
			_id = Types.ObjectId(_id);
			response.data = await Order.findOne({
				_id,
			});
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
				userId: query.userId ? Types.ObjectId(query.userId) : "",
				orderId: query.orderId ? { '$regex': new RegExp(query.orderId || ''), $options: 'i' } : '',
				status: query?.status ? query.status : "",
			};

			clearSearch(search);
			if (query?.date) {
				search.createdAt = { $lte: getDateWithoutTime(new Date(query.date)) }
			}
			const $aggregate = [
				{ $match: search },
				{ $sort: { _id: -1 } },
				{
					$lookup: {
						from: "order_details",
						localField: "_id",
						foreignField: "orderId",
						as: "orders",
						pipeline: [
							{
								$lookup: {
									from: "product_colors",
									localField: "productColorId",
									foreignField: "_id",
									as: "productColorDetails",
									pipeline: [
										{
											$project: {
												productId: 1
											}
										}
									]
								},

							},
							{ $unwind: { path: '$productColorDetails', preserveNullAndEmptyArrays: true } },

							{
								$project: {
									price: { $substr: ["$price", 0, -1] },
									productColorDetails: 1,
									quantity: { $substr: ["$quantity", 0, -1] },
									createdAt: {
										$dateToString: { format: "%m-%d-%Y", date: "$createdAt" },
									},
									productColorSizeId: 1,
									productColorId: 1,
									productId: "$productColorDetails.productId"

								},
							},

						],
					},
				},
				{
					$lookup: {
						from: "product_colors",
						localField: "orders.productColorId",
						foreignField: "_id",
						as: "colorDetails",
						pipeline: [
							{
								$project: {
									shadePicture: 1,
									color: 1,
									thumbnailPicture: 1,
									productId: 1
								}
							}
						]
					},
				},
				{
					$lookup: {
						from: "products",
						localField: "colorDetails.productId",
						foreignField: "_id",
						as: "ProductDetails",
						pipeline: [
							{
								$project: {
									name: 1,
									dimensions: 1,
									weight: 1
								}
							}
						]
					},
				},
				{
					$lookup: {
						from: "product_color_sizes",
						localField: "orders.productColorSizeId",
						foreignField: "_id",
						as: "colorSizeDetail",

					},
				},
				{
					$lookup: {
						from: "sizes",
						localField: "colorSizeDetail.cupSizeId",
						foreignField: "cup._id",
						as: "cupSizeDetail",
						pipeline: [
							{
								$project: {
									cup: 1,
									name: 1
								}
							}
						]

					},
				},
				{
					$lookup: {
						from: "users",
						localField: "userId",
						foreignField: "_id",
						as: "userDetails",
						pipeline: [
							{
								$project: {
									name: 1,
									email: 1,
									phone: 1,
									gender: 1
								},
							},
						],
					},
				},
				{ $unwind: { path: '$userDetails', preserveNullAndEmptyArrays: true } },
				{
					$project: {
						orderId: 1,
						priceDetails: 1,
						userDetails: 1,
						status: 1,
						addressDetails: 1,
						orderNote: 1,
						orders: 1,
						createdAt: 1,
						colorDetails: 1,
						paymentMethod: 1,
						cupSizeIds: "$colorSizeDetail.cupSizeId",
						cupSizeDetail: 1,
						ProductDetails: 1,
						deliveryDate: 1
					}
				},
			];
			response = await paginationAggregate(Order, $aggregate, $extra);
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
				userId: query.userId ? Types.ObjectId(query.userId) : "",
				orderId: query.key ? query.key : "",
				status: { $in: ["Confirmed", "Delivered", "Shipped", "Cancelled"] }
			};

			clearSearch(search);
			const $aggregate = [
				{ $match: search },
				{ $sort: { _id: -1 } },
				{
					$lookup: {
						from: 'order-statuses',
						localField: '_id',
						foreignField: 'orderId',
						as: 'orderStatusDetails',
						pipeline: [
							{
								$project: {
									status: 1,
									date: 1
								}
							}
						]
					}
				},
				{
					$lookup: {
						from: 'order_details',
						localField: '_id',
						foreignField: 'orderId',
						as: 'orderDetails',
						pipeline: [
							{
								$lookup: {
									from: "product_colors",
									localField: "productColorId",
									foreignField: "_id",
									as: "productColorDetail",
									pipeline: [
										{
											$project: {
												_id: 0,
												thumbnailPicture: 1,
											},
										},
									],
								}
							},
							{ $unwind: { path: "$productColorDetail", preserveNullAndEmptyArrays: true } },
							{
								$project: {
									// "createdAt": {
									// 	$dateToString: { format: "%m-%d-%Y", date: "$createdAt" },
									// },
									thumbnailPicture: "$productColorDetail.thumbnailPicture"
								},

							}
						]
					}
				},
				{
					$project: {
						orderId: 1,
						status: 1,
						deliveryDate: 1,
						orderDetails: 1,
					},
				},
			];
			response = await paginationAggregate(Order, $aggregate, $extra);
			response.status = true;
			return response;
		} catch (err) {
			throw err;
		}
	}

	static async listOrderHistory(query = {}) {
		const $extra = { page: query.page, limit: query.limit, isAll: query.isAll };
		let response = { data: [], extra: { ...$extra }, status: false };
		try {
			const search = {
				userId: query.userId ? Types.ObjectId(query.userId) : "",
			};
			clearSearch(search);

			const $aggregate = [
				{ $match: search },
				{ $sort: { _id: -1 } },
				{
					$lookup: {
						from: "orderdetails",
						localField: "_id",
						foreignField: "orderId",
						as: "orders",
						pipeline: [
							{
								$project: {
									orderId: 1,
									price: { $substr: ["$price", 0, -1] },
									productId: 1,
									quantity: { $substr: ["$quantity", 0, -1] },
									createdAt: {
										$dateToString: { format: "%m-%d-%Y", date: "$createdAt" },
									},
									heartShapeCost: { $substr: ["$heartShapeCost", 0, -1] },
								},
							},
						],
					},
				},
				{ $unwind: "$orders" },
				{
					$lookup: {
						from: "products",
						localField: "orders.productId",
						foreignField: "_id",
						as: "ProductDetails",
						pipeline: [
							{
								$project: {
									_id: 0,
									thumbImgUrl: "$thumbImgUrl.url",
									imgUrls: 1,
								},
							},
						],
					},
				},
				{ $unwind: "$ProductDetails" },
				{
					$project: {
						status: 1,
						paymentMethod: 1,
						totalAmount: { $substr: ["$totalAmount", 0, -1] },
						createdAt: 1,
						orders: 1,
						// imgUrls: "$ProductDetails.imgUrls",
						imgUrls: {
							$map: {
								input: "$ProductDetails.imgUrls",
								as: "images",
								in: "$$images.url",
							},
						},
						thumbImgUrl: "$ProductDetails.thumbImgUrl",
					},
				},
			];
			response = await paginationAggregate(Order, $aggregate, $extra);
			response.status = true;
			return response;
		} catch (err) {
			throw err;
		}
	}

	static async orderInitiate(data) {
		const response = { data: {}, status: false };
		try {

			const { data: cartPrice } = await cartService.calculateCartPrice({ userId: data.userId, couponCode: data.couponCode })
			const addressDetails = JSON.stringify((await addressService.details(data.addressId))?.data);
			let razorpayOrderCreateData = {};
			let couponDetails = {};

			if (data.paymentMethod === "cod") {
				razorpayOrderCreateData = await this.initRazorpay(cartPrice);
			}
			try {
				if (cartPrice?.discountAmount * 1) {
					couponDetails = (await couponService.details(null, data.code))?.data;
				}
			} catch (err) { }

			const docData = new Order();
			docData.userId = data.userId;
			docData.orderId = razorpayOrderCreateData?.id;// await this.generateNextOrderNumber();
			docData.addressId = data.addressId;
			docData.addressDetails = addressDetails;
			docData.priceDetails = cartPrice;
			docData.couponDetails = couponDetails;
			docData.paymentMethod = data.paymentMethod || 'payment-gateway';
			docData.couponCode = data.couponCode;
			docData.useWallet = data.useWallet;
			docData.orderNote = data.orderNote;
			docData.deliveryDate = (await pincodeServices.getEstimatedDeliveryTime({ code: JSON.parse(addressDetails)?.pinCode }))?.data?.estimatedDeliveryTime

			docData.status = "Initiated";
			await docData.save();

			await orderDetailService.createOrderDetailsBulk({
				userId: data.userId,
				orderId: docData._id,
			});
			response.status = true;
			response.data = await this.getRazorpayDetails({
				userId: data.userId,
				finalPrice: docData.priceDetails.finalPrice,
				orderId: docData.orderId,
				_id: docData._id,
				paymentMethod: docData.paymentMethod
			});

			return response;
		} catch (err) {
			throw err;

		}
	}
	static async returnOrderInitiate(data) {
		const response = { data: {}, status: false };
		try {

			const addressDetails = JSON.stringify((await addressService.details(data.addressId))?.data);
			let razorpayOrderCreateData = {};
			let couponDetails = {};

			const orderData = await Order.findOne({ _id: Types.ObjectId(data.orderId) });
			// if (data.paymentMethod === "cod") {
			// 	razorpayOrderCreateData = await this.initRazorpay(cartPrice);
			// }
			// try {
			// 	if (cartPrice?.discountAmount * 1) {
			// 		couponDetails = (await couponService.details(null, data.code))?.data;
			// 	}
			// } catch (err) { }

			const docData = new Order();
			docData.userId = orderData.userId;
			docData.orderId = orderData._id;// await this.generateNextOrderNumber();
			docData.addressId = data.addressId;
			docData.addressDetails = addressDetails;
			docData.priceDetails = orderData.priceDetails;
			docData.paymentMethod = orderData.paymentMethod
			docData.type = "return-order"
			docData.couponDetails = couponDetails;
			// docData.couponCode = data.couponCode;
			// docData.useWallet = data.useWallet;

			docData.status = "Confirmed"; // change this to 'initiated' once payment logic is final
			await docData.save();

			await orderDetailService.createOrderDetailsBulk({
				userId: data.userId,
				orderId: docData._id,
				orderDetailProductIds: data.orderDetailProductIds,
			});
			response.status = true;
			// response.data = await this.getRazorpayDetails({
			// 	userId: data.userId,
			// 	finalPrice: docData.priceDetails.finalPrice,
			// 	orderId: docData.orderId,
			// 	_id: docData._id,
			// 	paymentMethod: docData.paymentMethod
			// });

			response.data = {
				orderId: docData._id,
				userId: data.userId
			}

			return response;
		} catch (err) {
			throw err;

		}
	}

	static async orderCancel(data) {
		const _id = data._id;
		const response = { data: {}, status: false };
		try {
			const docData = _id ? await Order.findById(_id) : null;
			const paymentMethod = docData.paymentMethod;

			docData.status = "Cancelled"
			// if(paymentMethod === "payment-gateway"){
			// 	const refund = await this.initiateRefund({_id});
			// }
			await docData.save();

			response.status = true;

			return response;
		} catch (err) {
			throw err;
		}
	}

	static async initiateRefund(data) {
		const response = { status: false, refund: 0 };
		try {
			// Fetching the order Data: 
			const docData = await Order.findById(data._id);
			const orderDetailData = await orderDetail.find({ orderId: Types.ObjectId(data._id) });
			// Getting the paymentId, final Price and the orderPlaced Date: 
			const paymentId = docData?.razorpayPaymentId || "0000";
			const finalPrice = docData?.priceDetails?.finalPrice;
			const orderDate = docData?.createdAt;
			// const refundAmt = (Number(docData?.priceDetails?.subTotal) + Number(docData?.priceDetails?.gst)) / orderDetailData.length
			let itemsTotal = 0
			orderDetailData.forEach(v => {
				itemsTotal += v.price
			})
			const razorpay = new Razorpay({
				key_id: process.env.RAZORPAY_KEY_ID,
				key_secret: process.env.RAZORPAY_KEY_SECRET,
			});

			// initiate a refund
			razorpay.payments.refund(paymentId, {
				notes: {
					reason: 'Customer requested a refund',
				},
				"amount": itemsTotal,
				"speed": "optimum",
				"receipt": "Receipt No. 31"
			}, (error, refund) => {
				if (error) {
					throw error;
				}
				response.status = true;
				response.refund = refund
				return response;
			});

		} catch (error) {
			throw error;
		}
	}
	static async adminOrderSave(data) {
		const _id = data._id;
		const response = { data: {}, status: false };
		try {
			const userData = await userModel.findOne({ _id: data?.userDetails?._id })
			const docData = _id ? await Order.findById(_id) : await Order.find({ orderId: Types.ObjectId(_id) });
			// if (data?.status === "Delivered" && docData.status !=="Delivered") {
			// 	await smsService.send("order-delivered", { phone: userData.phone })
			// }
			if (data?.status) {
				docData.status = data?.status;
			}
			if (docData.status !== "Delivered") {
				docData.deliveryDate = data.deliveryDate;
			}

			if (data?.status === "Delivered") {
				// Then Check if the user have any referredBy Field in it's doc:
				// if (userData?._id && userData?.referedBy) {
				// 	const referredUserDetails = await userModel.findOne({ _id: userData?.referedBy });
				// 	// Then Add the balance to the walletHistory: 
				// 	await walletServices.save({
				// 		userId: referredUserDetails?._id,
				// 		amount: userData?.referringAmount
				// 	})

				// }
				const orderStatus = await OrderStatus.create({
					orderId: _id,
					status: "Delivered"
				});

				await orderStatus.save();

				if (docData?.type === "return-order") {
					// then initiate refund:
					this.initiateRefund()
				}
			}

			// docData.status = data?.status ? data?.status : docData?.status;
			// docData.deliveryBoyId = data?.deliveryBoyId ? data?.deliveryBoyId : docData?.deliveryBoyId;

			await docData.save();
			response.data = docData;
			response.status = true;

			return response;
		} catch (err) {
			throw err;
		}
	}

	static async orderSuccess(data) {
		const response = { data: {}, status: false };

		try {
			const userCart = await cartService.cartListForFront({ userId: data.userId });
			userCart.data.forEach(async (item) => {
				await ProductColorSizeModel.updateOne({
					"_id": item.
						productColorSizeId
				}, { $inc: { "inventory": -item.quantity } })
			});

			const docData = await Order.findById(data._id);
			// docData.razorpayPaymentId = data.razorpayPaymentId;
			// docData.razorpayOrderId = data.razorpayOrderId;
			// docData.razorpaySignature = data.razorpaySignature;
			docData.status = "Confirmed";

			await docData.save();

			if (docData.paymentMethod === "payment-gateway") {
				// const razorpay = new Razorpay({
				// 	key_id: process.env.RAZORPAY_KEY_ID,
				// 	key_secret: process.env.RAZORPAY_KEY_SECRET,
				// });
				// razorpay.payments.capture(data.razorpayPaymentId, docData.priceDetails?.finalPrice * 100
				// 	, (error, payment) => {
				// 		if (error) {
				// 			throw new Error;
				// 		}
				// 	})
			}
			// try {
			// 	if (docData && docData.couponDetails && docData.couponDetails._id) {
			// 		await couponApplied.insertMany([
			// 			{
			// 				couponId: docData.couponDetails._id,
			// 				code: docData.couponDetails.code,
			// 				userId: docData.userId,
			// 				earnedPrice: docData.priceDetails.couponDiscountPrice
			// 			}
			// 		]);
			// 	}
			// } catch (error) {
			// }
			await CouponDiscount.updateOne({ code: docData?.couponCode }, { $inc: { "noOfUses": -1, "totalTimesCouponUsed": 1 } })
			try {
				const myCart = (await cartService.cartListForFront({ userId: docData.userId }))?.data;
				for (const item of myCart) {
					await productServices.changeBestSellingIndex({ _id: item?.productId });
				}

				await cartService.deleteByUser(docData.userId);
			} catch (err) {
			}

			// try {
			// 	await walletServices.save({ userId: docData.userId, amount: docData.priceDetails.usedWalletBalance * -1, type: "order-use" });
			// } catch (err) {
			// }


			response.data = docData;
			response.status = true;
			try {
				// await smsService.send("order-success-admin",{});
				const { data } = await userService.userData(docData.userId);
				// await smsService.send("order-success", { phone: data.phone });
			} catch (error) {

			}
			// try {
			// 	socket.emit("order-creation", { msg: "New Order Created." })
			// } catch (error) {
			// }
			return response;
		} catch (err) {
			throw err;
		}
	}

	static async getCartProducts(userId) {
		const response = { data: {}, status: false };
		try {
			const docData = await cartService.list(userId);
			response.status = true;
			response.data = docData;
			return response;
		} catch (err) {
			throw err;
		}
	}

	static async isCODAvailable(data) {
		const response = { data: { isEligible: false }, status: false };
		try {
			const canHaveCOD = await Order.find({ userId: Types.ObjectId(data.userId), status: "Cancelled", paymentMethod: "cod" })
			const COD = await cartService.cartListForFront({ userId: Types.ObjectId(data.userId) });
			const withoutCOD = COD?.data.find(v => !v?.productPaymentMethods?.includes("COD"));
			if (canHaveCOD.length === 0 && !withoutCOD) {
				// If length is zero than user can apply for COD else only online-payment option is available for user.
				response.data = { isEligible: true };

			}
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
				await Order.deleteMany({ $or: [{ _id: { $in: ids } }] });
			} else if (typeof ids === "string") {
				await Order.deleteOne({ _id: ids });
				response.id = ids;
			}
			response.status = true;
			response.id = ids;

			return response;
		} catch (error) {
			throw error;
		}
	}

	static async getRazorpayDetails(data) {
		const userDetails = (await userService.userData(data.userId))?.data;
		const res = {
			key: process.env.RAZORPAY_KEY_ID,
			amount: data.finalPrice * 100,
			currency: process.env.CURRENCY,
			name: process.env.APP_NAME,
			paymentMethod: data.paymentMethod,
			image: process.env.APP_LOGO_URL,
			order_id: data.orderId,
			_id: data._id,
			prefill: {
				name: userDetails?.name,
				email: userDetails?.email,
				contact: userDetails?.phone
			},
			name: process.env.APP_NAME,
		};

		return res;
	}

	static async initRazorpay(data) {
		try {
			const instance = new Razorpay({
				key_id: process.env.RAZORPAY_KEY_ID,
				key_secret: process.env.RAZORPAY_KEY_SECRET,
			});

			const options = {
				amount: data.finalPrice * 100,
				currency: process.env.CURRENCY,
			};


			const order = await instance.orders.create(options);

			if (order) {
				return order;
			} else {
				throw new Error("Payment gateway error!");
			}
		} catch (error) {
			throw new Error("Payment gateway error!" + error);
		}
	}

	static async initPhonepay(dt) {
		try {
			const data = {
				merchantId: process.env.PHONEPAY_MERCHANTID,
				merchantTransactionId: dt.orderId,
				merchantUserId: dt.userId,
				amount: Math.round(dt.amount * 100),
				redirectUrl: config.phonepayCallBackUrl,
				redirectMode: 'POST',
				callbackUrl: config.phonepayCallBackUrl,
				mobileNumber: dt.phone,
				paymentInstrument: {
					type: 'PAY_PAGE'
				}
			};
			const encodedData = Buffer.from(JSON.stringify(data)).toString('base64');
			const finalXHeader = crypto.createHash('sha256').update(encodedData + '/pg/v1/pay' + process.env.PHONEPAY_SALTKEY).digest('hex') + '###' + process.env.PHONEPAY_SALTINDEX;
			let response = {};
			if (dt.getpaymentUrl) {
				response = await axios.post(
					process.env.PHONEPAY_BASEURL + 'pay',
					{ request: encodedData },
					{
						headers: {
							'Content-Type': 'application/json',
							'X-VERIFY': finalXHeader
						}
					}
				);

			}
			return { ...response.data, encodedData, finalXHeader };
		} catch (error) {
			throw error;
		}
	}

	static async orderSuccessPhonepay(data) {
		const response = { data: {}, status: false };
		try {

			const docData = isValidObjectId(data.merchantOrderId) ? await Order.findById(data.merchantOrderId) : await Order.findById(data.transactionId);
			docData.status = "Confirmed";
			docData.paymentDetails = JSON.stringify(data);

			await docData.save();
			const userCart = await cartService.cartListForFront({ userId: docData.userId });
			userCart.data.forEach(async (item) => {
				await ProductModel.updateOne({ "variants._id": item.productVariantId }, { $inc: { "variants.$.inventory": -item.quantity } })
			});
			await cartService.deleteByUser(docData.userId);
			if (docData.paymentMethod === "payment-gateway" && data.code === "PAYMENT_SUCCESS" && data.amount) {
				try {
					if (docData && docData.couponDetails && docData.couponDetails._id) {
						await couponApplied.insertMany([
							{
								couponId: docData.couponDetails._id,
								code: docData.couponDetails.code,
								userId: docData.userId,
								earnedPrice: docData.priceDetails.couponDiscountPrice
							}
						]);
					}
				} catch (error) {
				}

				try {
					await cartService.deleteByUser(docData.userId);
				} catch (err) { }

				try {
					await walletServices.save({ userId: docData.userId, amount: docData.priceDetails.usedWalletBalance * -1, type: "order-use" });
				} catch (err) {
				}


				response.data = docData;
				response.status = true;

				try {
					// smsService.send("order-success-admin",{});
					const { data } = await userService.userData(docData.userId);
					// smsService.send("order-success", { phone: data.phone });
				} catch (error) {

				}

				// try {
				// 	socket.emit("order-creation", { msg: "New Order Created." })
				// } catch (error) {
				// }
			} else {
				throw new Error("Payment failed");
			}
			return response;
		} catch (err) {
			throw err;
		}
	}

	static async orderSuccessRazorpay(data) {
		const response = { data: {}, status: false };

		try {

			const docData = await Order.findById(data._id);

			docData.razorpayPaymentId = data.razorpayPaymentId;
			docData.razorpayOrderId = data.razorpayOrderId;
			docData.razorpaySignature = data.razorpaySignature;
			docData.status = "Confirmed";

			await docData.save();

			try {
				await cartService.deleteByUser(docData.userId);
			} catch (err) { }

			try {
				// const cartProduct = (await cartService.list({ userId: data.userId, type: data.type }))?.data
				// cartProduct.forEach(async (item) => {
				// 	await ProductVarientModel.updateOne({ _id: item?.productVariantId }, { $inc: { inventory: -item.quantity } })
				// });
			} catch (err) { }


			try {
				await cartService.deleteByUser({ userId: data.userId, type: data.type });
			} catch (err) { }


			response.data = docData;
			response.status = true;

			return response;
		} catch (err) {
			throw err;
		}
	}
	static async handler(req, res) {
		if (req.method === 'POST') {
			const data = req.body;
			fetch(`${server}/v1/paymentVerification/verifyCCavenue`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(data),
			})
				.then((response) => response.json())
				.then((data) => {
					res.status(200).json({ message: 'Payment received' });
				})
				.catch((error) => {
					console.error('Error:', error);
					res.status(500).json({ error: 'Internal Server Error' });
				});
			res.status(200).json({ message: 'Payment received' });
		} else {
			res.status(405).json({ message: 'Method Not Allowed' });
		}
	}


	static async generateNextOrderNumber() {
		const latestOrder = await Order.findOne({}, {}, { sort: { orderId: -1 } });

		let startingNumber = 10000;
		if (latestOrder?._id || !latestOrder?.orderId) {
			if (latestOrder?.orderId) {
				const latestCRZNumber = parseInt(latestOrder.orderId);
				startingNumber = latestCRZNumber + 1;
			}
		}
		return startingNumber;
	}

}

module.exports = OrderServices;
