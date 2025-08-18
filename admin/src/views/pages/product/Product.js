/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Card, message, Input, Tag, Typography, Tabs, Spin, notification } from "antd";
import { DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined, UploadOutlined, LoadingOutlined, CloudDownloadOutlined, PlusSquareOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import serviceProduct from "../../../services/product";
import serviceCategory from "../../../services/master"
import serviceBrand from "../../../services/brandDev"
import serviceAttribute from "../../../services/attribute"
import Pagination from "../../components/Pagination";
import util from "../../../utils/util";
import Color from "./Color";
import UploadCSV from "../../../utils/UploadCSV";

import ProductBasicDetail from "./ProductBasicDetail";


export default function Product() {
	const [ar, setAr] = useState({
		viewAccess: util.checkRightAccess("super-admin-access-list"),
		addAccess: util.checkRightAccess("super-admin-access-add"),
		editAccess: util.checkRightAccess("super-admin-access-edit"),
		deleteAccess: util.checkRightAccess("super-admin-access-delete"),
	});

	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(false);
	const [category, setCategory] = useState([])
	const [brand, setBrand] = useState([])
	const [attribute, setAttribute] = useState([])
	const [qData, setQData] = useState({ page: 1, limit: 20 });
	const addNewModalRef = useRef();
	const ModelModalRef = useRef();
	const uploadCsvModalRef = useRef();
	const [exportLoading, setExportLoading] = useState(false);
	const [api, contextHolder] = notification.useNotification();

	const openNotificationWithIcon = (type, url) => {
		api[type]({
			message: 'Exported Your Data Successfully',
			description:
				<p><a href={url} target="_blank">Click Here</a>, To download the file</p>,
			duration: 0,
		});
	};

	const columns = [
		{
			title: '#',
			width: 40,
			render: (v, row, i) => <b>{i + 1}</b>
		},
		{
			title: "Name",
			dataIndex: "name",
		},
		{
			title: "Brand Name",
			dataIndex: "brandDetails",
			width: 250,
			render: (v) => <Tag key={v?._id}>{v?.name || "UNKNOWN"}</Tag>,
		},
		{
			title: "Product Code",
			dataIndex: "productCode",
			width: 300,
		},
		// {
		// 	title: 'Varients',
		// 	dataIndex: '_id',
		// 	width: 80,
		// 	render: (v, row) => <Button type="primary" size='small' onClick={() => { ModelModalRef.current.openForm(row) }} >Varients</Button>
		// },
		{
			title: "Payment Methods",
			dataIndex: "paymentMethods",
			width: 150,
			render: (v) => v?.map(vv => <Tag key={vv}>{vv}</Tag>)
		},
		{
			title: 'Status',
			dataIndex: 'status',
			width: 100,
			render: isActive => isActive ? <Tag color='green'>Active</Tag> : <Tag color='red'>Inactive</Tag>
		},
		{
			title: "Action",
			dataIndex: "_id",
			width: 170,
			hidden: !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
			render: (v, row) => {
				return (
					<>
						{ar.deleteAccess ? (
							<Popconfirm
								title="Are you sure to delete this Product?"
								onConfirm={() => {
									deleteData(row._id);
								}}
								okText="Yes"
								cancelText="No"
							>
								<Button
									type="primary"
									size="small"
									danger
									icon={<DeleteOutlined />}
								/>
								&nbsp;
							</Popconfirm>
						) : null}

						{ar.editAccess ? (
							<Button
								type="primary"
								size="small"
								icon={<EditOutlined />}
								onClick={() => {
									addNewModalRef.current.openForm(row);
								}}
							/>
						) : null}
						{ar.viewAccess ? (
							<a href={"http://amourtrendss.com/" + row?.slug} style={{ marginLeft: "2px" }} target="_blank" rel="noreferrer"><Button
								type="primary"
								size="small"
								icon={<EyeOutlined />}
							/></a>

						) : null}
						<Popconfirm
							title="Are you sure to duplicate this Product?"
							onConfirm={() => {
								duplicateProduct(row._id);
							}}
							okText="Yes"
							cancelText="No"
						>
							<Button
								type="primary"
								size="small"
								style={{ margin: "5px 0 0 3px" }}
								icon={<PlusSquareOutlined />}
							/>
							&nbsp;
						</Popconfirm>
					</>
				);
			},
		},
	].filter((item) => !item.hidden);

	const handleExport = () => {
		setExportLoading(true);
		serviceProduct
			.export()
			.then((res) => {
				openNotificationWithIcon('success', res.data.url)
				setExportLoading(false);

			})
			.catch((err) => {
				message.error(err.message);
				setExportLoading(false);

			});
	};
	
	function list() {
		if (ar.viewAccess) {
			setLoading(true);
			serviceProduct.list(qData).then((res) => {
				setData(res.data?.map((v) => ({ ...v, key: v._id })));
				setQData({
					...qData,
					limit: res.extra.limit,
					page: res.extra.page,
					total: res.extra.total
				});
			}).finally(() => {
				setLoading(false);
			});
		}
	}

	const deleteData = (id) => {
		serviceProduct.delete(id).then((res) => {
			message.success(res.message);
			list();
		}).catch((err) => {
			message.error(err.message);
		});
	};
	const duplicateProduct = (id) => {
		serviceProduct.duplicate(id).then((res) => {
			message.success(res.message);
			list();
		}).catch((err) => {
			message.error(err.message);
		});
	};

	const tableColumns = columns?.map((item) => ({ ...item, ellipsis: false }));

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
		serviceCategory.listWithChildren({ isAll: 1 }).then(res => { setCategory(res.data || []) });
		serviceBrand.list({ isAll: 1 }).then(res => { setBrand(res.data || []) });
		serviceAttribute.list({ isAll: 1 }).then(res => { setAttribute(res.data || []) });
	}, [qData.page, qData.limit]);

	return (
		<Card
			bordered={false}
			size="small"
			title="List of Product"
			extra={
				<Row justify="end" gutter={12}>
					<Col>
						{
							ar.addAccess
								? <Button type="primary" icon={<PlusOutlined />} onClick={() => { addNewModalRef.current.openForm(); }} >
									Add New
								</Button>
								: null
						}
					</Col>
					<Col >
						{
							<Button type="primary" icon={<UploadOutlined />} onClick={() => { uploadCsvModalRef.current.openForm() }}>Bulk Upload</Button>
						}
					</Col>
					<Col >
						<Form.Item style={{ marginBottom: 0, float: 'right', marginRight: "1rem" }}>
							<Button type="primary" icon={<CloudDownloadOutlined />} onClick={handleExport} loading={exportLoading} disabled={exportLoading}>Export</Button>
						</Form.Item>

					</Col>
				</Row>
			}
		>
			{contextHolder}
			<Table
				{...tableProps}
				pagination={{ position: ["none"], pageSize: qData.limit }}
				columns={tableColumns}
				dataSource={data.length ? data : []}
				scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
			/>
			<AddForm ref={addNewModalRef} {...{ list, ar, category, brand, attribute }} />
			{/* <ModelModal ref={ModelModalRef} /> */}
			<UploadCsvModal ref={uploadCsvModalRef} {...{ list }} />
		</Card>
	);
}

function Search({ qData, setQData, list, uploadCsvModalRef }) {
	return (
		<Form onSubmitCapture={list}>
			<Row gutter={12}>
				<Col span={6}>
					<Input
						placeholder="Search by Name"
						value={qData.key}
						onChange={(e) => setQData({ ...qData, key: e.target.value })}
						allowClear
					/>
				</Col>
				<Col span={3}>
					<Button type="primary" htmlType="submit">
						Search
					</Button>
				</Col>
			</Row>
		</Form>
	);
}

const AddForm = forwardRef((props, ref) => {
	const { list, ar, category, brand, attribute } = props;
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
			setData(dt
				? {
					...dt,
					additionalInfo: dt.additionalInfo?.length ? dt.additionalInfo : [{}],
					customOffers: dt.customOffers?.length ? dt.customOffers : [{}],
				}
				: { status: true, additionalInfo: [{}], customOffers: [{}] }
			);
		},
	}));

	const save = () => {
		setAjxRequesting(true);
		serviceProduct.save({ ...data, customOffers: data.customOffers.filter(x => x.noOfSetItems) }).then((res) => {
			message.success(res.message);
			// setOpen(false);
			setData({
				...res.data,
				customOffers: res.data.customOffers?.length ? res.data.customOffers : [{}]
			})
			list();
		}).catch((err) => {
			message.error(err.message);
		}).finally(() => {
			setAjxRequesting(false);
		});
	};

	useEffect(() => {
		if (!data._id) {
			handleChange({ slug: util.removeSpecialChars(data.name) });
		}
	}, [data.name]);

	const items = [
		{
			key: '1',
			label: <div >Basic Detail</div>,
			children: <ProductBasicDetail {...{ ajxRequesting, data, handleChange, brand, attribute, category }} />,
		},
		{
			key: '2',
			label: 'Varient',
			children: <Color productDetails={data} />,
			disabled: data?._id ? false : true
		},

	];

	return (
		<>
			<Modal
				title={(!data._id ? "Add" : "Edit") + " Product"}
				style={{ top: 20 }}
				open={open}
				okText="Save"
				onOk={save}
				okButtonProps={{ disabled: ajxRequesting }}
				onCancel={() => { setOpen(false); }}
				destroyOnClose
				maskClosable={false}
				width={1600}
				className="ant-modal-fullscreen"
				footer={[
					<Button key="cancel" onClick={() => { setOpen(false); }} > Cancel </Button>,
					<Button key="save" type="primary" onClick={save}>Save</Button>
				]}
			>
				<Tabs defaultActiveKey="1" items={items} />
			</Modal>
		</>
	);
});




// const ModelModal = forwardRef((props, ref) => {
// 	const [open, setOpen] = useState(false);
// 	const [data, setData] = useState({});

// 	useImperativeHandle(ref, () => ({
// 		openForm(dt) {
// 			setOpen(true);
// 			setData(dt ? { ...dt } : { status: true });
// 		}
// 	}));

// 	return (
// 		<>
// 			<Modal
// 				title={<>Variants of <Typography.Text type="danger">{data?.name}</Typography.Text></>}
// 				style={{ top: 20 }}
// 				open={open}
// 				onCancel={() => { setOpen(false); }}
// 				destroyOnClose
// 				maskClosable={false}
// 				width={1000}
// 				footer={[
// 					<Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>
// 				]}
// 			>
// 				<Color productDetails={data} />
// 			</Modal>
// 		</>
// 	);
// });

const UploadCsvModal = forwardRef((props, ref) => {
	const { list } = props;
	const [open, setOpen] = useState(false);
	const [ajxRequesting, setAjxRequesting] = useState(false);
	const [data, setData] = useState({})

	useImperativeHandle(ref, () => ({
		openForm(dt) {
			setOpen(true);
		}
	}));

	const save = () => {
		if (data.url) {
			setAjxRequesting(true);
			serviceProduct.saveFromCSVUrl({ url: data.url?.[0] }).then((res) => {
				message.success(res.message);
				list();
				window.location.reload();
				setOpen(false);
			}).catch(err => {
				if (typeof err.message === 'object') {
					let dt = err.message[Object.keys(err.message)[0]];
					message.error(dt);
				} else {
					message.error(err.message);
				}
				console.log(err)
			}).finally(() => {
				setAjxRequesting(false);
			});
		}

	}




	return (
		<>
			<Modal
				title="Upload File (CSV)"
				style={{ top: 20 }}
				open={open}
				okText="Save"
				onCancel={() => { setOpen(false); }}
				maskClosable={false}
				width={600}
				destroyOnClose
				className="app-modal-body-overflow"
				footer={[
					<Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>,
					<Button key="save" type="primary" onClick={save} disabled={ajxRequesting}>Save</Button>
				]}
			>
				<Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}>
					<UploadCSV
						value={data.url}
						onChange={(v, i) => {
							setData({ ...data, url: v });
						}}
						count={1} />
				</Spin>
			</Modal>
		</>
	);
});
