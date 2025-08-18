/* eslint-disable react-hooks/exhaustive-deps */
import { ArrowLeftOutlined, ArrowRightOutlined, CloseOutlined, DeleteOutlined, EditOutlined, EyeOutlined, LoadingOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Col, Divider, Form, Input, Modal, Popconfirm, Row, Space, Spin, Table, message } from "antd";
import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import service from "../../services/choose-us";
import util from "../../utils/util";
import Pagination from "../components/Pagination";
import UploadImage from "../../utils/UploadImage";

export default function ChooseUs() {
	const [ar, setAr] = useState({
		viewAccess: util.checkRightAccess("super-admin-access-list"),
		addAccess: util.checkRightAccess("super-admin-access-add"),
		editAccess: util.checkRightAccess("super-admin-access-edit"),
		deleteAccess: util.checkRightAccess("super-admin-access-delete"),
	});

	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(false);
	const [selected, setSelected] = useState([]);
	const [state, setState] = useState([]);
	const [qData, setQData] = useState({ page: 1, limit: 20, });
	const navigate = useNavigate();
	const addNewModalRef = useRef();
	const columns = [
		{
			title: "Heading",
			dataIndex: "heading",
		},
		{
			title: "Sub Heading",
			dataIndex: "subHeading",
		},
		{
			title: "Action",
			dataIndex: "_id",
			width: 70,
			hidden:
				!ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
			render: (v, row) => {
				return (
					<>
						{ar.deleteAccess ? (
							<Popconfirm
								title="Are you sure to delete ?"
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
						{!ar.editAccess && ar.viewAccess ? (
							<Button
								type="primary"
								size="small"
								icon={<EyeOutlined />}
								onClick={() => {
									addNewModalRef.current.openForm(row);
								}}
							/>
						) : null}
					</>
				);
			},
		},
	].filter((item) => !item.hidden);

	function list() {
		if (ar.viewAccess) {
			setLoading(true);
			service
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
		service
			.delete(id)
			.then((res) => {
				message.success(res.message);
				list();
				setSelected([]);
			})
			.catch((err) => {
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
		// title: () => (
		// 	<Search
		// 		{...{ addNewModalRef, selected, deleteData, qData, setQData, list, ar }}
		// 	/>
		// ),
		showHeader: true,
		footer: () => <Pagination {...{ qData, setQData }} />,
		rowSelection: {
			onChange: (selectedRowKeys) => {
				setSelected(selectedRowKeys);
			},
		},
		tableLayout: undefined,
	};

	useEffect(() => {
		list();
		// if (ar.viewAccess) {
		// 	serviceAuthor
		// 		.list({ isAll: 1, _id:  })
		// 		.then((res) => {
		// 			setState(res.data);
		// 		})
		// 		.catch((err) => {
		// 			message.error("Author Name Not Loaded");
		// 		});
		// }
	}, [qData.page, qData.limit]);

	return (
		<>
			<Card
				bordered={false}
				size="small"
				title={
					<>
						<Space>
							<Button
								type="dashed"
								danger
								icon={<ArrowLeftOutlined />}
								onClick={() => navigate(-1)}
							>
								Back
							</Button>
							Why Choose Us ?
						</Space>
					</>
				}
				extra={
					<>
						<Row justify="end" gutter={12}>
							<Col>
								{selected.length && ar.deleteAccess ? (
									<Popconfirm
										title="Are you sure to delete these selected Blog?"
										onConfirm={() => {
											deleteData(selected);
										}}
										okText="Yes"
										cancelText="No"
									>
										<Button
											type="primary"
											danger
											style={{ float: "right" }}
											icon={<DeleteOutlined />}
										>
											Delete Selected
										</Button>
									</Popconfirm>
								) : null}
							</Col>
							<Col>
								{data?.length < 1 ? (
									<Button
										type="primary"
										icon={<PlusOutlined />}
										onClick={() => {
											addNewModalRef.current.openForm();
										}}
									>
										Add New
									</Button>
								) : null}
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
				<AddForm ref={addNewModalRef} {...{ list, state, ar }} />
			</Card>
		</>
	);
}

// function Search({ qData, setQData, list }) {
// 	return (
// 		<Form onSubmitCapture={list}>
// 			<Row gutter={12}>
// 				<Col span={6}>
// 					<Input
// 						placeholder="Search by Location Name"
// 						value={qData.key}
// 						onChange={(e) => setQData({ ...qData, key: e.target.value })}
// 						allowClear
// 					/>
// 				</Col>
// 				<Col span={3}>
// 					<Button type="primary" htmlType="submit">
// 						Search
// 					</Button>
// 				</Col>
// 			</Row>
// 		</Form>
// 	);
// }

const AddForm = forwardRef((props, ref) => {
	const { list, ar, state } = props;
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
			setData(dt ? { ...dt } : { points: [{ key: 0, title: '', subTitle: '', icon: '' }] });
		},
	}));

	const save = () => {
		setAjxRequesting(true);
		service
			.save(data)
			.then((res) => {
				message.success(res.message);
				setOpen(false);
				list();
			})
			.catch((err) => {
				if (typeof err.message === "object") {
					let dt = err.message[Object.keys(err.message)[0]];
					message.error(dt);
				} else {
					message.error(err.message);
				}
			})
			.finally(() => {
				setAjxRequesting(false);
			});
	};

	useEffect(() => {
		if (!data._id) {
			handleChange({ slug: util.removeSpecialChars(data.name || "") });
		}
	}, [data.name]);
	return (
		<>
			<Modal
				title={(!data._id ? "Add" : "Edit") + " Data"}
				style={{ top: 20 }}
				open={open}
				okText="Save"
				onOk={save}
				okButtonProps={{ disabled: ajxRequesting }}
				onCancel={() => {
					setOpen(false);
				}}
				destroyOnClose
				maskClosable={false}
				width={1600}
				className="app-modal-body-overflow"
				footer={[
					<Button
						key="cancel"
						onClick={() => {
							setOpen(false);
						}}
					>
						Cancel
					</Button>,
					<Button key="save" type="primary" onClick={save}>
						Save
					</Button>,
				]}
			>
				<Spin
					spinning={ajxRequesting}
					indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}
				>
					<Form layout="vertical">
						<Row gutter={[12, 0]}>
							{/* <Col span={12}>
								<Form.Item label="Heading" required>
									<Input
										placeholder="The Aishwary Nigam"
										value={data.heading}
										onChange={(e) => {
											handleChange({ heading: e.target.value });
										}}
									/>
								</Form.Item>
							</Col>
							<Col span={12}>
								<Form.Item label="Sub Heading" required>
									<Input
										placeholder="Arramton"
										value={data.subHeading}
										onChange={(e) => {
											handleChange({ subHeading: e.target.value });
										}}
									/>
								</Form.Item>
							</Col> */}
							<Col span={24}>
								<Variant variantDetails={data?.points} parentKay="logo" handleChange={(newData) => handleChange({ ...data, points: newData })} />
							</Col>

							<Divider dashed />


						</Row>
					</Form>
				</Spin>
			</Modal>
		</>
	);
});


function Variant({ variantDetails: data, parentKay, handleChange }) {
	const handleFieldChange = (value, fieldName, index) => {
		const newData = data.map((item, i) => {
			if (i === index) {
				return { ...item, [fieldName]: value };
			}
			return item;
		});
		handleChange(newData, parentKay);
	};

	const handleAddRow = () => {
		handleChange([...data, { title: '', subTitle: '', icon: '' }], parentKay);
	};

	const handleRemoveRow = (index) => {
		handleChange(data.filter((_, idx) => idx !== index), parentKay);
	};

	return (
		<Table
			bordered
			size="small"
			showHeader
			footer={null}
			tableLayout={"horizontal"}
			pagination={false}

			columns={[
				{
					title: 'Icon',
					dataIndex: 'icon',
					render: (image, record, index) => (
						<UploadImage
							value={image ? [image] : []}
							onChange={(v) => handleFieldChange(v?.[0], 'icon', index)}
							listType="picture-card"
							count={1}
						/>
					),
				},
				{
					title: 'Title',
					dataIndex: 'title',
					render: (v, record, index) => (
						<Input placeholder="Enter Value" value={v} onChange={(e) => handleFieldChange(e.target.value, 'title', index)} />
					),
				},
				{
					title: 'Sub title',
					dataIndex: 'subTitle',
					render: (v, record, index) => (
						<Input placeholder="Enter Value" value={v} onChange={(e) => handleFieldChange(e.target.value, 'subTitle', index)} />
					),
				},
				{
					width: 100,
					render: (_, __, i) => (
						<>
							{i + 1 !== 5 ? (
								<Button
									icon={<PlusOutlined />}
									shape="circle"
									type="dashed"
									onClick={handleAddRow}
								/>
							) : null}
							{i + 1 === data?.length && i !== 0 ? (
								<Button
									icon={<CloseOutlined />}
									shape="circle"
									type="dashed"
									className="mx-2"
									danger
									onClick={() => handleRemoveRow(i)}
								/>
							) : null}
						</>
					),
				},
			]}
			dataSource={data}
		/>
	);
}

