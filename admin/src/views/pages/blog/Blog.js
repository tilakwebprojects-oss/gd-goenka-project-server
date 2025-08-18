/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, Space, message, Input, Select, Image, DatePicker, Tag, Typography } from "antd";
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined, UploadOutlined, CloseOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import TinyMce from "../../../utils/TinyMce"
import dayjs from 'dayjs';
import serviceBlog from "../../../services/blog";
import serviceAuthor from "../../../services/author";
import serviceCategory from "../../../services/blogCategory";
import serviceProperty from "../../../services/project";
import Pagination from "../../components/Pagination";
import util from "../../../utils/util";
import { useNavigate } from "react-router-dom";
import UploadImage from "../../../utils/UploadImage";
import moment from "moment";

export default function Blog({ authorId, categoryId, propertyId }) {
	const [ar, setAr] = useState({
		viewAccess: util.checkRightAccess("super-admin-access-list"),
		addAccess: util.checkRightAccess("super-admin-access-add"),
		editAccess: util.checkRightAccess("super-admin-access-edit"),
		deleteAccess: util.checkRightAccess("super-admin-access-delete"),
	});

	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(false);
	const [selected, setSelected] = useState([]);
	const [relatedBlog, setRelatedBlog] = useState([]);
	const [state, setState] = useState([]);

	const [category, setCategory] = useState([]);
	const [property, setProperty] = useState([]);
	const [qData, setQData] = useState({ page: 1, limit: 20, authorId, categoryId, propertyId });
	const navigate = useNavigate();
	const addNewModalRef = useRef();
	const columns = [
		{
			title: "Feature Image",
			dataIndex: "featureImgUrl",
			width: 220,
			render: (v) => <Image src={v} height={100} />,
		},
		// {
		// 	title: "Title",
		// 	dataIndex: "title",
		// 	width: 300,
		// 	render: (v, row) => (<>{v}<Typography.Text strong> --by {row.authorDetails.name}</Typography.Text></>)
		// },
		{
			title: "Short Description",
			dataIndex: "shortDescription",
			render: (v) => <Typography.Paragraph ellipsis={{ rows: 2, expandable: true }}>{v}</Typography.Paragraph>
		},
		// {
		// 	title: "Category",
		// 	dataIndex: "categoryDetails",
		// 	render: (v) => v?.name,
		// 	width: 150
		// },
		{
			title: "Date",
			dataIndex: "date",
			render: (v) => moment(new Date(v)).format("DD MMM YYYY"),
			width: 150
		},
		{
			title: "Action",
			dataIndex: "_id",
			width: 70,
			hidden: !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
			render: (v, row) => {
				return (
					<>
						{ar.deleteAccess ? (
							<Popconfirm
								title="Are you sure to delete this Blog?"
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
			serviceBlog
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
		serviceBlog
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
		title: () => (
			<Search
				{...{ addNewModalRef, selected, deleteData, qData, setQData, list, ar }}
			/>
		),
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

		serviceBlog
			.list({ isAll: 1, })
			.then((res) => {
				setRelatedBlog(res.data);
			})
			.catch((err) => {
				message.error("Author data not Loaded");
			});

			serviceAuthor
			.list({ isAll: 1, })
			.then((res) => {
				setState(res.data);
			})
			.catch((err) => {
				message.error("Author data not Loaded");
			});

		// if (ar.viewAccess) {
		// 	serviceCategory
		// 		.list({ isAll: 1, _id: categoryId })
		// 		.then((res) => {
		// 			setCategory(res.data);
		// 		})
		// 		.catch((err) => {
		// 			message.error("Blog data not Loaded");
		// 		});
		// }
		// if (ar.viewAccess) {
		// 	serviceProperty
		// 		.list({ isAll: 1, _id: propertyId })
		// 		.then((res) => {
		// 			setProperty(res.data);
		// 		})
		// 		.catch((err) => {
		// 			message.error("Property Data not Loaded");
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
							List of Blogs
						</Space>
					</>
				}
				extra={
					<>
						<Row justify="end" gutter={12}>
							<Col>
								{selected.length && ar.deleteAccess ? (
									<Popconfirm
										title="Are you sure to delete these selected images?"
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
								{ar.addAccess ? (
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
				<AddForm ref={addNewModalRef} {...{ list, relatedBlog, ar, state,category, property }} />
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
						placeholder="Search by Title"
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
	const { list, ar, authorId, relatedBlog,  state,category, categoryId, property } = props;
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
			console.log(dt, "???")
			setOpen(true);
			setData(dt ? { ...dt } : { authorId, popularTags: [{}] });
			// if (dt) {
			// 	setAjxRequesting(true);
			// 	serviceBlog.details(dt._id).then(res => {
			// 		setData({ ...res.data });
			// 	}).catch(err => {
			// 		message.error("Blog details data not loaded");
			// 	}).finally(() => {
			// 		setAjxRequesting(false);
			// 	});
			// } else {
			// 	setData({ authorId });
			// }
		},
	}));

	const save = () => {
		setAjxRequesting(true);
		serviceBlog
			.save(data)
			.then((res) => {
				message.success(res.message);
				setOpen(false);
				list();
			})
			.catch((err) => {
				message.error(err.message);
			})
			.finally(() => {
				setAjxRequesting(false);
			});
	};

	useEffect(() => {
		if (!data._id) {
			handleChange({ slug: util.removeSpecialChars(data.title || "") });
		}
	}, [data.title]);

	return (
		<>
			<Modal
				title={(!data._id ? "Add" : "Edit") + " Blog"}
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
				width={1400}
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
							<Col span={3}>
								<Form.Item label="Select Author" required>
									<Select
										placeholder="Select Your Author"
										value={data.authorId}
										onChange={(v) => {
											handleChange({ authorId: v });
										}}
										options={state.map((v) => ({
											value: v._id,
											label: v.name,
										}))}
									></Select>
								</Form.Item>
							</Col>
							{/* <Col span={3}>
								<Form.Item label="Select Category" required>
									<Select
										placeholder="Select Your Category"
										value={data.categoryId}
										onChange={(v) => {
											handleChange({ categoryId: v });
										}}
										options={category.map((v) => ({
											value: v._id,
											label: v.name,
										}))}
									></Select>
								</Form.Item>
							</Col> */}
							{/* <Col span={4}>
								<Form.Item label="Select Feature Property" required>
									<Select
										placeholder="Select Your Property"
										mode="multiple"
										value={data.propertyId}
										onChange={(v) => {
											handleChange({ propertyId: v });
										}}
										options={property.map((v) => ({
											value: v._id,
											label: v.title,
										}))}
									></Select>
								</Form.Item>
							</Col> */}
							<Col span={3}>
								<Form.Item label="Date" required>
									<DatePicker
										placeholder="Select The Blog Post Date"
										defaultValue={
											data.date &&
											dayjs(moment(data.date).format("YYYY-MM-DD"))
										}
										format="DD MMM YYYY"
										disabledDate={(current) =>
											current.isBefore(moment(new Date()).subtract(1, "day"))
										}
										onChange={(e) => {
											handleChange({ date: new Date(e) });
										}}
										style={{ width: "100%" }}
									/>
								</Form.Item>
							</Col>
							<Col span={7}>
								<Form.Item label="Title" required>
									<Input
										placeholder="Arramton"
										value={data.title}
										onChange={(e) => {
											handleChange({ title: e.target.value });
										}}
									/>
								</Form.Item>
							</Col>
							<Col span={4}>
								<Form.Item label="Status" required>
									<Select
										value={data.status}
										placeholder="Status"
										onChange={(v) => {
											handleChange({ status: v });
										}}
										options={[
											{
												value: true,
												label: "Active",
											},
											{
												value: false,
												label: "Inactive",
											},
										]}
									></Select>
								</Form.Item>
							</Col>
							<Col span={8}>
								<Row gutter={[12, 0]}>
									<Col span={24}>
										<Form.Item label="Thumbnail Image" required>
											<UploadImage
												value={data.thumbnailImgUrl ? [data.thumbnailImgUrl] : []}
												onChange={(v) => {
													setData({ ...data, thumbnailImgUrl: v?.[0] });
												}}
												listType="picture"
												uploadButton={
													<Tag style={{ width: "100%", padding: 10 }}>
														<Button block size="large" type="link" icon={<UploadOutlined />}>Upload Thumbnail Image</Button>
													</Tag>
												}
											/>
										</Form.Item>
									</Col>
									<Col span={24}>
										<Form.Item label="Feature Image" required>
											<UploadImage
												value={data.featureImgUrl ? [data.featureImgUrl] : []}
												onChange={(v) => {
													setData({ ...data, featureImgUrl: v?.[0] });
												}}
												listType="picture"
												uploadButton={
													<Tag style={{ width: "100%", padding: 10 }}>
														<Button block size="large" type="link" icon={<UploadOutlined />}>Upload Feature Image</Button>
													</Tag>
												}
											/>
										</Form.Item>
									</Col>
								</Row>
							</Col>

							<Col span={16}>
								<Row gutter={[12, 0]}>
									<Col span={12}>
										<Form.Item label="Slug" required>
											<Input
												placeholder="Slug"
												value={data.slug}
												onChange={(e) => {
													handleChange({ slug: util.removeSpecialChars(e.target.value) });
												}}
											/>
										</Form.Item>
									</Col>
									{/* <Col span={12}>
										<Form.Item label="Popular Tags" required>
											<Variant
												variantDetails={data?.popularTags}
												parentKay="popularTags"
												handleChange={(newData) =>
													handleChange({
														...data,
														popularTags: newData,
													})
												}
											// choosedYear={moment(data.year).format("YYYY")}
											/>
										</Form.Item>
									</Col> */}
									<Col span={24}>
										<Form.Item label="Short Description" required>
											<Input
												placeholder="IT-Company"
												value={data.shortDescription}
												onChange={(e) => {
													handleChange({ shortDescription: e.target.value });
												}}
											/>
										</Form.Item>
									</Col>
									<Col span={12}>
										<Form.Item label="Meta Title" required>
											<Input
												placeholder="Meta Title"
												value={data.metaTitle}
												onChange={(e) => {
													handleChange({ metaTitle: e.target.value });
												}}
											/>
										</Form.Item>
									</Col>
									<Col span={12}>
										<Form.Item label="Meta Description" required>
											<Input
												placeholder="Meta Description"
												value={data.metaDescription}
												onChange={(e) => {
													handleChange({ metaDescription: e.target.value });
												}}
											/>
										</Form.Item>
									</Col>
									{/* <Col span={24}>
										<Form.Item label="Show on homepage ?" required>
											<Select value={data?.showOnHomepage} placeholder="Yes/No" onChange={e => { handleChange({ showOnHomepage: e }) }} >
												<Select.Option value={true}>Yes</Select.Option>
												<Select.Option value={false}>No</Select.Option>
											</Select>
										</Form.Item>
									</Col> */}
								</Row>
							</Col>

							<Col span={24}>
								<Form.Item label="Description" required>
									<TinyMce value={data.description} onChange={(v) => { data.description = v }} />
								</Form.Item>
							</Col>
							<Col span={24}>
								<Form.Item label="Select Related Blogs" required>
									<Select
										placeholder="Select Your Blogs"
										mode="multiple"
										showSearch
										value={data.relatedBlogId}
										onChange={(v) => {
											handleChange({ relatedBlogId: v });
										}}
										filterOption={(input, option) =>
											option.label.toLowerCase().includes(input.toLowerCase())
										  }
										options={relatedBlog.map((v) => ({
											value: v._id,
											label: v.title,
										}))}
									></Select>
								</Form.Item>
							</Col>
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
		handleChange([...data, { tags: "" }], parentKay);
	};
	const handleRemoveRow = (index) => {
		handleChange(
			data.filter((_, idx) => idx !== index),
			parentKay
		);
	};
	return (
		<Table
			bordered
			size="small"
			showHeader
			footer={null}
			tableLayout={undefined}
			pagination={{ position: ["none"] }}
			columns={[
				// {
				//     title: "Month",
				//     dataIndex: "description",
				//     render: (description, record, index) => (
				//         <DatePicker onChange={(e) =>
				//             handleFieldChange(new Date(e), "description", index)
				//         } picker="month" value={description && dayjs(choosedYear + '-' + moment(description).format(`MM`))} style={{
				//             width: "100%"
				//         }} />
				//     )
				// },
				{
					title: "Popular Tags",
					dataIndex: "tags",
					render: (tags, record, index) => (
						<Input
							placeholder="List of Popular Tags"
							value={tags}
							onChange={(e) => {
								handleFieldChange(e.target.value, "tags", index);
							}}
						/>
					),
				},
				{
					width: 100,
					render: (_, __, i) => (
						<>
							{i + 1 === data?.length ? (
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
