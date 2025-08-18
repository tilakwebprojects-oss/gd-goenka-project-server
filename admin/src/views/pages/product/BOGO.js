/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, Space, message, Input, Divider, Select, Tag, Typography } from "antd";
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, CloseOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef, Fragment } from "react";
import service from "../../../services/BOGO";
import productService from "../../../services/product";
import Pagination from "../../components/Pagination";
import util from "../../../utils/util";

export default function BOGO() {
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
	const [products, setProducts] = useState([]);


	const columns = [
		{
			title: '#',
			width: 10,
			render: (v, row, i) => <b>{i + 1}</b>
		},
		{
			title: "Title",
			dataIndex: "title",
			width: 60,
		},

		{
			title: "Offer Products",
			dataIndex: "products",
			width: 150,
			render: (v) => {
				return v.map(vv => <Tag>{vv.name}</Tag>)
			}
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
			width: 30,
			hidden: !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
			render: (v, row) => {
				return (
					<Space size={6}>
						{
							ar.deleteAccess
								? <Popconfirm title="Are you sure to delete this size?" onConfirm={() => { deleteData(row._id); }} okText="Yes" cancelText="No" >
									<Button type="primary" size="small" danger icon={<DeleteOutlined />} />
								</Popconfirm>
								: null
						}
						{
							ar.editAccess
								? <Button type="primary" size="small" icon={<EditOutlined />} onClick={() => { addNewModalRef.current.openForm(row); }} />
								: null
						}
						{
							!ar.editAccess && ar.viewAccess
								? <Button type="primary" size="small" icon={<EyeOutlined />} onClick={() => { addNewModalRef.current.openForm(row); }} />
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
			service.list(qData).then((res) => {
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
		service.delete(id).then((res) => {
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
		tableLayout: undefined
	};

	useEffect(() => {
		list();
	}, [qData.page, qData.limit]);

	useEffect(() => {
		productService.list({ isAll: 1, status: 1, excludeAlreadyBOGO: 1 }).then(({ data }) => {
			setProducts(data || []);
		}).catch(err => { });
	}, []);

	return (
		<Card
			bordered={false}
			size="small"
			title="List of BOGO Offers"
			extra={
				<Row justify="end" gutter={12}>
					<Col>
						{
							ar.addAccess
								? <Button type="primary" icon={<PlusOutlined />} onClick={() => { addNewModalRef.current.openForm(); }} >Add New</Button>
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
			<AddForm ref={addNewModalRef} {...{ list, ar, products }} />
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
					<Input placeholder="Search by Name" defaultValue={qData.key} onChange={e => onChange(e.target.value, "key")} allowClear />
				</Col>
				<Col span={3}>
					<Button type="primary" htmlType="submit"> Search </Button>
				</Col>
			</Row>
		</Form>
	);
}

const AddForm = forwardRef((props, ref) => {
	const { list, ar } = props;
	const [open, setOpen] = useState(false);
	const [data, setData] = useState({});
	const [ajxRequesting, setAjxRequesting] = useState(false);
	const [products, setProducts] = useState([]);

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
			setData(dt ? { ...dt } : {});
		},
	}));


	const save = () => {
		setAjxRequesting(true);
		service.save(data).then((res) => {
			message.success(res.message);
			setOpen(false);
			list();
		}).catch((err) => {
			message.error(err.message);
		}).finally(() => {
			setAjxRequesting(false);
		});
	};

	useEffect(() => {
		if (!data._id) {
			handleChange({ slug: util.removeSpecialChars(data.title) });
		}
	}, [data.title]);

	useEffect(() => {
		productService.list({ isAll: 1, status: 1, excludeAlreadyBOGO: data?._id ? 0 : 1 }).then(({ data }) => {
			setProducts(data || []);
		}).catch(err => { });
	}, [open]);
	return (
		<>
			<Modal
				title={(!data._id ? "Add" : "Edit") + " a BOGO"}
				style={{ top: 20 }}
				open={open}
				okText="Save"
				onOk={save}
				okButtonProps={{ disabled: ajxRequesting }}
				onCancel={() => { setOpen(false); }}
				destroyOnClose
				maskClosable={false}
				width={800}
				footer={[
					<Button key="cancel" onClick={() => { setOpen(false); }} > Cancel </Button>,
					<Button key="save" type="primary" onClick={save}> Save </Button>
				]}
			>
				<Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} >
					<Form layout="vertical">
						<Row gutter={[12, 0]}>
							<Col span={12}>
								<Form.Item label="Title" required>
									<Input placeholder="Buy 2 Get 3 Free" value={data.title} onChange={(e) => { handleChange({ title: e.target.value }); }} />
								</Form.Item>
							</Col>
							<Col span={12}>
								<Form.Item label="Slug" required>
									<Input placeholder="buy-2-get-3-free" value={data.slug} onChange={(e) => { handleChange({ slug: util.removeSpecialChars(e.target.value) }); }} />
								</Form.Item>
							</Col>
							<Col span={8}>
								<Form.Item label="Min Quantity" required>
									<Input placeholder="2" value={data.minQuantity} onChange={(e) => { handleChange({ minQuantity: e.target.value }); }} />
								</Form.Item>
							</Col>
							<Col span={8}>
								<Form.Item label="Free Quantity" required>
									<Input placeholder="5" value={data.freeQuantity} onChange={(e) => { handleChange({ freeQuantity: e.target.value }); }} />
								</Form.Item>
							</Col>
							<Col span={8}>
								<Form.Item label="Status" required>
									<Select placeholder="Choose status" value={data.status} onChange={e => { handleChange({ status: e }) }} >
										<Select.Option value={true}>Active</Select.Option>
										<Select.Option value={false}>Inactive</Select.Option>
									</Select>
								</Form.Item>
							</Col>
							<Col span={24}>
								<Form.Item label="Products" required>
									<Select
										mode="multiple"
										filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
										placeholder="Choose products"
										value={data.productIds}
										onChange={(e) => { handleChange({ productIds: e }); }}
										options={products?.map(v => ({
											label: v.name,
											value: v._id
										}))}
									/>
								</Form.Item>
							</Col>
						</Row>
					</Form>
				</Spin>
			</Modal>
		</>
	);
});

