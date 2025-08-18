const { Types } = require("mongoose");
const homepageCustomizationModel = require("../models/homepageCustomization");
const offerService = require("./offer");
const categoryService = require("./category");
const productService = require("./product");
const bogoService = require("./BOGO");
const { paginationAggregate } = require("../utilities/pagination");
const { clearSearch, flattenArray } = require("../utilities/Helper");
const ProductService = require("./product");

class homepageCustomizationServices {
	static async save(data) {
		const _id = data._id;
		const response = { data: {}, status: false };
		try {
			const docData = _id ? await homepageCustomizationModel.findById(_id) : new homepageCustomizationModel();

			docData.index = data.index;
			docData.type = data.type;
			docData.banners = data.banners;
			docData.offer1 = data.offer1;
			docData.offer2 = data.offer2;
			docData.offer3 = data.offer3;
			docData.offer4 = data.offer4;
			docData.offer5 = data.offer5;
			docData.offer6 = data.offer6;
			docData.productGroup1 = data.productGroup1;
			docData.productGroup2 = data.productGroup2;
			docData.productGroup3 = data.productGroup3;
			docData.productGroup4 = data.productGroup4;
			docData.productGroup5 = data.productGroup5;
			docData.productGroup6 = data.productGroup6;
			docData.productGroup7 = data.productGroup7;
			docData.productGroup8 = data.productGroup8;
			docData.code = data.code;
			docData.status = data.status;


			await docData.save();

			response.data = docData;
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
				status: query.status == 1 ? true : "",
				code: query.code ? query.code : "",
				$or: [
					{
						type: { '$regex': new RegExp(query.key || ''), $options: 'i' }
					},
				],
				isDeleted: false
			};

			clearSearch(search);
			const $aggregate = [
				{ $match: search },
				{ $sort: { index: 1 } },
				{
					$project: {
						type: 1,
						index: 1,
						banners: 1,
						offer1: 1,
						offer2: 1,
						offer3: 1,
						offer4: 1,
						offer5: 1,
						offer6: 1,
						productGroup2: 1,
						productGroup1: 1,
						productGroup3: 1,
						productGroup4: 1,
						productGroup5: 1,
						productGroup6: 1,
						productGroup7: 1,
						productGroup8: 1,
						status: 1,
						code: 1
					},
				},
			];
			response = await paginationAggregate(homepageCustomizationModel, $aggregate, $extra);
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
				status: true,
				isDeleted: false,
			};

			clearSearch(search);

			const $aggregate = [
				{ $match: search },
				{ $sort: { index: 1 } },
				{
					$project: {
						type: 1,
						banners: 1,
						offer1: 1,
						offer2: 1,
						offer3: 1,
						offer4: 1,
						offer5: 1,
						offer6: 1,
						productGroup1: 1,
						productGroup2: 1,
						productGroup3: 1,
						productGroup4: 1,
						productGroup5: 1,
						productGroup6: 1,
						productGroup7: 1,
						productGroup8: 1,
						code: 1
					}
				},
			];
			let { data: pageData, extra: pageExtra } = await paginationAggregate(homepageCustomizationModel, $aggregate, $extra);

			// for offer [1,3...6]
			pageData.forEach(async (v) => {
				if (v.type === "Offer 1") {
					await this.offerIdsToName("1", pageData);
				}
				else if (v.type === "Offer 2") {
					await this.categoryIdsToName("offer2", "Offer 2", pageData);
				}
				else if (v.type === "Offer 3") {
					await this.offerIdsToName("3", pageData);
				}
				else if (v.type === "Offer 4") {
					await this.offerIdsToName("4", pageData);
				}
				else if (v.type === "Offer 5") {
					await this.offerIdsToName("5", pageData);
				}
				else if (v.type === "Product Group 3") {
					await this.categoryIdsToName("productGroup3", "Product Group 3", pageData);
				}
				else if (v.type === "Product Group 4") {
					await this.categoryIdsToName("productGroup4", "Product Group 4", pageData);
				}
			})

			// for offer 6 -> product carasoul : 
			const productIds = flattenArray(pageData.map(v => {
				if (v.type === "Offer 6") {
					return v.offer6?.productsIds?.map(vv => vv.toString());
				}
			}));
			if (productIds && Array.isArray(productIds) && productIds.length) {
				const { data: productList } = await productService.listFront({ _id: productIds, isAll: 1 });
				pageData.forEach(v => {
					if (v.type === "Offer 6") {
						const arr = [];
						productList.forEach(prod => {
							const eachProd = {
								name: prod?.name,
								slug: prod?.slug,
								_id: prod?._id,
							};
							if (productIds?.includes(prod._id.toString())) {
								prod.productColors?.forEach(variant => {
									if (variant.isDefault) {
										eachProd.originalPrice = variant?.originalPrice;
										eachProd.price = variant?.price;
										eachProd.thumbnailPicture = variant?.thumbnailPicture;
									}
								})
							}

							arr.push(eachProd)
						})

						v.offer6.productsData = arr;
						delete v.offer6.productsIds;
					}
				})
			}
			// for productGroup5 -> product carasoul : 
			const productGrp5Ids = flattenArray(pageData.map(v => {
				if (v.type === "Product Group 5") {
					return v.productGroup5?.productsIds?.map(vv => vv.toString());
				}
			}));
			if (productGrp5Ids && Array.isArray(productGrp5Ids) && productGrp5Ids.length) {
				const { data: productList } = await productService.listFront({ _id: productGrp5Ids, isAll: 1 });
				pageData.forEach(v => {
					if (v.type === "Product Group 5") {
						const arr = [];
						productList.forEach(prod => {
							const eachProd = {
								slug: prod?.slug
							};
							if (productGrp5Ids?.includes(prod._id.toString())) {
								prod.productColors?.forEach(variant => {
									if (variant.isDefault) {
										eachProd.thumbnailPicture = variant?.thumbnailPicture;
									}
								})
							}
							arr.push(eachProd)
						})

						v.productGroup5.productsData = arr;
						delete v.productGroup5.productsIds;
					}
				})
			}

			// const productGrp8Ids = flattenArray(pageData.map(v => {
			// 	if (v.type === "Product Group 8") {
			// 		return v.productGroup8?.productIds?.map(vv => vv.toString());
			// 	}
			// }));
			// if (productGrp8Ids && Array.isArray(productGrp8Ids) && productGrp8Ids.length) {
			// 	const { data: productList } = await productService.listFront({ _id: productGrp8Ids, isAll: 1 });
			// 	pageData.forEach(v => {
			// 		if (v.type === "Product Group 8") {
			// 			const arr = [];
			// 			productList.forEach(prod => {
			// 				const eachProd = {
			// 					slug: prod?.slug
			// 				};
			// 				if (productGrp8Ids?.includes(prod._id.toString())) {
			// 					prod.productColors?.forEach(variant => {
			// 						if (variant.isDefault) {
			// 							eachProd.thumbnailPicture = variant?.thumbnailPicture;
			// 						}
			// 					})
			// 				}
			// 				arr.push(eachProd)
			// 			})

			// 			v.productGroup8.productsData = arr;
			// 			delete v.productGroup8.productIds;
			// 		} else {

			// 		}
			// 	})
			// }
			pageData.forEach(async item => {

				if (item.productGroup8?.type === "Product") {
					const productGrp8Ids = flattenArray(pageData.map(v => {
						if (v.type === "Product Group 8") {
							return v.productGroup8?.productIds?.map(vv => vv.toString());
						}
					}));
					if (productGrp8Ids && Array.isArray(productGrp8Ids) && productGrp8Ids.length) {
						const { data: productList } = await productService.listFront({ _id: productGrp8Ids, isAll: 1 });
						pageData.forEach(v => {
							if (v.type === "Product Group 8") {
								const arr = [];
								productList.forEach(prod => {
									const eachProd = {
										slug: prod?.slug,
										name: prod?.name
									};
									if (productGrp8Ids?.includes(prod._id.toString())) {
										prod.productColors?.forEach(variant => {
											if (variant.isDefault) {
												eachProd.thumbnailPicture = variant?.thumbnailPicture;
											}
										})
									}
									arr.push(eachProd)
								})

								v.productGroup8.productsData = arr;
								delete v.productGroup8.productIds;
							} else {

							}
						})
					}
				} else if(item.productGroup8?.type === "Category") {
					const data = await Promise.all(item.productGroup8?.category.map(async (x) => {
						if (x.categoryIds?.length > 0) {
							const cat = (await categoryService.listFront({ _id: x.categoryIds, isAll: 1 }))?.data?.map(info => ({
								name: info?.name,
								slug: info?.slug
							}));
							delete x.categoryIds;
							return {
								url: x.url,
								categoryInfo: cat
							}
						}
						
					}));

					item.productGroup8.categoryData = data;
					delete item.productGroup8.category;

				}
			})

			// for banner :
			// const banners = pageData.find(v => v.type === "Banner");
			pageData.forEach(async v => {

			})
			for (let v of pageData) {
				if (v.type === "Banner") {
					for (let vv of v.banners) {
						if (vv.type === "BOGO") {
							const bogoData = (await bogoService.list({ _id: vv.bogoIds, isAll: 1 }))?.data.map(bogo => (bogo.slug));
							vv.BOGO = bogoData;
						} else if (vv.type === "Category") {
							const categoryData = (await categoryService.listFront({ _id: vv.categoryIds, isAll: 1 }))?.data.map(category => (category.slug));
							vv.categories = categoryData;
						} else if (vv.type === "Offer") {
							const offerData = (await offerService.listFront({ _id: vv.offerIds, isAll: 1 }))?.data.map(offer => (offer.title));
							vv.offers = offerData;
						} else if (vv.type === "Product") {
							const productData = (await ProductService.listFront({ _id: vv.productIds, isAll: 1 }))?.data.map(product => (product.name));
							vv.products = productData;
						}
					}
				} else if (v.type === "Product Group 6") {
					if (v?.productGroup6?.type === "BOGO") {
						const bogoData = (await bogoService.list({ _id: v?.productGroup6?.bogoIds, isAll: 1 }))?.data.map(bogo => (bogo.slug));
						v.productGroup6.BOGO = bogoData;
						delete v.productGroup6.bogoIds;
					} else if (v?.productGroup6?.type === "Category") {
						const categoryData = (await categoryService.listFront({ _id: v?.productGroup6?.categoryIds, isAll: 1 }))?.data.map(category => (category.slug));
						v.productGroup6.categories = categoryData;
						delete v.productGroup6.categoryIds;

					} else if (v?.productGroup6?.type === "Offer") {
						const offerData = (await offerService.listFront({ _id: v?.productGroup6?.offerIds, isAll: 1 }))?.data.map(offer => (offer.title));
						v.productGroup6.offers = offerData;
						delete v.productGroup6.offerIds;

					} else if (v?.productGroup6?.type === "Product") {
						const productData = (await ProductService.listFront({ _id: v?.productGroup6?.productIds, isAll: 1 }))?.data.map(product => (product.slug));
						v.productGroup6.products = productData;
						delete v.productGroup6.productIds;
					}
				}
				else if (v.type === "Product Group 7") {
					if (v?.productGroup7?.type === "BOGO") {
						const bogoData = (await bogoService.list({ _id: v?.productGroup7?.bogoIds, isAll: 1 }))?.data.map(bogo => (bogo.slug));
						v.productGroup7.BOGO = bogoData;
						delete v.productGroup7.bogoIds;
					} else if (v?.productGroup7?.type === "Category") {
						const categoryData = (await categoryService.listFront({ _id: v?.productGroup7?.categoryIds, isAll: 1 }))?.data.map(category => (category.slug));
						v.productGroup7.categories = categoryData;
						delete v.productGroup7.categoryIds;

					} else if (v?.productGroup7?.type === "Offer") {
						const offerData = (await offerService.listFront({ _id: v?.productGroup7?.offerIds, isAll: 1 }))?.data.map(offer => (offer.title));
						v.productGroup7.offers = offerData;
						delete v.productGroup7.offerIds;

					} else if (v?.productGroup7?.type === "Product") {
						const productData = (await ProductService.listFront({ _id: v?.productGroup7?.productIds, isAll: 1 }))?.data.map(product => (product.slug));
						v.productGroup7.products = productData;
						delete v.productGroup7.productIds;
					}
				}
			}

			response.data = pageData;
			response.extra = pageExtra;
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
				await homepageCustomizationModel.deleteMany({ $or: [{ _id: { $in: ids } }] });
			} else if (typeof ids === "string") {
				await homepageCustomizationModel.deleteOne({ _id: ids });
				response.id = ids;
			}
			response.status = true;
			response.id = ids;

			return response;
		} catch (error) {
			throw error;
		}
	}

	static async offerIdsToName(offerNumber, pageData) {
		const offerName = "offer" + offerNumber;
		const offerNameCap = "Offer " + offerNumber;
		const offerIds = flattenArray(pageData.map(v => {
			if (v.type === offerNameCap) {
				return v[offerName]?.info?.map(vv => vv.offerIds);
			}
		}))?.map(v => v?.toString());

		if (offerIds && Array.isArray(offerIds) && offerIds.length) {
			const { data: offerList } = await offerService.listFront({ _id: offerIds, isAll: 1 });

			pageData.forEach(element => {
				if (element.type === offerNameCap) {
					element[offerName]?.info?.forEach(v => {
						v.offers = v.offerIds?.map(ofid => (offerList?.find(off => off._id?.toString() === ofid?.toString()))?.code)
						delete v.offerIds;
					});
				}
			});
		}
	}
	static async categoryIdsToName(name, nameCap, pageData) {
		const categoryIds = flattenArray(pageData.map(v => {
			if (v.type === nameCap) {
				return v[name]?.info?.map(vv => vv.categoryIds);
			}
		}))?.map(v => v?.toString());

		if (categoryIds && Array.isArray(categoryIds) && categoryIds.length) {
			const { data: categoryList } = await categoryService.listFront({ _id: categoryIds, isAll: 1 });
			pageData.forEach(element => {
				if (element.type === nameCap) {
					element[name]?.info?.forEach(v => {
						v.categories = v.categoryIds?.map(ofid => (categoryList?.find(cat => cat._id?.toString() === ofid?.toString()))?.slug)
						delete v.categoryIds;
					});
				}
			});
		}
	}
}

module.exports = homepageCustomizationServices;
