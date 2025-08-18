/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, Space, message, Input, Divider, Select, Tag, Avatar } from "antd";
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, CloseOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef, Fragment } from "react";
import service from "../../../services/type";
import Pagination from "../../components/Pagination";
import util from "../../../utils/util";
import UploadImage from "../../../utils/UploadImage";

export default function Type({ parentId = null }) {
	const [ar, setAr] = useState({
		viewAccess: util.checkRightAccess("super-admin-access-list"),
		addAccess: util.checkRightAccess("super-admin-access-add"),
		editAccess: util.checkRightAccess("super-admin-access-edit"),
		deleteAccess: util.checkRightAccess("super-admin-access-delete"),
	});

	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(false);
	const [qData, setQData] = useState({ page: 1, limit: 20, parentId });
	const addNewModalRef = useRef();
	const subTypeModalRef = useRef();
	const columns = [
		{
			title: '#',
			width: 40,
			render: (v, row, i) => <b>{i + 1}</b>
		},

		{
			title: "Name",
			dataIndex: "name",
			width: 150,
		},
		{
			title: "Sub Type",
			dataIndex: "_id",
			width: 150,
			render: (v) => (<Button type="primary" size="small" onClick={() => { subTypeModalRef.current.openForm({ _id: v }); }} >Sub Types</Button>),
			hidden: parentId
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
								? <Popconfirm title="Are you sure to delete ?" onConfirm={() => { deleteData(row._id); }} okText="Yes" cancelText="No" >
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

	return (
		<Card
			bordered={false}
			size="small"
			title={parentId ? "List of sub types" : "List of Type"}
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
			<AddForm ref={addNewModalRef} {...{ list, ar, parentId }} />
			<SubTypesModal ref={subTypeModalRef} {...{ list, ar }} />
		</Card>
	);
}

function Search({ qData, setQData, list }) {
	return (
		<Form onSubmitCapture={list}>
			<Row gutter={12}>
				<Col span={6}>
					<Input placeholder="Search by Name" value={qData.key} onChange={(e) => setQData({ ...qData, key: e.target.value })} allowClear />
				</Col>
				<Col span={3}>
					<Button type="primary" htmlType="submit"> Search </Button>
				</Col>
			</Row>
		</Form>
	);
}

const AddForm = forwardRef((props, ref) => {
	const { list, ar, parentId } = props;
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
		service.save({ ...data, parentId }).then((res) => {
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
			handleChange({ slug: util.removeSpecialChars(data.name) });
		}
	}, [data.name]);
	return (
		<>
			<Modal
				title={(!data._id ? "Add" : "Edit") + " Type"}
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
						<Row gutter={[24, 24]}>
							<Col span={12}>
								<Form.Item label="Name" required>
									<Input placeholder="Ex:- Commercial/Residential" value={data.name} onChange={(e) => { handleChange({ name: e.target.value }); }} />
								</Form.Item>
							</Col>

							<Col span={12}>
								<Form.Item label="Slug" required>
									<Input placeholder="ex: green" value={data.slug} onChange={(e) => { handleChange({ slug: util.removeSpecialChars(e.target.value) }); }} />
								</Form.Item>
							</Col>
							<Col span={12}>
							<Form.Item label="Image" required>
								<UploadImage
									value={data.img ? [data.img] : []}
									onChange={(v) => {
										setData({ ...data, img: v?.[0] })
									}}
									listType="picture-card"
									count={1}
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


const SubTypesModal = forwardRef((props, ref) => {
	const [open, setOpen] = useState(false);
	const [data, setData] = useState({});
	const [ajxRequesting, setAjxRequesting] = useState(false);


	useImperativeHandle(ref, () => ({
		openForm(dt) {
			setOpen(true);
			setData(dt ? { ...dt } : {});
		},
	}));

	const save = () => {
	};

	return (
		<>
			<Modal
				style={{ top: 20 }}
				open={open}
				okText="Save"
				onOk={save}
				okButtonProps={{ disabled: ajxRequesting }}
				onCancel={() => { setOpen(false); }}
				destroyOnClose
				maskClosable={false}
				width={1400}
				footer={null}
			>
				<Type parentId={data._id} />
			</Modal>
		</>
	);
});

