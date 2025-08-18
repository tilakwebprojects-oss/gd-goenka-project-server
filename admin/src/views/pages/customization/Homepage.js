/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, message, Input, Select, Tag, Typography, Space, Image, Divider, Cascader } from "antd";
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, CheckCircleOutlined, ArrowRightOutlined, CloseOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef, memo, Fragment } from "react";
import customizationService from "../../../services/customization";
import offerService from "../../../services/offer";
import categroyService from "../../../services/master";
import productService from "../../../services/product";
import bogoService from "../../../services/BOGO";
import Pagination from "../../components/Pagination";
import util from "../../../utils/util";
import UploadImage from "../../../utils/UploadImage";
const { SHOW_CHILD } = Cascader;
const componentTypes = [
	{
		title: "Banner",
		key: "Banner",
		url: "/image/component/banner.png"
	},
	{
		title: "Offer 1",
		key: "Offer 1",
		url: "/image/component/offer-1.png"
	},
	{
		title: "Offer 2",
		key: "Offer 2",
		url: "/image/component/offer-2.png"
	},
	{
		title: "Offer 3",
		key: "Offer 3",
		url: "/image/component/offer-3.png"
	},
	{
		title: "Offer 4",
		key: "Offer 4",
		url: "/image/component/offer-4.png"
	},
	{
		title: "Offer 5",
		key: "Offer 5",
		url: "/image/component/offer-5.png"
	},
	{
		title: "Offer 6",
		key: "Offer 6",
		url: "/image/component/offer-6.png"
	},
	{
		title: "Product Group 1",
		key: "Product Group 1",
		url: "/image/component/product-group-1.png"
	},
	{
		title: "Product Group 2",
		key: "Product Group 2",
		url: "/image/component/product-group-2.png"
	},
	{
		title: "Product Group 3",
		key: "Product Group 3",
		url: "/image/component/product-group-3.png"
	},
	{
		title: "Product Group 4",
		key: "Product Group 4",
		url: "/image/component/product-group-4.png"
	},
	{
		title: "Product Group 5",
		key: "Product Group 5",
		url: "/image/component/product-group-5.png"
	},
	{
		title: "Product Group 6",
		key: "Product Group 6",
		url: "/image/component/product-group-6.png"
	},
	{
		title: "Product Group 7",
		key: "Product Group 7",
		url: "/image/component/product-group-7.png"
	},
	{
		title: "Product Group 8",
		key: "Product Group 8",
		url: "/image/component/product-group-8.jpg"
	}
];

export default function Homepage() {
	const [ar, setAr] = useState({
		viewAccess: util.checkRightAccess("super-admin-access-list"),
		addAccess: util.checkRightAccess("super-admin-access-add"),
		editAccess: util.checkRightAccess("super-admin-access-edit"),
		deleteAccess: util.checkRightAccess("super-admin-access-delete"),
	});

	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(false);
	const [qData, setQData] = useState({ page: 1, limit: 20 });
	const addNewModalRef = useRef();
	const chooseComponetModalRef = useRef();
	const columns = [
		{
			title: '#',
			width: 40,
			render: (v, row, i) => <b>{i + 1}</b>
		},
		{
			title: "Index",
			dataIndex: "index",
			width: 300,
		},
		{
			title: "type",
			dataIndex: "type",
			width: 300,
		},
		{
			title: "Action",
			dataIndex: "_id",
			width: 70,
			hidden: !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
			render: (v, row) => {
				return (
					<Space size={6}>
						{
							ar.deleteAccess
								? <Popconfirm title="Are you sure to delete this content?" onConfirm={() => { deleteData(row._id); }} okText="Yes" cancelText="No" >
									<Button type="primary" size="small" danger icon={<DeleteOutlined />} />
								</Popconfirm>
								: null
						}
						{
							ar.editAccess
								? <Button type="primary" size="small" icon={<EditOutlined />} onClick={() => { chooseComponetModalRef.current.openForm(row); }} />
								: null
						}
						{
							!ar.editAccess && ar.viewAccess
								? <Button type="primary" size="small" icon={<EyeOutlined />} onClick={() => { chooseComponetModalRef.current.openForm(row); }} />
								: null
						}
					</Space>
				);
			},
		},
	].filter((item) => !item.hidden);

	function list() {
		if (ar.viewAccess) {
			setLoading(true);
			customizationService.list(qData).then((res) => {
				setData(res.data?.map((v) => ({ ...v, key: v._id })));
				setQData({
					...qData,
					limit: res.extra.limit,
					page: res.extra.page,
					total: res.extra.total,
				});
			}).finally(() => {
				setLoading(false);
			});
		}
	}

	const deleteData = (id) => {
		customizationService.delete(id).then((res) => {
			message.success(res.message);
			list();
		}).catch((err) => {
			message.error(err.message);
		});
	};

	const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

	tableColumns[0].fixed = true;
	tableColumns[tableColumns.length - 1].fixed = "right";

	const tableProps = {
		bordered: true,
		loading,
		size: "small",
		title: () => <Search {...{ addNewModalRef, deleteData, qData, setQData, list, ar }} />,
		showHeader: true,
		footer: () => <Pagination {...{ qData, setQData }} />,
		tableLayout: undefined,
	};

	useEffect(() => {
		list();
	}, [qData.page, qData.limit]);

	return (
		<Card
			bordered={false}
			size="small"
			title="List of Component"
			extra={
				<Row justify="end" gutter={12}>
					<Col>
						{
							ar.addAccess
								? <Button type="primary" icon={<PlusOutlined />} onClick={() => { chooseComponetModalRef.current.openForm(); }} >Add New</Button>
								: null
						}
					</Col>
				</Row>
			}
		>
			<Table
				{...tableProps}
				pagination={{ position: ["none"], pageSize: qData.limit }}
				columns={tableColumns}
				dataSource={data.length ? data : []}
				scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
			/>
			<AddForm ref={addNewModalRef} {...{ list, ar }} />
			<ChooseComponet ref={chooseComponetModalRef} {...{ addNewModalRef }} />
		</Card>
	);
}


function Search({ qData, setQData, list }) {
	const onChange = (v, key) => {
		qData[key] = v;
		if (v === undefined || v === "") {
			delete qData[key];
			list();
		}
	};
	return (
		<Form onSubmitCapture={list}>
			<Row gutter={12}>
				<Col span={6}>
					<Input placeholder="Search by Type" defaultValue={qData.key} onChange={e => onChange(e.target.value, "key")} allowClear />
				</Col>
				<Col span={3}>
					<Button type="primary" htmlType="submit"> Search </Button>
				</Col>
			</Row>
		</Form>
	);
}


const ChooseComponet = forwardRef((props, ref) => {
	const { addNewModalRef } = props;
	const [open, setOpen] = useState(false);
	const [data, setData] = useState({});


	useImperativeHandle(ref, () => ({
		openForm(dt) {
			setData(dt ? { ...dt } : { type: null });
			if (dt?._id && dt?.type) {
				addNewModalRef.current.openForm(dt);
			} else {
				setOpen(true);
			}
		},
	}));

	const handleChange = (value) => {
		setData({ ...data, ...value });
	}

	const next = () => {
		addNewModalRef.current.openForm(data);
	};

	return (
		<>
			<Modal
				title={"Choose Component"}
				style={{ top: 20 }}
				open={open}
				okText="Next"
				onOk={next}
				onCancel={() => { setOpen(false); }}
				destroyOnClose
				maskClosable={false}
				width={1400}
				footer={[
					data.type ? <Button key="next" type="primary" onClick={next}>Next <ArrowRightOutlined /> </Button> : null,
				]}
			>
				<Form layout="vertical" style={{ backgroundColor: "#f5f5f5", padding: 20 }}>
					<Row gutter={[12, 12]}>
						{
							componentTypes?.map(v => (
								<Col span1={6} key={v.url}>
									<Card bordered hoverable style={{ width: 240 }} cover={<Image alt="example" src={v.url} style={{ height: 100, objectFit: "cover" }} />} >
										<Row justify="center">
											<Col>
												<Button
													type={data.type === v.key ? "primary" : "default"}
													icon={data.type === v.key ? <CheckCircleOutlined /> : <></>}
													onClick={() => {
														!(data.type === v.key) ? handleChange({ type: v.key }) : handleChange({ type: null })
													}}
												>{v.title}</Button>
											</Col>
										</Row>
									</Card>
								</Col>
							))
						}
					</Row>
				</Form>
			</Modal>
		</>
	);
});

const AddForm = forwardRef((props, ref) => {
	const { list, ar } = props;
	const [open, setOpen] = useState(false);
	const [data, setData] = useState({});
	const [ajxRequesting, setAjxRequesting] = useState(false);

	const handleChange = (value) => {
		if (ar.addAccess || ar.editAccess) {
			Object.entries(value).forEach(ent => {
				let varDt = data;
				const k = ent[0];
				const v = ent[1];
				let keys = k.split('.');
				for (let i = 0; i < keys.length; i++) {
					if (i + 1 === keys.length) {
						varDt[keys[i]] = v;
					} else {
						if (typeof varDt[keys[i]] === 'undefined') {
							if (parseInt(keys[i + 1]) * 1 >= 0) {
								varDt[keys[i]] = [];
							} else {
								varDt[keys[i]] = {};
							}
						} varDt = varDt[keys[i]];
					}
				}
			});
			setData({ ...data });
		}
	}

	useImperativeHandle(ref, () => ({
		openForm(dt) {
			setOpen(true);
			setData(dt ? {
				...dt, banners: dt?.banners?.length ? dt?.banners
					: [{}]
			} : { status: true });

		},
	}));

	const save = () => {
		setAjxRequesting(true);
		customizationService.save(data).then((res) => {
			message.success(res.message);
			setOpen(false);
			list();
		}).catch((err) => {
			message.error(err.message);
		}).finally(() => {
			setAjxRequesting(false);
		});
	};

	return (
		<>
			<Modal
				title={"Choose section"}
				style={{ top: 20 }}
				open={open}
				okText="Save"
				onOk={save}
				okButtonProps={{ disabled: ajxRequesting }}
				onCancel={() => { setOpen(false); }}
				destroyOnClose
				maskClosable={false}
				width={1400}
				className="ant-modal-fullscreen"
				footer={[
					<Button key="cancel" onClick={() => { setOpen(false); }} >Cancel</Button>,
					<Button key="save" type="primary" onClick={save}>Save</Button>
				]}
			>
				<Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} >
					<Form layout="vertical" style={{ backgroundColor: "#f5f5f5", padding: 20 }}>
						{data.type === "Banner" && <Banner {...{ data, handleChange }} />}
						{data.type === "Offer 1" && <Offer1 {...{ data, handleChange }} />}
						{data.type === "Offer 2" && <Offer2 {...{ data, handleChange }} />}
						{data.type === "Offer 3" && <Offer3 {...{ data, handleChange }} />}
						{data.type === "Offer 4" && <Offer4 {...{ data, handleChange }} />}
						{data.type === "Offer 5" && <Offer5 {...{ data, handleChange }} />}
						{data.type === "Offer 6" && <Offer6 {...{ data, handleChange }} />}
						{data.type === "Product Group 1" && <ProductGroup1 {...{ data, handleChange }} />}
						{data.type === "Product Group 2" && <ProductGroup2 {...{ data, handleChange }} />}
						{data.type === "Product Group 3" && <ProductGroup3 {...{ data, handleChange }} />}
						{data.type === "Product Group 4" && <ProductGroup4 {...{ data, handleChange }} />}
						{data.type === "Product Group 5" && <ProductGroup5 {...{ data, handleChange }} />}
						{data.type === "Product Group 6" && <ProductGroup6 {...{ data, handleChange }} />}
						{data.type === "Product Group 7" && <ProductGroup7 {...{ data, handleChange }} />}
						{data.type === "Product Group 8" && <ProductGroup8 {...{ data, handleChange }} />}
					</Form>
				</Spin>
			</Modal>
		</>
	);
});

const Banner = memo(({ data, handleChange }) => {
	const [offers, setOffers] = useState([]);
	const [category, setCategory] = useState([]);
	const [bogos, setBogos] = useState([]);
	const [products, setProducts] = useState([]);

	const getData = () => {
		offerService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setOffers(data || []);
		}).catch(err => { });

		categroyService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setCategory(data || []);
		}).catch(err => { });

		bogoService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setBogos(data || []);
		}).catch(err => { });

		productService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setProducts(data || []);
		}).catch(err => { });
	}

	useEffect(() => {
		getData();
	}, []);
	return (
		<Row gutter={[12, 12]}>
			<Col span={6}>
				<Form.Item label="Index" >
					<Input type="text" placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }); }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={12}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={24}></Col>
			<Col span={24}>
				<Form.Item>
					<BannerVariant {...{ variantDetails: data.banners, parentKay: 'banners', handleChange, offers, category, bogos, products }} />
				</Form.Item>
			</Col>
		</Row>
	);
});

const Offer1 = memo(({ data, handleChange }) => {

	const [offers, setOffers] = useState([]);

	useEffect(() => {
		offerService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setOffers(data || []);
		}).catch(err => { });
	}, []);

	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading" >
					<Input placeholder="Ex:- Shop by awesome offers" value={data?.offer1?.heading || ""} onChange={e => { handleChange({ [`offer1.heading`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={12}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={24}>
				<Divider orientation="left">Offers Data</Divider>
			</Col>
			{
				[0, 1, 2].map(v => (
					<Col span={8} key={v}>
						<Card title={(v === 0 ? "First" : (v === 1 ? "Second" : "Third")) + (" offer details")} size="small">
							<Row gutter={[12, 12]}>
								<Col span={24}>
									<Form.Item label="Title" >
										<UploadImage
											cropImage={{ aspect: 0.74 }}
											count={1}
											value={data.offer1?.info?.[v]?.imageUrl ? [data.offer1.info[v].imageUrl] : []}
											onChange={urls => handleChange({ [`offer1.info.${v}.imageUrl`]: urls?.[0] })}
											listType="picture-card"
										/>
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Title" >
										<Input placeholder="Ex:- Bras" value={data.offer1?.info?.[v]?.title} onChange={e => { handleChange({ [`offer1.info.${v}.title`]: e.target.value }); }} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Sub title" >
										<Input placeholder="Ex:- Upto 60% off" value={data.offer1?.info?.[v]?.subtitle} onChange={e => { handleChange({ [`offer1.info.${v}.subtitle`]: e.target.value }); }} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Offers" >
										<Select
											mode="multiple"
											placeholder="Choose offers"
											value={data.offer1?.info?.[v]?.offerIds}
											onChange={ids => { handleChange({ [`offer1.info.${v}.offerIds`]: ids }); }}
											options={offers?.map(v => ({
												label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
												value: v._id
											}))}
										/>
									</Form.Item>
								</Col>
							</Row>
						</Card>
					</Col>
				))
			}

		</Row>
	);
});
const Offer2 = memo(({ data, handleChange }) => {

	const [category, setCategory] = useState([]);
	useEffect(() => {
		categroyService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setCategory(data || []);
		}).catch(err => { });
	}, []);



	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Itallic Heading" >
					<Input placeholder="Ex:- Stylist and great lingeries" value={data?.offer2?.heading1 || ""} onChange={e => { handleChange({ [`offer2.heading1`]: e.target.value }) }} style={{ fontStyle: "italic" }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading" >
					<Input placeholder="Ex:- Greater Deals" value={data?.offer2?.heading2 || ""} onChange={e => { handleChange({ [`offer2.heading2`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={12}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Center Image" >
					<UploadImage
						cropImage={{ aspect: 0.74 }}
						count={1}
						value={data.offer2?.centerImageUrl ? [data.offer2?.centerImageUrl] : []}
						onChange={urls => handleChange({ [`offer2.centerImageUrl`]: urls?.[0] })}
						listType="picture-card"
					/>
				</Form.Item>
			</Col>
			<Col span={24}>
				<Divider orientation="left">Offers Data</Divider>
			</Col>
			{
				[0, 1, 2].map(v => (
					<Col span={8} key={v}>
						<Card title={(v === 0 ? "Top Left" : (v === 1 ? "Bottom Left" : "Right")) + (" offer details")} size="small">
							<Row gutter={[12, 12]}>
								<Col span={24}>
									<Form.Item label="Image" >
										<UploadImage
											cropImage={v === 2 ? { aspect: 0.67 } : { aspect: 1.7 }}
											count={1}
											value={data.offer2?.info?.[v]?.imageUrl ? [data.offer2.info[v].imageUrl] : []}
											onChange={urls => handleChange({ [`offer2.info.${v}.imageUrl`]: urls?.[0] })}
											listType="picture-card"
										/>
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Link Title" >
										<Input placeholder="Ex:- Panties" value={data.offer2?.info?.[v]?.linktitle} onChange={e => {
											handleChange({ [`offer2.info.${v}.linktitle`]: e.target.value });
											handleChange({ [`offer2.info.${v}.position`]: (v === 0 ? "Top Left" : (v === 1 ? "Bottom Left" : "Right")) });
										}} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Categories" >
										<Select
											mode="multiple"
											filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
											placeholder="Choose categories"
											value={data.offer2?.info?.[v]?.categoryIds}
											onChange={ids => { handleChange({ [`offer2.info.${v}.categoryIds`]: ids }); }}
											options={category?.map(v => ({
												label: v.name,
												value: v._id
											}))}
										/>
									</Form.Item>
								</Col>
							</Row>
						</Card>
					</Col>
				))
			}

		</Row>
	);
});
const Offer3 = memo(({ data, handleChange }) => {

	const [offers, setOffers] = useState([]);

	useEffect(() => {
		offerService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setOffers(data || []);
		}).catch(err => { });
	}, []);



	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Itallic Heading" >
					<Input placeholder="Ex:- Stylist and Padded" value={data?.offer3?.heading1 || ""} onChange={e => { handleChange({ [`offer3.heading1`]: e.target.value }) }} style={{ fontStyle: "italic" }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading" >
					<Input placeholder="Ex:- Bra" value={data?.offer3?.heading2 || ""} onChange={e => { handleChange({ [`offer3.heading2`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Discount Heading" >
					<Input placeholder="Ex:- Minimum 70% Off" value={data?.offer3?.discountHeading || ""} onChange={e => { handleChange({ [`offer3.discountHeading`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={24}>
				<Divider orientation="left">Offers Data</Divider>
			</Col>
			{
				[0, 1].map(v => (
					<Col span={12} key={v}>
						<Card title={(v === 0 ? "First" : (v === 1 ? "Second" : "")) + (" offer details")} size="small">
							<Row gutter={[12, 12]}>
								<Col span={24}>
									<Form.Item label="Image" >
										<UploadImage
											cropImage={{ aspect: 0.78 }}
											count={1}
											value={data.offer3?.info?.[v]?.imageUrl ? [data.offer3.info[v].imageUrl] : []}
											onChange={urls => handleChange({ [`offer3.info.${v}.imageUrl`]: urls?.[0] })}
											listType="picture-card"
										/>
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Title" >
										<Input placeholder="Ex:- Bras" value={data.offer3?.info?.[v]?.title} onChange={e => { handleChange({ [`offer3.info.${v}.title`]: e.target.value }); }} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Offers" >
										<Select
											mode="multiple"
											placeholder="Choose offers"
											value={data.offer3?.info?.[v]?.offerIds}
											onChange={ids => { handleChange({ [`offer3.info.${v}.offerIds`]: ids }); }}
											options={offers?.map(v => ({
												label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
												value: v._id
											}))}
										/>
									</Form.Item>
								</Col>
							</Row>
						</Card>
					</Col>
				))
			}

		</Row>
	);
});
const Offer4 = memo(({ data, handleChange }) => {

	const [offers, setOffers] = useState([]);

	useEffect(() => {
		offerService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setOffers(data || []);
		}).catch(err => { });
	}, []);



	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Itallic Heading" >
					<Input placeholder="Ex:- Tube and Air" value={data?.offer4?.heading1 || ""} onChange={e => { handleChange({ [`offer4.heading1`]: e.target.value }) }} style={{ fontStyle: "italic" }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading" >
					<Input placeholder="Ex:- Bra" value={data?.offer4?.heading2 || ""} onChange={e => { handleChange({ [`offer4.heading2`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Discount Heading" >
					<Input placeholder="Ex:- Minimum 70% Off" value={data?.offer4?.discountHeading || ""} onChange={e => { handleChange({ [`offer4.discountHeading`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={12}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={24}>
				<Divider orientation="left">Offers Data</Divider>
			</Col>
			{
				[0, 1].map(v => (
					<Col span={12} key={v}>
						<Card title={(v === 0 ? "First" : (v === 1 ? "Second" : "")) + (" offer details")} size="small">
							<Row gutter={[12, 12]}>
								<Col span={24}>
									<Form.Item label="Image" >
										<UploadImage
											cropImage={{ aspect: 0.74 }}
											count={1}
											value={data.offer4?.info?.[v]?.imageUrl ? [data.offer4.info[v].imageUrl] : []}
											onChange={urls => handleChange({ [`offer4.info.${v}.imageUrl`]: urls?.[0] })}
											listType="picture-card"
										/>
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Title" >
										<Input placeholder="Ex:- Chemisole Set" value={data.offer4?.info?.[v]?.title} onChange={e => { handleChange({ [`offer4.info.${v}.title`]: e.target.value }); }} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Offers" >
										<Select
											mode="multiple"
											placeholder="Choose offers"
											value={data.offer4?.info?.[v]?.offerIds}
											onChange={ids => { handleChange({ [`offer4.info.${v}.offerIds`]: ids }); }}
											options={offers?.map(v => ({
												label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
												value: v._id
											}))}
										/>
									</Form.Item>
								</Col>
							</Row>
						</Card>
					</Col>
				))
			}

		</Row>
	);
});
const Offer5 = memo(({ data, handleChange }) => {

	const [offers, setOffers] = useState([]);

	useEffect(() => {
		offerService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setOffers(data || []);
		}).catch(err => { });
	}, []);



	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading" >
					<Input placeholder="Ex:- Panties" value={data?.offer5?.heading1 || ""} onChange={e => { handleChange({ [`offer5.heading1`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Sub Heading 1" >
					<Input placeholder="Ex:- Embrace All day comfort with panties" value={data?.offer5?.subHeading1 || ""} onChange={e => { handleChange({ [`offer5.subHeading1`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Sub Heading 2" >
					<Input placeholder="Ex:- Bikini | Hipsters | BodyShape etc." value={data?.offer5?.subHeading2 || ""} onChange={e => { handleChange({ [`offer5.subHeading2`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={12}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Background Image" >
					<UploadImage
						cropImage={{ aspect: 0.74 }}
						count={1}
						value={data.offer5?.backgroundImgUrl ? [data.offer5?.backgroundImgUrl] : []}
						onChange={urls => handleChange({ [`offer5.backgroundImgUrl`]: urls?.[0] })}
						listType="picture-card"
					/>
				</Form.Item>
			</Col>
			<Col span={24}>
				<Divider orientation="left">Offers Data</Divider>
			</Col>
			{
				[0, 1, 2].map(v => (
					<Col span={8} key={v}>
						<Card title={(v === 0 ? "First" : (v === 1 ? "Second" : "Third")) + (" offer details")} size="small">
							<Row gutter={[12, 12]}>
								<Col span={24}>
									<Form.Item label="Image" >
										<UploadImage
											cropImage={{ aspect: 0.74 }}
											count={1}
											value={data.offer5?.info?.[v]?.imageUrl ? [data.offer5.info[v].imageUrl] : []}
											onChange={urls => handleChange({ [`offer5.info.${v}.imageUrl`]: urls?.[0] })}
											listType="picture-card"
										/>
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Title" >
										<Input placeholder="Ex:- Printed Panties" value={data.offer5?.info?.[v]?.title} onChange={e => { handleChange({ [`offer5.info.${v}.title`]: e.target.value }); }} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Sub Title" >
										<Input placeholder="Ex:- But 5 at 599" value={data.offer5?.info?.[v]?.subTitle} onChange={e => { handleChange({ [`offer5.info.${v}.subTitle`]: e.target.value }); }} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Offers" >
										<Select
											mode="multiple"
											placeholder="Choose offers"
											value={data.offer5?.info?.[v]?.offerIds}
											onChange={ids => { handleChange({ [`offer5.info.${v}.offerIds`]: ids }); }}
											options={offers?.map(v => ({
												label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
												value: v._id
											}))}
										/>
									</Form.Item>
								</Col>
							</Row>
						</Card>
					</Col>
				))
			}

		</Row>
	);
});
const Offer6 = memo(({ data, handleChange }) => {

	const [products, setProducts] = useState([]);

	useEffect(() => {
		productService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setProducts(data || []);
		}).catch(err => { });
	}, []);



	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 1" >
					<Input placeholder="Ex:- Amour Trendss" value={data?.offer6?.heading1 || ""} onChange={e => { handleChange({ [`offer6.heading1`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 2" >
					<Input placeholder="Ex:- Top Trending" value={data?.offer6?.heading2 || ""} onChange={e => { handleChange({ [`offer6.heading2`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 3" >
					<Input placeholder="Ex:- Get Ready to dream in style" value={data?.offer6?.heading3 || ""} onChange={e => { handleChange({ [`offer6.heading3`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={12}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={24}>
				<Divider orientation="left">Choose Products</Divider>
			</Col>
			<Col span={24}>
				<Form.Item label="Products" >
					<Select
						mode="multiple"
						filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
						placeholder="Choose Product to display on carasoul"
						value={data.offer6?.productsIds}
						onChange={ids => { handleChange({ [`offer6.productsIds`]: ids }); }}
						options={products?.map(v => ({
							label: v.name,
							value: v._id
						}))}
					/>
				</Form.Item>
			</Col>

		</Row>
	);
});
const ProductGroup1 = memo(({ data, handleChange }) => {

	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={12}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Link URL" >
					<Input placeholder="Ex:- https://amourtrendss.com/xyz" value={data?.productGroup1?.linkUrl || ""} onChange={e => { handleChange({ [`productGroup1.linkUrl`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Banner Image" >
					<UploadImage
						count={1}
						value={data.productGroup1?.bannerUrl ? [data.productGroup1.bannerUrl] : []}
						onChange={urls => handleChange({ [`productGroup1.bannerUrl`]: urls?.[0] })}
						listType="picture-card"
					/>
				</Form.Item>
			</Col>
		</Row>
	);
});
const ProductGroup2 = memo(({ data, handleChange }) => {

	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={12}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Link URL" >
					<Input placeholder="Ex:- https://amourtrendss.com/xyz" value={data?.productGroup2?.linkUrl || ""} onChange={e => { handleChange({ [`productGroup2.linkUrl`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Banner Image" >
					<UploadImage
						count={1}
						value={data.productGroup2?.bannerUrl ? [data.productGroup2.bannerUrl] : []}
						onChange={urls => handleChange({ [`productGroup2.bannerUrl`]: urls?.[0] })}
						listType="picture-card"
					/>
				</Form.Item>
			</Col>
		</Row>
	);
});
const ProductGroup3 = memo(({ data, handleChange }) => {

	const [category, setCategory] = useState([]);
	useEffect(() => {
		categroyService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setCategory(data || []);
		}).catch(err => { });
	}, []);

	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={2}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Itallic Heading" >
					<Input placeholder="Ex:- Its all in the" value={data?.productGroup3?.heading1 || ""} onChange={e => { handleChange({ [`productGroup3.heading1`]: e.target.value }) }} style={{ fontStyle: "italic" }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 2" >
					<Input placeholder="Ex:- Right Gear" value={data?.productGroup3?.heading2 || ""} onChange={e => { handleChange({ [`productGroup3.heading2`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 3" >
					<Input placeholder="Ex:- Go from runs around the park to cup of streaming chai." value={data?.productGroup3?.heading3 || ""} onChange={e => { handleChange({ [`productGroup3.heading3`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			{
				[0, 1, 2].map(v => (
					<Col span={8} key={v}>
						<Card title={(v === 0 ? "Left" : (v === 1 ? "Center" : "Right")) + (" Card")} size="small">
							<Row gutter={[12, 12]}>
								<Col span={24}>
									<Form.Item label="Image" >
										<UploadImage
											cropImage={{ aspect: 0.74 }}
											count={1}
											value={data.productGroup3?.info?.[v]?.imageUrl ? [data.productGroup3.info[v].imageUrl] : []}
											onChange={urls => handleChange({ [`productGroup3.info.${v}.imageUrl`]: urls?.[0] })}
											listType="picture-card"
										/>
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Title" >
										<Input placeholder="Ex:- Panties" value={data.productGroup3?.info?.[v]?.title} onChange={e => {
											handleChange({ [`productGroup3.info.${v}.title`]: e.target.value });
										}} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Sub Title" >
										<Input placeholder="Ex:- Good Fabric | soft" value={data.productGroup3?.info?.[v]?.subTitle} onChange={e => {
											handleChange({ [`productGroup3.info.${v}.subTitle`]: e.target.value });
										}} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Categories" >
										<Select
											mode="multiple"
											filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
											placeholder="Choose categories"
											value={data.productGroup3?.info?.[v]?.categoryIds}
											onChange={ids => { handleChange({ [`productGroup3.info.${v}.categoryIds`]: ids }); }}
											options={category?.map(v => ({
												label: v.name,
												value: v._id
											}))}
										/>
									</Form.Item>
								</Col>
							</Row>
						</Card>
					</Col>
				))
			}

		</Row>
	);
});
const ProductGroup4 = memo(({ data, handleChange }) => {

	const [category, setCategory] = useState([]);
	useEffect(() => {
		categroyService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setCategory(data || []);
		}).catch(err => { });
	}, []);

	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={2}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Itallic Heading" >
					<Input placeholder="Ex:- Amour Trends For every" value={data?.productGroup4?.heading1 || ""} onChange={e => { handleChange({ [`productGroup4.heading1`]: e.target.value }) }} style={{ fontStyle: "italic" }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 2" >
					<Input placeholder="Ex:- Moment That Matters" value={data?.productGroup4?.heading2 || ""} onChange={e => { handleChange({ [`productGroup4.heading2`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={8}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			{
				[0, 1, 2, 3].map(v => (
					<Col span={12} key={v}>
						<Card title={(v === 0 ? "First" : (v === 1 ? "Second" : (v === 2 ? "Third" : "Fourth"))) + (" Card")} size="small">
							<Row gutter={[12, 12]}>
								<Col span={24}>
									<Form.Item label="Image" >
										<UploadImage
											cropImage={{ aspect: 0.74 }}
											count={1}
											value={data.productGroup4?.info?.[v]?.imageUrl ? [data.productGroup4.info[v].imageUrl] : []}
											onChange={urls => handleChange({ [`productGroup4.info.${v}.imageUrl`]: urls?.[0] })}
											listType="picture-card"
										/>
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Title" >
										<Input placeholder="Ex:- Her First Bra" value={data.productGroup4?.info?.[v]?.title} onChange={e => {
											handleChange({ [`productGroup4.info.${v}.title`]: e.target.value });
										}} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Sub Title" >
										<Input placeholder="Ex:- Juniors Bra" value={data.productGroup4?.info?.[v]?.subTitle} onChange={e => {
											handleChange({ [`productGroup4.info.${v}.subTitle`]: e.target.value });
										}} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Form.Item label="Categories" >
										<Select
											mode="multiple"
											filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
											placeholder="Choose categories"
											value={data.productGroup4?.info?.[v]?.categoryIds}
											onChange={ids => { handleChange({ [`productGroup4.info.${v}.categoryIds`]: ids }); }}
											options={category?.map(v => ({
												label: v.name,
												value: v._id
											}))}
										/>
									</Form.Item>
								</Col>
							</Row>
						</Card>
					</Col>
				))
			}

		</Row>
	);
});
const ProductGroup5 = memo(({ data, handleChange }) => {

	const [products, setProducts] = useState([]);

	useEffect(() => {
		productService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setProducts(data || []);
		}).catch(err => { });
	}, []);



	return (
		<Row gutter={[12, 12]}>
			<Col span={2}>
				<Form.Item label="Index" >
					<Input placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }) }} />
				</Form.Item>
			</Col>
			<Col span={4}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 1" >
					<Input placeholder="Ex:- Amour Trendss" value={data?.productGroup5?.heading1 || ""} onChange={e => { handleChange({ [`productGroup5.heading1`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 2" >
					<Input placeholder="Ex:- Smooth And Cotton" value={data?.productGroup5?.heading2 || ""} onChange={e => { handleChange({ [`productGroup5.heading2`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 3" >
					<Input placeholder="Ex:- Camisole" value={data?.productGroup5?.heading3 || ""} onChange={e => { handleChange({ [`productGroup5.heading3`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 4 (Top Right)" >
					<Input placeholder="Ex:- Made in Heaven" value={data?.productGroup5?.heading4 || ""} onChange={e => { handleChange({ [`productGroup5.heading4`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Heading 5 (Bottom Right)" >
					<Input placeholder="Ex:- Get Ready to dream in style" value={data?.productGroup5?.heading5 || ""} onChange={e => { handleChange({ [`productGroup5.heading5`]: e.target.value }) }} />
				</Form.Item>
			</Col>
			<Col span={12}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={24}>
				<Divider orientation="left">Choose Products</Divider>
			</Col>
			<Col span={24}>
				<Form.Item label="Products" >
					<Select
						mode="multiple"
						filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
						placeholder="Choose Product to display on carasoul"
						value={data.productGroup5?.productsIds}
						onChange={ids => { handleChange({ [`productGroup5.productsIds`]: ids }); }}
						options={products?.map(v => ({
							label: v.name,
							value: v._id
						}))}
					/>
				</Form.Item>
			</Col>

		</Row>
	);
});
const ProductGroup6 = memo(({ data, handleChange }) => {
	const [offers, setOffers] = useState([]);
	const [category, setCategory] = useState([]);
	const [bogos, setBogos] = useState([]);
	const [products, setProducts] = useState([]);

	const getData = () => {
		offerService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setOffers(data || []);
		}).catch(err => { });

		categroyService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setCategory(data || []);
		}).catch(err => { });

		bogoService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setBogos(data || []);
		}).catch(err => { });

		productService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setProducts(data || []);
		}).catch(err => { });
	}

	useEffect(() => {
		getData();
	}, []);
	return (
		<Row gutter={[12, 12]}>
			<Col span={6}>
				<Form.Item label="Index" >
					<Input type="text" placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }); }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Select Type of Banner" >
					<Select placeholder="Choose Banner Type" value={data?.productGroup6?.type} onChange={e => { handleChange({ [`productGroup6.type`]: e }) }} >
						<Select.Option value={"BOGO"}>BOGO</Select.Option>
						<Select.Option value={"Category"}>Category</Select.Option>
						<Select.Option value={"Offer"}>Offer</Select.Option>
						<Select.Option value={"Product"}>Product</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Upload Banner">
					<UploadImage
						count={1}
						value={data?.productGroup6?.url ? [data?.productGroup6?.url] : []}
						onChange={url => { handleChange({ [`productGroup6.url`]: url?.[0] }) }}
						listType="picture-card"
					/>
				</Form.Item>
			</Col>
			<Col span={18}>
				{data?.productGroup6?.type === "Offer" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup6?.offerIds}
						onChange={ids => { handleChange({ [`productGroup6.offerIds`]: ids }) }}
						options={offers?.map(v => ({
							label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
							value: v._id
						}))}
					/>

				</Form.Item> : data?.productGroup6?.type === "Product" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup6?.productIds}
						onChange={ids => { handleChange({ [`productGroup6.productIds`]: ids }) }}
						options={products?.map(v => ({
							label: v.name,
							value: v._id
						}))}
					/>

				</Form.Item> : data?.productGroup6?.type === "BOGO" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup6?.bogoIds}
						onChange={ids => { handleChange({ [`productGroup6.bogoIds`]: ids }) }}
						options={bogos?.map(v => ({
							label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
							value: v._id
						}))}
					/>

				</Form.Item> : data?.productGroup6?.type === "Category" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup6?.categoryIds}
						onChange={ids => { handleChange({ [`productGroup6.categoryIds`]: ids }) }}
						options={category?.map(v => ({
							label: v.name,
							value: v._id
						}))}
					/>

				</Form.Item> : null}
			</Col>
		</Row>
	);
});
const ProductGroup7 = memo(({ data, handleChange }) => {
	const [offers, setOffers] = useState([]);
	const [category, setCategory] = useState([]);
	const [bogos, setBogos] = useState([]);
	const [products, setProducts] = useState([]);

	const getData = () => {
		offerService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setOffers(data || []);
		}).catch(err => { });

		categroyService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setCategory(data || []);
		}).catch(err => { });

		bogoService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setBogos(data || []);
		}).catch(err => { });

		productService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setProducts(data || []);
		}).catch(err => { });
	}

	useEffect(() => {
		getData();
	}, []);
	return (
		<Row gutter={[12, 12]}>
			<Col span={6}>
				<Form.Item label="Index" >
					<Input type="text" placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }); }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Select Type of Banner" >
					<Select placeholder="Choose Banner Type" value={data?.productGroup7?.type} onChange={e => { handleChange({ [`productGroup7.type`]: e }) }} >
						<Select.Option value={"BOGO"}>BOGO</Select.Option>
						<Select.Option value={"Category"}>Category</Select.Option>
						<Select.Option value={"Offer"}>Offer</Select.Option>
						<Select.Option value={"Product"}>Product</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Upload Banner">
					<UploadImage
						count={1}
						value={data?.productGroup7?.url ? [data?.productGroup7?.url] : []}
						onChange={url => { handleChange({ [`productGroup7.url`]: url?.[0] }) }}
						listType="picture-card"
					/>
				</Form.Item>
			</Col>
			<Col span={18}>
				{data?.productGroup7?.type === "Offer" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup7?.offerIds}
						onChange={ids => { handleChange({ [`productGroup7.offerIds`]: ids }) }}
						options={offers?.map(v => ({
							label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
							value: v._id
						}))}
					/>

				</Form.Item> : data?.productGroup7?.type === "Product" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup7?.productIds}
						onChange={ids => { handleChange({ [`productGroup7.productIds`]: ids }) }}
						options={products?.map(v => ({
							label: v.name,
							value: v._id
						}))}
					/>

				</Form.Item> : data?.productGroup7?.type === "BOGO" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup7?.bogoIds}
						onChange={ids => { handleChange({ [`productGroup7.bogoIds`]: ids }) }}
						options={bogos?.map(v => ({
							label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
							value: v._id
						}))}
					/>

				</Form.Item> : data?.productGroup7?.type === "Category" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup7?.categoryIds}
						onChange={ids => { handleChange({ [`productGroup7.categoryIds`]: ids }) }}
						options={category?.map(v => ({
							label: v.name,
							value: v._id
						}))}
					/>

				</Form.Item> : null}
			</Col>
		</Row>
	);
});
const ProductGroup8 = memo(({ data, handleChange }) => {
	const [offers, setOffers] = useState([]);
	const [category, setCategory] = useState([]);
	const [bogos, setBogos] = useState([]);
	const [products, setProducts] = useState([]);

	const getData = () => {
		offerService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setOffers(data || []);
		}).catch(err => { });

		categroyService.listWithChildren({ isAll: 1, status: 1 }).then(({ data }) => {
			setCategory(data || []);
		}).catch(err => { });

		bogoService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setBogos(data || []);
		}).catch(err => { });

		productService.list({ isAll: 1, status: 1 }).then(({ data }) => {
			setProducts(data || []);
		}).catch(err => { });
	}

	useEffect(() => {
		getData();
	}, []);
	return (
		<Row gutter={[12, 12]}>
			<Col span={6}>
				<Form.Item label="Index" >
					<Input type="text" placeholder="Ex:- 1" value={data.index} onChange={e => { handleChange({ index: util.handleInteger(e.target.value) }); }} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Status" >
					<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
						<Select.Option value={true}>Active</Select.Option>
						<Select.Option value={false}>Inactive</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Code" required >
					<Input placeholder="Ex: activewear" onChange={(e) => handleChange({ code: util.removeSpecialChars(e.target.value) })} value={data.code} />
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Select Type of Banner" >
					<Select placeholder="Choose Banner Type" value={data?.productGroup8?.type} onChange={e => { handleChange({ [`productGroup8.type`]: e }) }} >
						<Select.Option value={"Product"}>Product</Select.Option>
						<Select.Option value={"Category"}>Category</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			<Col span={6}>
				<Form.Item label="Layout Orientation" >
					<Select placeholder="Choose Banner Type" value={data?.productGroup8?.orinetation} onChange={e => { handleChange({ [`productGroup8.orinetation`]: e }) }} >
						<Select.Option value={"horizontal"}>Horizontal</Select.Option>
						<Select.Option value={"vertical"}>Vertical</Select.Option>
					</Select>
				</Form.Item>
			</Col>
			{/*<Col span={6}>
				<Form.Item label="Upload Banner">
					<UploadImage
						count={1}
						value={data?.productGroup8?.url ? [data?.productGroup8?.url] : []}
						onChange={url => { handleChange({ [`productGroup8.url`]: url?.[0] }) }}
						listType="picture-card"
					/>
				</Form.Item>
	</Col>*/}
			<Col span={24}>
				{data?.productGroup8?.type === "Offer" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup8?.offerIds}
						onChange={ids => { handleChange({ [`productGroup8.offerIds`]: ids }) }}
						options={offers?.map(v => ({
							label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
							value: v._id
						}))}
					/>

				</Form.Item> : data?.productGroup8?.type === "Product" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup8?.productIds}
						onChange={ids => { handleChange({ [`productGroup8.productIds`]: ids }) }}
						options={products?.map(v => ({
							label: v.name,
							value: v._id
						}))}
					/>

				</Form.Item> : data?.productGroup8?.type === "BOGO" ? <Form.Item label="Choose Data" >
					<Select
						mode="multiple"
						placeholder="Choose Data"
						value={data?.productGroup8?.bogoIds}
						onChange={ids => { handleChange({ [`productGroup8.bogoIds`]: ids }) }}
						options={bogos?.map(v => ({
							label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
							value: v._id
						}))}
					/>

				</Form.Item> : data?.productGroup8?.type === "Category" ? <Form.Item >
					<Form.Item>
						<CategoryVariant {...{ variantDetails: data.productGroup8.category, parentKay: 'productGroup8.category', handleChange, category }} />
					</Form.Item>
				</Form.Item> : null}
			</Col>
		</Row>
	);
});



function BannerVariant({ variantDetails: data, parentKay, handleChange, offers, category: categories, bogos, products }) {
	return (
		<Fragment>
			<Table
				{...{
					bordered: true,
					size: 'small',
					showHeader: true,
					footer: null,
					tableLayout: undefined,
				}}
				pagination={{ position: ['none'] }}
				columns={
					[
						{
							title: 'Choose Banner',
							dataIndex: 'url',
							width: 60,
							render: (v, row, i) => <UploadImage
								count={1}
								value={v ? [v] : []}
								onChange={url => { handleChange({ [`${parentKay}.${i}.url`]: url?.[0] }) }}
								listType="picture-card"
							/>
						},
						{
							title: 'Choose Banner Type',
							dataIndex: 'type',
							width: 200,
							render: (v, row, i) => <Select placeholder="Choose Banner Type" value={v} onChange={e => { handleChange({ [`${parentKay}.${i}.type`]: e }) }} >
								<Select.Option value={"BOGO"}>BOGO</Select.Option>
								<Select.Option value={"Category"}>Category</Select.Option>
								<Select.Option value={"Offer"}>Offer</Select.Option>
								<Select.Option value={"Product"}>Product</Select.Option>
							</Select>
						},
						{
							title: 'Select Data',
							dataIndex: 'type',
							render: (v, row, i) => {
								if (v === "Offer") {
									return (
										<Select
											mode="multiple"
											placeholder="Choose Data"
											value={row.offerIds}
											onChange={ids => { handleChange({ [`${parentKay}.${i}.offerIds`]: ids }) }}
											options={offers?.map(v => ({
												label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
												value: v._id
											}))}
										/>
									);
								} else if (v === "Category") {
									return (
										<Select
											mode="multiple"
											placeholder="Choose Data"
											value={row.categoryIds}
											onChange={ids => { handleChange({ [`${parentKay}.${i}.categoryIds`]: ids }) }}
											filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
											options={categories?.map(v => ({
												label: v.name,
												value: v._id
											}))}
										/>
									);
								} else if (v === "Product") {
									return (
										<Select
											mode="multiple"
											placeholder="Choose Data"
											value={row.productIds}
											onChange={ids => { handleChange({ [`${parentKay}.${i}.productIds`]: ids }) }}
											filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
											options={products?.map(v => ({
												label: v.name,
												value: v._id
											}))}
										/>
									);
								}
								else {
									return (
										<Select
											placeholder="Choose Data"
											value={row.bogoIds}
											onChange={ids => { handleChange({ [`${parentKay}.${i}.bogoIds`]: ids }) }}
											filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
											options={bogos?.map(v => ({
												label: v.title,
												value: v._id
											}))}
										/>
									);
								}
							}
						},
						{
							title: 'Action',
							dataIndex: 'title',
							width: 100,
							render: (v, row, i) => (
								<Space size={10}>
									{
										i !== 0
											? <Button icon={<CloseOutlined />} shape="circle" type="dashed" className="mx-2" danger
												onClick={() => {
													handleChange({ [parentKay]: data.filter((v, ii) => i !== ii) });
												}} />
											: null
									}
									{
										i + 1 === data?.length
											? <Button icon={<PlusOutlined />} shape="circle" type="dashed" onClick={() => { handleChange({ [parentKay]: [...data, {}] }); }} />
											: null
									}
								</Space>
							)
						}
					]
				}
				dataSource={data?.length ? data?.map((v, i) => ({ ...v, key: i })) : []}
			/>
		</Fragment>

	);
}
function CategoryVariant({ variantDetails: data, parentKay, handleChange, category: categories }) {
	console.log(data, "***")
	if (!data) {
		data = [{}];
	}
	return (
		<Fragment>
			<Table
				{...{
					bordered: true,
					size: 'small',
					showHeader: true,
					footer: null,
					tableLayout: undefined,
				}}
				pagination={{ position: ['none'] }}
				columns={
					[
						{
							title: 'Choose Image',
							dataIndex: 'url',
							width: 100,
							render: (v, row, i) => {
								return (<UploadImage
									count={1}
									value={v ? [v] : []}
									onChange={url => { handleChange({ [`${parentKay}.${i}.url`]: url?.[0] }) }}
									listType="picture-card"
								/>)
							}
						},
						{
							title: 'Select Data',
							dataIndex: 'type',
							width: 100,
							render: (v, row, i) => (
								<Cascader style={{ width: '100%', }} value={row.categoryIds} options={categories} onChange={ids => { handleChange({ [`${parentKay}.${i}.categoryIds`]: ids }) }} placeholder="Choose categories" maxTagCount="responsive" showCheckedStrategy={SHOW_CHILD} />
							)
						},
						{
							title: 'Action',
							dataIndex: 'title',
							width: 100,
							render: (v, row, i) => (
								<Space size={10}>
									{
										i !== 0
											? <Button icon={<CloseOutlined />} shape="circle" type="dashed" className="mx-2" danger
												onClick={() => {
													handleChange({ [parentKay]: data.filter((v, ii) => i !== ii) });
												}} />
											: null
									}
									{
										i + 1 === data?.length
											? <Button icon={<PlusOutlined />} shape="circle" type="dashed" onClick={() => { handleChange({ [parentKay]: [...data, {}] }); }} />
											: null
									}
								</Space>
							)
						}
					]
				}
				dataSource={data?.length ? data?.map((v, i) => ({ ...v, key: i })) : []}
			/>
		</Fragment>

	);
}
