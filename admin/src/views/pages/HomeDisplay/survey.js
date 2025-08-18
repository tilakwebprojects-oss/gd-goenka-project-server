import {
	Avatar,
	List,
	Col,
	Row,
	Popconfirm,
	Button,
	Form,
	Input,
	Modal,
	Spin,
	Typography,
	Divider,
	Checkbox,
	message,
	Select,
} from "antd";
import {
	DeleteOutlined,
	EditOutlined,
	EyeOutlined,
	PlusOutlined,
	CloseOutlined,
	ArrowLeftOutlined,
} from "@ant-design/icons";
import { useState, forwardRef, useImperativeHandle, useRef } from "react";
import serviceSurvey from "../../../services/surveyQues";
import util from "../../../utils/util";

const QuestionAnswer = () => {
	const [ar, setAr] = useState({
		viewAccess: util.checkRightAccess("list-state"),
		addAccess: util.checkRightAccess("add-state"),
		editAccess: util.checkRightAccess("edit-state"),
		deleteAccess: util.checkRightAccess("delete-state"),
		viewRightAccess: util.checkRightAccess("list-right"),
		viewStateAdminAccess: util.checkRightAccess("list-state"),
	});
	const [color, setColor] = useState("#EFF4F9");
	const addNewModalRef = useRef();
	const [loading, setLoading] = useState(false);
	const [qData, setQData] = useState({ page: 1, limit: 20 });
	const [data, setData] = useState([]);
	// let data = [

	//     {
	//         question: " Which Car do you like most?",
	//         answerA: " Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
	//         answerB: " Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
	//         answerC: " Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
	//         answerD: " Lorem Ipsum is simply dummy text of the printing and typesetting industry.",

	//     },
	//     {
	//         question: " Which Car do you like most?",
	//         answerA: " Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
	//         answerB: " Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
	//         answerC: " Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
	//         answerD: " Lorem Ipsum is simply dummy text of the printing and typesetting industry."

	//     },
	//     {
	//         question: " Which Car do you like most?",
	//         answerA: " Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
	//         answerB: " Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
	//         answerC: " Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
	//         answerD: " Lorem Ipsum is simply dummy text of the printing and typesetting industry."

	//     }
	// ]

	function list() {
		if (ar.viewAccess) {
			setLoading(true);
			serviceSurvey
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
		serviceSurvey
			.delete(id)
			.then((res) => {
				message.success(res.message);
				list();
			})
			.catch((err) => {
				message.error(err.message);
			});
	};
	return (
		<>
			<Row style={{ background: "white" }}>
				<Col span={24}>
					<List
						header={
							<Row>
								<Col span={20}>
									<Search />
								</Col>
								<Col span={4}>
									<Button
										type="primary"
										icon={<PlusOutlined />}
										onClick={() => {
											addNewModalRef.current.openForm();
										}}
									>
										Create questioneir

									</Button>
								</Col>
							</Row>
						}
						itemLayout="horizontal"
						dataSource={data}
						renderItem={(item, index) => (
							<List.Item>
								<List.Item.Meta
									title={
										<div style={{ marginBottom: "12px" }}>
											<span>
												<span style={{ color: "#253E6F" }}>
													<span style={{ color: "red" }}>Q{index + 1}</span>
													{item.question}
												</span>
												<span style={{ float: "right" }}>
													<>
														{
															<Button
																size="small"
																icon={
																	<EditOutlined style={{ color: "#FFA113" }} />
																}
															/>
														}
														&nbsp;
														{
															<Popconfirm
																title="Are you sure to delete this right?"
																//  onConfirm={() => { deleteData(row._id); }}
																okText="Yes"
																cancelText="No"
															>
																<Button
																	size="small"
																	danger
																	icon={<DeleteOutlined />}
																/>
																&nbsp;
															</Popconfirm>
														}
													</>
												</span>
											</span>
										</div>
									}
									description={
										<div style={{ display: "flex", flexDirection: "column" }}>
											<div
												style={{
													background: color,
													padding: "6px",
													marginBottom: "5px",
													borderRadius: 5,
												}}
											>
												<span style={{ fontWeight: 500, color: "black" }}>
													A.
												</span>
												<span> {item.answerA}</span>
												<span style={{ float: "right", color: "green" }}>
													{<span>40</span>}{" "}
													{
														<Button
															size="small"
															icon={<EyeOutlined style={{ color: "green" }} />}
														/>
													}
												</span>
											</div>
											<div
												style={{
													background: color,
													padding: "6px",
													marginBottom: "5px",
													borderRadius: 5,
												}}
											>
												<span style={{ fontWeight: 500, color: "black" }}>
													B.
												</span>
												<span>{item.answerB}</span>

												<span style={{ float: "right", color: "green" }}>
													{<span>40</span>}{" "}
													{
														<Button
															size="small"
															icon={<EyeOutlined style={{ color: "green" }} />}
														/>
													}
												</span>
											</div>
											<div
												style={{
													background: color,
													padding: "6px",
													marginBottom: "5px",
													borderRadius: 5,
												}}
											>
												<span style={{ fontWeight: 500, color: "black" }}>
													C.
												</span>
												<span> {item.answerC}</span>
												<span style={{ float: "right", color: "green" }}>
													{<span>40</span>}{" "}
													{
														<Button
															size="small"
															icon={<EyeOutlined style={{ color: "green" }} />}
														/>
													}
												</span>
											</div>
											<div
												style={{
													background: color,
													padding: "6px",
													marginBottom: "5px",
													borderRadius: 5,
												}}
											>
												<span style={{ fontWeight: 500, color: "black" }}>
													D.
												</span>
												<span>{item.answerD}</span>
												<span style={{ float: "right", color: "green" }}>
													{<span>40</span>}{" "}
													{
														<Button
															size="small"
															icon={<EyeOutlined style={{ color: "green" }} />}
														/>
													}
												</span>
											</div>
										</div>
									}
								/>
								<AddForm ref={addNewModalRef} {...{ list, ar }} />
							</List.Item>
						)}
					/>
				</Col>
			</Row>
		</>
	);
};

export default QuestionAnswer;

function Search() {
	return (
		<Form>
			<Row gutter={12}>
				<Col span={12} offset={1}>
					<Input placeholder="Search by question no or qustion" allowClear />
				</Col>
				<Col span={3}>
					<Button
						style={{ background: "#F9423A" }}
						type="primary"
						htmlType="submit"
					>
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

	const handleChange = (v, k) => {
		let varDt = data;
		if (k) {
			let keys = k.split(".");
			for (let i = 0; i < keys.length; i++) {
				if (i + 1 === keys.length) {
					varDt[keys[i]] = v;
				} else {
					if (typeof varDt[keys[i]] === "undefined") {
						if (parseInt(keys[i + 1]) * 1 >= 0) {
							varDt[keys[i]] = [];
						} else {
							varDt[keys[i]] = {};
						}
					}
					varDt = varDt[keys[i]];
				}
			}
		}
		setData({ ...data, ...v });
	};

	useImperativeHandle(ref, () => ({
		openForm(dt) {
			setOpen(true);
			setData(dt ? { ...dt } : {});
		},
	}));

	const save = () => {
		setAjxRequesting(true);
		serviceSurvey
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

	return (
		<>
			<Modal
				style={{ top: 20 }}
				open={open}
				okText="Save"
				//  onOk={save}
				okButtonProps={{ disabled: ajxRequesting }}
				onCancel={() => {
					setOpen(false);
				}}
				destroyOnClose
				maskClosable={false}
				width={1000}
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
				<Spin spinning={ajxRequesting}>
					<Form layout="vertical">
						<Row gutter={10}>
							<Col span={24}>
								<Form.Item label="Type your Question" required>
									<Input
										placeholder="Type your Question"
										onChange={(e) => {
											handleChange({ question: e.target.value });
										}}
										value={data?.question}
									/>
								</Form.Item>
							</Col>
							<Col span={24}>
								<Form.Item label="Question Type" required>
									<Select
										value={data.dataType}
										onChange={(e) => {
											handleChange({ dataType: e });
										}}
									>
										<Select.Option value={"radio"}>Radio</Select.Option>
										<Select.Option value={"checkbox"}>CheckBox</Select.Option>
										<Select.Option value={"text"}>Text</Select.Option>
									</Select>
								</Form.Item>
							</Col>
							<Typography.Text>Options</Typography.Text>
							<Divider style={{ marginTop: "14", marginBottom: "25" }} />
							<Col span={24}>
								<Row gutter={20}>
									<Col span={12}>
										<Form.Item label="Option A" required>
											<Checkbox
												style={{ float: "right" }}
												checked={data?.options?.[0]?.isCorrect}
												onChange={(e) => {
													handleChange(e.target.checked, "options.0.isCorrect");
												}}
											>
												Check for right ans
											</Checkbox>
											<Input
												placeholder="Type your Answer"
												onChange={(e) => {
													handleChange(e.target.value, "options.0.data");
												}}
												value={data?.options?.[0]?.data}
											/>
										</Form.Item>
									</Col>
									<Col span={12}>
										<Form.Item label="Option B" required>
											<Checkbox
												style={{ float: "right" }}
												checked={data?.options?.[1]?.isCorrect}
												onChange={(e) => {
													handleChange(e.target.checked, "options.1.isCorrect");
												}}
											>
												Check for right ans
											</Checkbox>
											<Input
												placeholder="Type your Answer"
												onChange={(e) => {
													handleChange(e.target.value, "options.1.data");
												}}
												value={data?.options?.[1]?.data}
											/>
										</Form.Item>
									</Col>
									<Col span={12}>
										<Form.Item label="Option C" required>
											<Checkbox
												style={{ float: "right" }}
												checked={data?.options?.[2]?.isCorrect}
												onChange={(e) => {
													handleChange(e.target.checked, "options.2.isCorrect");
												}}
											>
												Check for right ans
											</Checkbox>
											<Input
												placeholder="Type your Answer"
												onChange={(e) => {
													handleChange(e.target.value, "options.2.data");
												}}
												value={data?.options?.[2]?.data}
											/>
										</Form.Item>
									</Col>
									<Col span={12}>
										<Form.Item label="Option D" required>
											<Checkbox
												style={{ float: "right" }}
												checked={data?.options?.[3]?.isCorrect}
												onChange={(e) => {
													handleChange(e.target.checked, "options.3.isCorrect");
												}}
											>
												Check for right ans
											</Checkbox>
											<Input
												placeholder="Type your Answer"
												onChange={(e) => {
													handleChange(e.target.value, "options.3.data");
												}}
												value={data?.options?.[3]?.data}
											/>
										</Form.Item>
									</Col>
								</Row>
							</Col>
						</Row>
					</Form>
				</Spin>
			</Modal>
		</>
	);
});
