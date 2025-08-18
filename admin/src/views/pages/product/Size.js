/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, Space, message, Input, Divider, Select, Tag } from "antd";
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, CloseOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef, Fragment } from "react";
import serviceSize from "../../../services/size";
import Pagination from "../../components/Pagination";
import util from "../../../utils/util";
import service from "../../../services/sizeCategory";

export default function Size() {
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
	const columns = [
		{
			title: '#',
			width: 40,
			render: (v, row, i) => <b>{i + 1}</b>
		},
		{
			title: "Number",
			dataIndex: "number",
			width: 150,
		},
		{
			title: "Code",
			dataIndex: "code",
			width: 150,
		},
		{
			title: "Type",
			dataIndex: "type",
			width: 150,
			render: (v) => {
				if (v === "withoutCup") {
					return <span>None</span>
				} else {
					return <span>With Cup</span>
				}
			}
		},
		{
			title: "Cup Size",
			dataIndex: "cup",
			render: (v) => v?.map((vv) => <Tag key={vv?._id}>{vv?.name || "UNKNOWN"}</Tag>),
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
		title: () => <Search {...{ addNewModalRef, deleteData, qData, setQData, list, ar }} />,
		showHeader: true,
		footer: () => <Pagination {...{ qData, setQData }} />,
		tableLayout: undefined
	};

	useEffect(() => {
		list();
	}, [qData.page, qData.limit]);

	return (
		<Card
			bordered={false}
			size="small"
			title="List of Sizes"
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
			<AddForm ref={addNewModalRef} {...{ list, ar }} />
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
					<Input placeholder="Search by Number/ Code/ Type" defaultValue={qData.key} onChange={e => onChange(e.target.value, "key")} allowClear />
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
	const [sizeCategory, setSizeCategory] = useState([]);
	const handleChange = (value) => {
		if (ar.addAccess || ar.editAccess) {
			Object.entries(value).forEach(ent => {
				let varDt = data;
				const k = ent[0];
				const v = ent[1];
				let keys = k.split('.');
				for (let i = 0; i < keys?.length; i++) {
					if (i + 1 === keys?.length) {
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
			setData(dt ? { ...dt, cup: dt?.cup?.length ? dt.cup : [] } : { cup: [{}] });
		},
	}));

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
	}, [])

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
				title={(!data._id ? "Add" : "Edit") + " Sizes"}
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
							<Col span={8}>
								<Form.Item label="Size Number" required>
									<Input placeholder="Ex:- 32" value={data.number} onChange={(e) => { handleChange({ number: e.target.value }); }} />
								</Form.Item>
							</Col>
							<Col span={8}>
								<Form.Item label="Code" required>
									<Input placeholder="EX:- 32" value={data.code} onChange={(e) => { handleChange({ code: util.removeSpecialChars(e.target.value)?.toUpperCase() }); }} />
								</Form.Item>
							</Col>
							<Col span={8}>
								<Form.Item label="Size Type" required>
									<Select value={data?.type} placeholder="Select The Type" onChange={e => { handleChange({ type: e, cup: data.type === "withoutCup" ? [] : (data.cup?.length ? data.cup : [{}]) }) }} >
										<Select.Option value="withCup">With Cup</Select.Option>
										<Select.Option value="withoutCup">None</Select.Option>
									</Select>
								</Form.Item>
							</Col>
							<Col span={24}>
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
							{
								data?.type === "withCup"
									? <Col span={24}>
										<Form.Item>
											<Variant {...{ variantDetails: data.cup, parentKay: 'cup', handleChange }} />
										</Form.Item>
									</Col>
									: null
							}
						</Row>
					</Form>
				</Spin>
			</Modal>
		</>
	);
});

function Variant({ variantDetails: data, parentKay, handleChange }) {
	return (
		<Fragment>
			<Divider orientation="left">Cup Sizes</Divider>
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
							title: 'Cup Type',
							dataIndex: 'name',
							width: 300,
							render: (v, row, i) => <Input placeholder="A,B,C,D,E, etc" value={v} onChange={(e) => { handleChange({ [`${parentKay}.${i}.name`]: e.target.value }) }} />
						},
						{
							title: 'Code',
							dataIndex: 'code',
							width: 300,
							render: (v, row, i) => <Input placeholder="Code" value={v} onChange={(e) => { handleChange({ [`${parentKay}.${i}.code`]: util.removeSpecialChars(e.target.value).toUpperCase() }) }} />
						},
						{
							title: 'Action',
							dataIndex: 'name',
							width: 100,
							render: (v, row, i) => {
								return (
									<Space size={10}>
										{
											i !== 0
												? <Button icon={<CloseOutlined />} shape="circle" type="dashed" className="mx-2" danger
													onClick={() => {
														handleChange({ [parentKay]: data.filter((vv, ii) => ii !== i) });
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
						}
					]
				}
				dataSource={data?.length ? data?.map((v, i) => ({ ...v, key: i })) : []}
			/>
		</Fragment>
	);
}