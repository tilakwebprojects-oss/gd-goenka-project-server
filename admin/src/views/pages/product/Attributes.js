/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, message, Input, Select, Tag, Typography, Space, Cascader } from "antd";
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import serviceAttribute from "../../../services/attribute";
import Pagination from "../../components/Pagination";
import util from "../../../utils/util";
import serviceCategory from "../../../services/master"
import serviceSizeCategory from "../../../services/sizeCategory";

const { SHOW_CHILD } = Cascader;

export default function Attributes() {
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
	const [category, setCategory] = useState([])
	const columns = [
		{
			title: '#',
			width: 40,
			render: (v, row, i) => <b>{i + 1}</b>
		},
		{
			title: "Name",
			dataIndex: "name",
			width: 300,
		},
		{
			title: "Code",
			dataIndex: "code",
			width: 300,
		},
		{
			title: "Description",
			dataIndex: "description",
			render: v => <Typography.Paragraph style={{ marginBottom: 0 }} ellipsis={{ rows: 1, expandable: true }}>{v}</Typography.Paragraph>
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
								? <Popconfirm title="Are you sure to delete this attribute?" onConfirm={() => { deleteData(row._id); }} okText="Yes" cancelText="No" >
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
			serviceAttribute
				.list(qData)
				.then((res) => {
					setData(res.data?.map((v) => ({ ...v, key: v._id })));
					setQData({
						...qData,
						limit: res.extra.limit,
						page: res.extra.page,
						total: res.extra.total,
					});
				})
				.catch((err) => { })
				.finally(() => {
					setLoading(false);
				});
		}
	}

	const deleteData = (id) => {
		serviceAttribute.delete(id).then((res) => {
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
		serviceSizeCategory.list({ isAll: 1 }).then(res => { setCategory(res.data || []) });
	}, [qData.page, qData.limit]);

	return (
		<Card
			bordered={false}
			size="small"
			title="List of Attributes"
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
			<AddForm ref={addNewModalRef} {...{ list, ar, category }} />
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
					<Input placeholder="Search by name | code" defaultValue={qData.key} onChange={e => onChange(e.target.value, "key")} allowClear onSearch={list} />
				</Col>
				<Col span={3}>
					<Button type="primary" htmlType="submit"> Search </Button>
				</Col>
			</Row>
		</Form>
	);
}

const AddForm = forwardRef((props, ref) => {
	const { list, ar, category } = props;
	const [open, setOpen] = useState(false);
	const [data, setData] = useState({});
	const [ajxRequesting, setAjxRequesting] = useState(false);

	const handleChange = (value) => {
		if (ar.addAccess || ar.editAccess) {
			setData({ ...data, ...value });
		}
	}

	useImperativeHandle(ref, () => ({
		openForm(dt) {
			setOpen(true);
			setData(dt ? { ...dt } : { cup: [{}] });
		},
	}));

	const save = () => {
		setAjxRequesting(true);
		serviceAttribute.save(data).then((res) => {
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
			handleChange({ code: util.removeSpecialChars(data?.name || "") });
		}
	}, [data?.name]);

	return (
		<>
			<Modal
				title={(!data._id ? "Add" : "Edit") + " Attributes"}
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
					<Button key="cancel" onClick={() => { setOpen(false); }} >Cancel</Button>,
					<Button key="save" type="primary" onClick={save}>Save</Button>,
				]}
			>
				<Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} >
					<Form layout="vertical">
						<Row gutter={[12, 0]}>
							<Col span={12}>
								<Form.Item label="Name" required>
									<Input placeholder="Name" value={data.name} onChange={(e) => { handleChange({ name: e.target.value }); }} />
								</Form.Item>
							</Col>
							<Col span={12}>
								<Form.Item label="Code" required>
									<Input placeholder="Code" value={data.code} onChange={(e) => { handleChange({ code: util.removeSpecialChars(e.target.value) }); }} />
								</Form.Item>
							</Col>
							<Col span={24}>
								<Form.Item label="Description" required>
									<Input.TextArea placeholder="Description" value={data.description} onChange={(e) => { handleChange({ description: e.target.value }); }} />
								</Form.Item>
							</Col>
							<Col span={24}>
								<Form.Item label='Choose Category' required>
									<Select
										mode="multiple"
										placeholder="Choose Data"
										value={data?.sizeCategoryIds}
										onChange={e => { handleChange({ sizeCategoryIds: e }); }}
										options={category?.map(v => ({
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