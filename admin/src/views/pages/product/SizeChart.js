/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, Space, message, Input, Divider, Select, Tag } from "antd";
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, CloseOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef, Fragment } from "react";
import serviceSize from "../../../services/size-chart";
import Pagination from "../../components/Pagination";
import util from "../../../utils/util";
import service from "../../../services/sizeCategory";

export default function SizeChart() {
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
	const [sizeCategory, setSizeCategory] = useState([]);

	const columns = [
		{
			title: '#',
			width: 40,
			render: (v, row, i) => <b>{i + 1}</b>
		},
		{
			title: "Size Category Name",
			dataIndex: "sizeCatName",
			width: 150,
		},
		{
			title: "Size",
			dataIndex: "rowData",
			width: 150,
			render: (v) => <span>{v["Size"]}</span>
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
			serviceSize.list(qData).then((res) => {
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
		serviceSize.delete(id).then((res) => {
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
		title: () => <Search {...{ addNewModalRef, deleteData, qData, setQData, list, ar, sizeCategory }} />,
		showHeader: true,
		footer: () => <Pagination {...{ qData, setQData }} />,
		tableLayout: undefined
	};

	const fetchSizeCategories = () => {
		service.list({ isAll: 1 })
			.then(res => {
				setSizeCategory(res.data);
			})
			.catch(err => {
				message.error(err.message);
			})
	}
	useEffect(() => {
		fetchSizeCategories()
	}, []);
	useEffect(() => {
		list();
	}, [qData.page, qData.limit]);

	return (
		<Card
			bordered={false}
			size="small"
			title="List of Sizes Chart Rows"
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
			<AddForm ref={addNewModalRef} {...{ list, ar, sizeCategory }} />
		</Card>
	);
}

function Search({ qData, setQData, list, sizeCategory }) {
	return (
		<Form onSubmitCapture={list}>
			<Row gutter={12}>
					<Select
						placeholder="Search Your Size Category"
						filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
						value={qData?.sizeCategoryId}
						onChange={(e) => setQData({ sizeCategoryId: e })}
						allowClear
						options={sizeCategory?.map(v => ({ value: v?._id, label: v?.name }))}
						style={{width:"20%"}}
					/>
				<Col span={3}>
					<Button type="primary" htmlType="submit"> Search </Button>
				</Col>
			</Row>
		</Form>
	);
}

const AddForm = forwardRef((props, ref) => {
	const { list, ar, sizeCategory } = props;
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
			setData(dt ? { ...dt } : {});
		},
	}));

	const save = () => {
		setAjxRequesting(true);
		serviceSize.save(data).then((res) => {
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
				title={(!data._id ? "Add" : "Edit") + " Sizes Chart Row"}
				style={{ top: 20 }}
				open={open}
				okText="Save"
				onOk={save}
				okButtonProps={{ disabled: ajxRequesting }}
				onCancel={() => { setOpen(false); }}
				destroyOnClose
				maskClosable={false}
				width={600}
				footer={[
					<Button key="cancel" onClick={() => { setOpen(false); }} > Cancel </Button>,
					<Button key="save" type="primary" onClick={save}> Save </Button>
				]}
			>
				<Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} >
					<Form layout="vertical">
						<Row gutter={[12, 0]}>
							<Col span={12}>
								<Form.Item label="Size Category" required>
									<Select
										placeholder="Select Your Size Category"
										filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
										value={data?.sizeCategoryId}
										onChange={e => { handleChange({ sizeCategoryId: e }); }}
										options={sizeCategory?.map(v => ({ value: v?._id, label: v?.name }))}
									/>
								</Form.Item>
							</Col>
							{/*<Col span={12}>
								<Form.Item label="Size" required>
									<Input placeholder="Ex:- 32 A" value={data.size} onChange={(e) => { handleChange({ size: e.target.value }); }} />
								</Form.Item>
			</Col>*/}
							<Col span={12}>
								<Form.Item label="Status" >
									<Select value={data.status} onChange={e => { handleChange({ status: e }) }} >
										<Select.Option value={true}>Active</Select.Option>
										<Select.Option value={false}>Inactive</Select.Option>
									</Select>
								</Form.Item>
							</Col>
							{/*<Col span={12}>
								<Form.Item label="Under Bust in Cm" >
									<Input placeholder="59 - 62" value={data.underBustInCm} onChange={(e) => { handleChange({ underBustInCm: e.target.value }); }} suffix="cm" />
								</Form.Item>
							</Col>
							<Col span={12}>
								<Form.Item label="Under Bust in Inches" >
									<Input placeholder="23.2 - 24.2" value={data.underBustInInch} onChange={(e) => { handleChange({ underBustInInch: e.target.value }); }} suffix="inch" />
								</Form.Item>
							</Col>
							<Col span={12}>
								<Form.Item label="Over Bust in Cm" >
									<Input placeholder="59 - 62" value={data.overBustInCm} onChange={(e) => { handleChange({ overBustInCm: e.target.value }); }} suffix="cm" />
								</Form.Item>
							</Col>
							<Col span={12}>
								<Form.Item label="Over Bust in Inches" >
									<Input placeholder="23.2 - 24.2" value={data.overBustInInch} onChange={(e) => { handleChange({ overBustInInch: e.target.value }); }} suffix="inch" />
								</Form.Item>
		</Col>*/}
							{sizeCategory?.find(val => val._id === data.sizeCategoryId)?.labels?.map(v => (
								<Col span={12} key={v}>
									<Form.Item label={v} >
										<Input placeholder="Enter data for cell" value={data.rowData?.[v]} onChange={(e) => { handleChange({ [`rowData.${v}`]: e.target.value }); }} />
									</Form.Item>
								</Col>
							))}

						</Row>
					</Form>
				</Spin>
			</Modal>
		</>
	);
});

