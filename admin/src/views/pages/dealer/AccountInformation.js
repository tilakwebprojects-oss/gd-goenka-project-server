/* eslint-disable no-unused-vars */
import { Table, Button, Form, Row, Col, Spin, message, Input, Divider, Select, Modal, Radio, theme, Space, Tag, Tooltip, Typography, Popconfirm } from "antd";
import { PlusOutlined, CloseOutlined, CloseCircleOutlined, CheckCircleOutlined, CheckOutlined } from "@ant-design/icons";
import { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import serviceDealer from "../../../services/dealer";
import UploadImage from "../../../utils/UploadImage";
import dealerDataVerifyService from "../../../services/dealer_data_verify";
import serviceRto from '../../../services/rto';
import util from "../../../utils/util";

export default function AccountInformation({ dealerId, state }) {
	const [data, setData] = useState({});
	const [rtos, setRtos] = useState();
	const [ajxRequesting, setAjxRequesting] = useState(false);
	const [verifications, setVerifications] = useState([]);
	const [ajxRequestingNextCRZ, setAjxRequestingNextCRZ] = useState(false);
	const [verifyingDocument, setVerifyingDocument] = useState(false);
	const { token: { colorErrorActive, colorSuccess } } = theme.useToken();
	const rejectionFormRef = useRef();

	const handleChange = (value) => {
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

	const save = () => {
		setAjxRequesting(true);
		serviceDealer.save({ ...data, verifcationStatus: data.verifcationStatusChange }).then((res) => {
			message.success(res.message);
		}).catch(err => {
			if (typeof err.message === 'object') {
				let dt = err.message[Object.keys(err.message)[0]];
				message.error(dt);
			} else {
				message.error(err.message);
			}
		}).finally(() => {
			setAjxRequesting(false);
		});
	}
	const details = () => {
		setAjxRequesting(true);
		serviceDealer.details(dealerId).then((res) => {
			message.success(res.message);
			setData(res.data)
		}).catch(err => {
			if (typeof err.message === 'object') {
				let dt = err.message[Object.keys(err.message)[0]];
				message.error(dt);
			} else {
				message.error(err.message);
			}
		}).finally(() => {
			setAjxRequesting(false);
		});
	}

	const verifyDocument = (dataName) => {
		setVerifyingDocument(true);
		dealerDataVerifyService.save({
			dealerId: data._id,
			type: dataName,
			approvalStatus: 'verified'
		}).then(res => {
			message.success(res.message);
			getDealerDataVerify();
		}).catch(err => {
			message.error(err.message);
		}).finally(() => {
			setVerifyingDocument(false);
		});
	}

	const getDealerDataVerify = () => {
		dealerDataVerifyService.getStatus({ dealerId, isAll: 1 }).then(res => { setVerifications(res.data || []); }).catch(err => { });
	}

	useEffect(() => {
		details();
		getDealerDataVerify();
		serviceRto.list({ isAll: 1 }).then(res => { setRtos(res.data || []); }).catch(err => { message.error('RTO data not loaded'); });
	}, []);

	return (
		<>
			<Spin spinning={ajxRequesting}>
				<Form layout="vertical">
					<Row gutter={10}>
						<Col span={12}>
							<Row gutter={12}>
								<Col span={24}>
									<Divider>Profile Info</Divider>
								</Col>
								<Col span={24}>
									<Row>
										<Col span={4}>
											<Form.Item label="Profile Photo">
												<UploadImage
													value={data.avatar ? data.avatar : []}
													onChange={v => setData({ ...data, avatar: v?.[0] })}
													listType="picture-card"
												/>
											</Form.Item>
										</Col>
										<Col span={20}>
											<Row gutter={[10, 5]}>
												<Col span={12}>
													<Form.Item label="CRZ" required>
														<Input
															placeholder="10956"
															addonBefore="CRZ"
															addonAfter={<Button
																size="small"
																loading={ajxRequestingNextCRZ} danger
																onClick={async () => {
																	try {
																		setAjxRequestingNextCRZ(true);
																		const { data } = await serviceDealer.generateNextCRZNumber();
																		handleChange({ crz: data })
																	} finally {
																		setAjxRequestingNextCRZ(false);
																	}
																}}
															>
																Generate
															</Button>}
															value={data.crz?.replace(/\D/g, '') || ''}
															onChange={e => { handleChange({ crz: "CRZ" + util.handleInteger(e.target.value) }); }}
														/>
													</Form.Item>
												</Col>
												<Col span={12}>
													<Form.Item label="Login Status" required>
														<Radio.Group buttonStyle="solid" style={{ width: "100%" }} optionType="button" value={data.status} onChange={e => { handleChange({ status: e.target.value }); }}>
															<Radio.Button value={true} style={{ backgroundColor: data.status ? colorSuccess : '', border: 0 }}>
																<Space>
																	<CloseCircleOutlined /> Active
																</Space>
															</Radio.Button>
															<Radio.Button value={false} style={{ backgroundColor: !data.status ? colorErrorActive : '', border: 0 }}>
																<Space>
																	<CheckCircleOutlined /> Inactive
																</Space>
															</Radio.Button>
														</Radio.Group>
													</Form.Item>
												</Col>
												<Col span={12}>
													<Form.Item label="Dealership Name" required>
														<Input placeholder="Dealership Name" value={data.dealershipName || ''} onChange={e => { handleChange({ dealershipName: e.target.value }) }} />
													</Form.Item>
												</Col>
												<Col span={12}>
													<Form.Item label="Verification Status" required>
														{
															data.verifcationStatus
																? <Tag color="green" icon={<CheckCircleOutlined />}>Verified</Tag>
																: <Radio.Group buttonStyle="solid" value={data.verifcationStatusChange} onChange={e => { handleChange({ verifcationStatusChange: e.target.value }); }}>
																	<Radio.Button value={true} style={{ backgroundColor: data.verifcationStatusChange ? colorSuccess : '', borderWidth: 0 }}>
																		<Tooltip title="If you once verify status you can't be able to change it again">
																			<Space>
																				<CheckCircleOutlined /> Make Verified
																			</Space>
																		</Tooltip>
																	</Radio.Button>
																	<Radio.Button value={false} style={{ backgroundColor: !data.verifcationStatusChange ? colorErrorActive : '', borderWidth: 0 }}>
																		<Space>
																			<CloseCircleOutlined /> Not Verified
																		</Space>
																	</Radio.Button>
																</Radio.Group>
														}
													</Form.Item>
												</Col>
											</Row>
										</Col>
									</Row>
								</Col>
								<Col span={12}>
									<Form.Item label="User Name" required>
										<Input placeholder="User Name" value={data.name || ''} onChange={e => { handleChange({ name: e.target.value }) }} />
									</Form.Item>
								</Col>
								<Col span={12}>
									<Form.Item label="Email" required>
										<Input placeholder="Email" value={data.email || ''} onChange={e => { handleChange({ email: e.target.value }) }} />
									</Form.Item>
								</Col>
								<Col span={24}>
									<Row gutter={12}>
										<Col span={12}>
											<Form.Item label="Phone Numbers" required>
												<PhoneNumbers {...{ phoneNumbers: data?.phones, parentKay: 'phones', handleChange }} />
											</Form.Item>
										</Col>
										<Col span={12}>
											<Row>
												<Col span={24}>
													<Form.Item label="State">
														<Select defaultValue={true} value={data.stateId} onChange={v => { handleChange({ stateId: v, rtoId: null }) }}
															options={
																state?.map(v => (
																	{
																		value: v?._id,
																		label: v?.name,
																	}
																))
															}
														/>
													</Form.Item>
												</Col>
												<Col span={24}>
													<Form.Item label="RTO" required>
														<Select defaultValue={true} value={data.rtoId} onChange={e => { handleChange({ rtoId: e }) }}
															options={
																rtos?.filter(v => data.stateId ? data.stateId === v.stateId : true).map(v => (
																	{
																		value: v?._id,
																		label: v?.name,
																	}
																))
															}
														>
														</Select>
													</Form.Item>
												</Col>
											</Row>
										</Col>

									</Row>
								</Col>
								<Col span={24}>
									<Form.Item label="Address" required>
										<Input.TextArea placeholder="Address" value={data.address || ''} onChange={e => { handleChange({ address: e.target.value }) }} />
									</Form.Item>
								</Col>
								<Col span={12}>
									<Form.Item label="Pin Code" required>
										<Input placeholder="Pin Code" value={data.pinCode || ''} onChange={e => { handleChange({ pinCode: util.handleInteger(e.target.value, 6) }) }} />
									</Form.Item>
								</Col>
							</Row>
						</Col>
						<Col span={12}>
							<Row gutter={12}>
								<Col span={24}>
									<Divider>Documents</Divider>
								</Col>
								<Col span={12}>
									<Row>
										<Col span={24}>
											<Form.Item label={
												<Space size={8} >
													Adhar Number
													{
														// verifications.find(v => v.type === "Aadhaar Number" && v.approvalStatus === "verified")
														// 	? <Typography.Text type="success"> <CheckCircleOutlined /></Typography.Text>
														// 	: 
															<>
																<Popconfirm
																	title="Verification Confirmation"
																	description={"Are you sure you want to make verified \"Aadhaar Number\"?"}
																	onConfirm={() => { verifyDocument("Aadhaar Number"); }}
																	okButtonProps={{
																		loading: verifyingDocument,
																	}}
																>
																	<Button type="text" size="small" style={{ color: colorSuccess }} icon={<CheckOutlined />} > Make Verified</Button>
																</Popconfirm>
																<Button
																	type="text"
																	size="small"
																	danger
																	icon={<CloseOutlined />}
																	onClick={() => {
																		rejectionFormRef.current.openForm({ type: 'Aadhaar Number', dealerId: data._id });
																	}}
																> Reject </Button>
															</>
													}
												</Space>
											} required>
												<Input placeholder="Adhar No.." value={data.aadhaarNo || ''} onChange={e => { handleChange({ aadhaarNo: e.target.value }) }} />
											</Form.Item>
										</Col>
										<Col span={24}>
											<Row gutter={[12]}>
												<Col span={12}>
													<Form.Item label={
														<Space size={8} >
															Aadhaar Front
															{
																verifications.find(v => v.type === "Aadhaar Card Front" && v.approvalStatus === "verified")
																	? <Typography.Text type="success"> <CheckCircleOutlined /></Typography.Text>
																	: <>
																		<Popconfirm
																			title="Verification Confirmation"
																			description={"Are you sure you want to make verified \"Aadhaar Card Front\"?"}
																			onConfirm={() => { verifyDocument("Aadhaar Card Front"); }}
																			okButtonProps={{
																				loading: verifyingDocument,
																			}}
																		>
																			<Button type="text" size="small" style={{ color: colorSuccess }} icon={<CheckOutlined />} ></Button>
																		</Popconfirm>
																		<Button
																			type="text"
																			size="small"
																			danger
																			icon={<CloseOutlined />}
																			onClick={() => {
																				rejectionFormRef.current.openForm({ type: 'Aadhaar Card Front', dealerId: data._id });
																			}}
																		></Button>
																	</>
															}
														</Space>
													} required>
														<UploadImage
															value={data.adharFrontImgUrl ? [data.adharFrontImgUrl] : []}
															onChange={v => setData({ ...data, adharFrontImgUrl: v?.[0] })}
															listType="picture-card"
														/>
													</Form.Item>
												</Col>
												<Col span={12}>
													<Form.Item
														label={
															<Space size={8} >
																Aadhaar Back
																{
																	verifications.find(v => v.type === "Aadhaar Card Back" && v.approvalStatus === "verified")
																		? <Typography.Text type="success"> <CheckCircleOutlined /></Typography.Text>
																		: <>
																			<Popconfirm
																				title="Verification Confirmation"
																				description={"Are you sure you want to make verified \"Aadhaar Card Back\"?"}
																				onConfirm={() => { verifyDocument("Aadhaar Card Back"); }}
																				okButtonProps={{
																					loading: verifyingDocument,
																				}}
																			>
																				<Button type="text" size="small" style={{ color: colorSuccess }} icon={<CheckOutlined />} ></Button>
																			</Popconfirm>
																			<Button
																				type="text"
																				size="small"
																				danger
																				icon={<CloseOutlined />}
																				onClick={() => {
																					rejectionFormRef.current.openForm({ type: 'Aadhaar Card Back', dealerId: data._id });
																				}}
																			></Button>
																		</>
																}
															</Space>
														}
														required>
														<UploadImage
															value={data.adharBackImgUrl ? [data.adharBackImgUrl] : []}
															onChange={v => setData({ ...data, adharBackImgUrl: v?.[0] })}
															listType="picture-card"
														/>
													</Form.Item>
												</Col>
											</Row>
										</Col>
									</Row>
								</Col>
								<Col span={12}>
									<Row>
										<Col span={24}>
											<Form.Item
												label={
													<Space size={8} >
														Pan Card Number
														{
															verifications.find(v => v.type === "Pan Card Number" && v.approvalStatus === "verified")
																? <Typography.Text type="success"> <CheckCircleOutlined /></Typography.Text>
																: <>
																	<Popconfirm
																		title="Verification Confirmation"
																		description={"Are you sure you want to make verified \"Pan Card Number\"?"}
																		onConfirm={() => { verifyDocument("Pan Card Number"); }}
																		okButtonProps={{
																			loading: verifyingDocument,
																		}}
																	>
																		<Button type="text" size="small" style={{ color: colorSuccess }} icon={<CheckOutlined />} > Make Verified</Button>
																	</Popconfirm>
																	<Button
																		type="text"
																		size="small"
																		danger
																		icon={<CloseOutlined />}
																		onClick={() => {
																			rejectionFormRef.current.openForm({ type: 'Pan Card Number', dealerId: data._id });
																		}}
																	> Reject </Button>
																</>
														}
													</Space>
												} required>
												<Input placeholder="Pan No." value={data.panNo || ''} onChange={e => { handleChange({ panNo: e.target.value }) }} />
											</Form.Item>
										</Col>
										<Col span={24}>
											<Form.Item label={
												<Space size={8} >
													Pan Card Photo
													{
														verifications.find(v => v.type === "Pan Card Picture" && v.approvalStatus === "verified")
															? <Typography.Text type="success"> <CheckCircleOutlined /></Typography.Text>
															: <>
																<Popconfirm
																	title="Verification Confirmation"
																	description={"Are you sure you want to make verified \"Pan Card Picture\"?"}
																	onConfirm={() => { verifyDocument("Pan Card Picture"); }}
																	okButtonProps={{
																		loading: verifyingDocument,
																	}}
																>
																	<Button type="text" size="small" style={{ color: colorSuccess }} icon={<CheckOutlined />} > Make Verified</Button>
																</Popconfirm>
																<Button
																	type="text"
																	size="small"
																	danger
																	icon={<CloseOutlined />}
																	onClick={() => {
																		rejectionFormRef.current.openForm({ type: 'Pan Card Picture', dealerId: data._id });
																	}}
																> Reject </Button>
															</>
													}
												</Space>
											} required>
												<UploadImage
													value={data.panCardimgUrl ? [data.panCardimgUrl] : []}
													onChange={v => setData({ ...data, panCardimgUrl: v?.[0] })}
													listType="picture-card"
												/>
											</Form.Item>
										</Col>
									</Row>
								</Col>
								<Col span={12}>
									<Form.Item label="Dealership Registration Document Type">
										<Select
											placeholder="Ex:- Radio"
											value={data.dataType}
											options={[
												{
													label: 'Radio',
													value: 'radio'
												},
												{
													label: 'Checkbox',
													value: 'checkbox'
												},
												{
													label: 'Text',
													value: 'text'
												},
											]}
											onChange={v => {
												handleChange({ dataType: v })
											}}
										/>
									</Form.Item>
									<Form.Item
										label={
											<Space size={8} >
												Dealership Registration Document Photo
												{
													verifications.find(v => v.type === "Dealership Registration Document Photo" && v.approvalStatus === "verified")
														? <Typography.Text type="success"> <CheckCircleOutlined /></Typography.Text>
														: <>
															<Popconfirm
																title="Verification Confirmation"
																description={"Are you sure you want to make verified \"Dealership Registration Document Photo\"?"}
																onConfirm={() => { verifyDocument("Dealership Registration Document Photo"); }}
																okButtonProps={{
																	loading: verifyingDocument,
																}}
															>
																<Button type="text" size="small" style={{ color: colorSuccess }} icon={<CheckOutlined />} ></Button>
															</Popconfirm>
															<Button
																type="text"
																size="small"
																danger
																icon={<CloseOutlined />}
																onClick={() => {
																	rejectionFormRef.current.openForm({ type: 'Dealership Registration Document Photo', dealerId: data._id });
																}}
															></Button>
														</>
												}
											</Space>
										}>
										<UploadImage
											value={data.registrationCertImgUrl ? [data.registrationCertImgUrl] : []}
											onChange={v => setData({ ...data, registrationCertImgUrl: v?.[0] })}
											listType="picture-card"
										/>
									</Form.Item>
								</Col>
								<Col span={12}>
									<Row>
										<Col span={24}>
											<Form.Item
												label={
													<Space size={8} >
														GST No. (Optional)
														{
															verifications.find(v => v.type === "GST Number" && v.approvalStatus === "verified")
																? <Typography.Text type="success"> <CheckCircleOutlined /></Typography.Text>
																: <>
																	<Popconfirm
																		title="Verification Confirmation"
																		description={"Are you sure you want to make verified \"GST Number\"?"}
																		onConfirm={() => { verifyDocument("GST Number"); }}
																		okButtonProps={{
																			loading: verifyingDocument,
																		}}
																	>
																		<Button type="text" size="small" style={{ color: colorSuccess }} icon={<CheckOutlined />} ></Button>
																	</Popconfirm>
																	<Button
																		type="text"
																		size="small"
																		danger
																		icon={<CloseOutlined />}
																		onClick={() => {
																			rejectionFormRef.current.openForm({ type: 'GST Number', dealerId: data._id });
																		}}
																	></Button>
																</>
														}
													</Space>
												}>
												<Input placeholder="GST No.." value={data.gstNo || ''} onChange={e => { handleChange({ gstNo: e.target.value }) }} />
											</Form.Item>
										</Col>
										<Col span={24}>
											<Form.Item label={
												<Space size={8} >
													{/* GST Certificate Photo (Optional) */}
													{
														verifications.find(v => v.type === "GST Certificate Photo" && v.approvalStatus === "verified")
															? <Typography.Text type="success"> <CheckCircleOutlined /></Typography.Text>
															: <>
																<Popconfirm
																	title="Verification Confirmation"
																	description={"Are you sure you want to make verified \"GST Certificate Photo\"?"}
																	onConfirm={() => { verifyDocument("GST Certificate Photo"); }}
																	okButtonProps={{
																		loading: verifyingDocument,
																	}}
																>
																	<Button type="text" size="small" style={{ color: colorSuccess }} icon={<CheckOutlined />} > Make Verified</Button>
																</Popconfirm>
																<Button
																	type="text"
																	size="small"
																	danger
																	icon={<CloseOutlined />}
																	onClick={() => {
																		rejectionFormRef.current.openForm({ type: 'GST Certificate Photo', dealerId: data._id });
																	}}
																> Reject</Button>
															</>
													}
												</Space>
											}>
												<UploadImage
													value={data.gstImgUrl ? [data.gstImgUrl] : []}
													onChange={v => setData({ ...data, gstImgUrl: v?.[0] })}
													listType="picture-card"
												/>
											</Form.Item>
										</Col>
									</Row>
								</Col>
								<Col span={24}>
									<Divider orientation="left" />{/* Optional Photos</Divider> */}
								</Col>
								<Col span={12}>
									<Form.Item
										label={
											<Space size={8} >
												Shop Photo (Optional)
												{
													verifications.find(v => v.type === "Shop Picture" && v.approvalStatus === "verified")
														? <Typography.Text type="success"> <CheckCircleOutlined /></Typography.Text>
														: <>
															<Popconfirm
																title="Verification Confirmation"
																description={"Are you sure you want to make verified \"Shop Picture\"?"}
																onConfirm={() => { verifyDocument("Shop Picture"); }}
																okButtonProps={{
																	loading: verifyingDocument,
																}}
															>
																<Button type="text" size="small" style={{ color: colorSuccess }} icon={<CheckOutlined />} > Make Verified</Button>
															</Popconfirm>
															<Button
																type="text"
																size="small"
																danger
																icon={<CloseOutlined />}
																onClick={() => {
																	rejectionFormRef.current.openForm({ type: 'Shop Picture', dealerId: data._id });
																}}
															> Reject</Button>
														</>
												}
											</Space>
										}>
										<UploadImage
											value={data.shopPhotoUrl ? [data.shopPhotoUrl] : []}
											onChange={v => setData({ ...data, shopPhotoUrl: v?.[0] })}
											listType="picture-card"
										/>
									</Form.Item>
								</Col>

							</Row>
						</Col>
					</Row>
				</Form>
			</Spin>
			<RejectionForm ref={rejectionFormRef} {...{ handleChange }} />
		</>
	);
};

const RejectionForm = forwardRef((props, ref) => {
	const [open, setOpen] = useState(false);
	const [data, setData] = useState({});
	const [ajxRequesting, setAjxRequesting] = useState(false);


	useImperativeHandle(ref, () => ({
		openForm(dt) {
			setOpen(true);
			setData(
				dt
					? { ...dt }
					: {}
			);
		}
	}));

	const save = () => {
		setAjxRequesting(true);
		dealerDataVerifyService.save({ ...data, approvalStatus: "rejected" }).then(res => {
			message.success(res.message);
			setOpen(false);
		}).catch(err => {
			message.error(err.message);
		}).finally(() => {
			setAjxRequesting(false);
		});
	}
	return (
		<>
			<Modal
				title={'Please Fill Rejection Reason'}
				style={{ top: 100 }}
				open={open}
				onOk={save}
				okButtonProps={{ disabled: ajxRequesting }}
				onCancel={() => { setOpen(false); }}
				destroyOnClose
				maskClosable={false}
				closable={false}
				width={600}
				footer={[
					<Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>,
					<Button key="save" type="primary" onClick={save}>Save</Button>,
				]}
			>
				<Spin spinning={ajxRequesting}>
					<Form layout="vertical">
						<Form.Item label="Enter your reason" required>
							<Input.TextArea rows={4} onChange={(e) => { setData({ ...data, message: e.target.value }) }} />
						</Form.Item>
					</Form>
				</Spin>
			</Modal>
		</>
	);
});

function PhoneNumbers({ phoneNumbers: data, parentKay, handleChange }) {
	return (
		<>
			<Table
				{...{ bordered: true, size: 'small', showHeader: false, footer: null, tableLayout: undefined }}
				pagination={{ position: ['none'] }}
				columns={
					[
						{
							render: (v, row, i) => <Input placeholder="Phone" value={v} addonBefore="+91 " onChange={(e) => { handleChange({ [`${parentKay}.${i}`]: util.handleInteger(e.target.value) }) }} />
						},
						{
							width: 80,
							render: (v, row, i) => {
								return <Space size={10}>
									{
										i + 1 === data?.length
											? <Button icon={<PlusOutlined />} shape="circle" size="small" type="dashed" onClick={() => { handleChange({ [parentKay]: [...data, ""] }); }} />
											: null
									}
									{
										i !== 0
											? <Button icon={<CloseOutlined />} shape="circle" size="small" type="dashed" className="mx-2" danger onClick={() => {
												handleChange({ [parentKay]: [...data.filter((vv, ii) => ii !== i)] });
											}} />
											: null
									}
								</Space>
							}
						}
					]
				}
				dataSource={data?.length ? data?.map((v, i) => (v)) : []}
			/>
		</>
	);
}