/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, Space, message, Input, Avatar, Tag, Select } from "antd";
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, UploadOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import serviceBrandDev from "../../../services/brandDev";
import Pagination from "../../components/Pagination";
import util from "../../../utils/util";
import UploadImage from "../../../utils/UploadImage";

export default function BrandDev() {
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
			title: "Name",
			dataIndex: "logoUrl",
			render: (v, row) => <Space> <Avatar src={v} /> {row.name}</Space>,
		},
		
		
		{
			title: "Action",
			dataIndex: "_id",
			width: 80,
			hidden: !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
			render: (v, row) => {
				return (
					<Space size={6}>
						{
							ar.deleteAccess
								? <Popconfirm title="Are you sure to delete this brand?" onConfirm={() => { deleteData(row._id); }} okText="Yes" cancelText="No" >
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
			serviceBrandDev .list(qData).then((res) => {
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
		serviceBrandDev .delete(id).then((res) => {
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
		<>
			<Card
				bordered={false}
				size="small"
				title="List of Brands"
				extra={
					<>
						<Row justify="end" gutter={12}>
							<Col>
								{
									ar.addAccess
										? <Button type="primary" icon={<PlusOutlined />} onClick={() => { addNewModalRef.current.openForm(); }} > Add New </Button>
										: null
								}
							</Col>
						</Row>
					</>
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
		</>
	);
}

function Search({ qData, setQData, list }) {
	return (
		<Form onSubmitCapture={list}>
			<Row gutter={12}>
				<Col span={6}>
					<Input
						placeholder="Search by name"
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
	const { list, ar } = props;
	const [open, setOpen] = useState(false);
	const [data, setData] = useState({});
	const [ajxRequesting, setAjxRequesting] = useState(false);

	const handleChange = (value) => {
		if (ar.addAccess || ar.editAccess) {
			setData({ ...data, ...value });
		}
	};

	useImperativeHandle(ref, () => ({
		openForm(dt) {
			setOpen(true);
			setData(dt ? { ...dt } : { status: true });
		},
	}));

	const save = () => {
		setAjxRequesting(true);
		serviceBrandDev .save(data).then((res) => {
			message.success(res.message);
			setOpen(false);
			list();
		}).catch((err) => {
			if (typeof err.message === "object") {
				let dt = err.message[Object.keys(err.message)[0]];
				message.error(dt);
			} else {
				message.error(err.message);
			}
		}).finally(() => {
			setAjxRequesting(false);
		});
	};

	useEffect(() => {
		if (!data._id) {
			handleChange({ code: util.removeSpecialChars(data.name)?.toUpperCase() })
		}
	}, [data.name]);

	return (
		<>
			<Modal
				title={(!data._id ? "Add" : "Edit") + " Brand"}
				style={{ top: 20 }}
				open={open}
				okText="Save"
				onOk={save}
				okButtonProps={{ disabled: ajxRequesting }}
				onCancel={() => { setOpen(false); }}
				destroyOnClose
				maskClosable={false}
				width={500}
				footer={[
					<Button key="cancel" onClick={() => { setOpen(false); }} > Cancel </Button>,
					<Button key="save" type="primary" onClick={save}> Save </Button>
				]}
			>
				<Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} >
					<Form layout="vertical">
						<Row gutter={[12, 0]}>
							{/* <Col span={24}>
								<Form.Item label="Brand Name" required>
									<Input placeholder="EX:- Jockey" value={data.name} onChange={(e) => { handleChange({ name: e.target.value }); }} />
								</Form.Item>
							</Col> */}
							{/* <Col span={24}>
								<Form.Item label="Code" required>
									<Input placeholder="EX:- JOCK-112" value={data.code} onChange={(e) => { handleChange({ code: util.removeSpecialChars(e.target.value)?.toUpperCase() }); }} />
								</Form.Item>
							</Col> */}
							<Col span={24}>
								<Form.Item label="Logo" required>
									<UploadImage value={data.logoUrl ? [data.logoUrl] : []}
										onChange={(v) => { setData({ ...data, logoUrl: v?.[0] }); }}
										listType="picture"
										uploadButton={
											<Tag style={{ width: "100%", padding: 10 }}>
												<Button block size="large" type="link" icon={<UploadOutlined />}>Upload Logo</Button>
											</Tag>
										}
									/>
								</Form.Item>
							</Col>
							{/* <Col span={24}>
								<Form.Item label="Status" required>
									<Select value={data?.status} placeholder="Choose" onChange={e => { handleChange({ status: e }) }} >
										<Select.Option value={true}>Active</Select.Option>
										<Select.Option value={false}>Inactive</Select.Option>
									</Select>
								</Form.Item>
							</Col> */}
						</Row>
					</Form>
				</Spin>
			</Modal>
		</>
	);
});