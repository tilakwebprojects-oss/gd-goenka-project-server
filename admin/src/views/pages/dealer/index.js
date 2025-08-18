/* eslint-disable no-unused-vars */
import { Table, Button, Form, Row, Col, Popconfirm, Card, Spin, message, Input, Divider, Space, Tag, Select, Modal, Radio, theme, Tooltip, Tabs, Avatar, Descriptions, Typography } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined, CloseOutlined, ArrowLeftOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from 'react';
import serviceState from '../../../services/state';
import Pagination from '../../components/Pagination';
import serviceDealer from '../../../services/dealer';
import UploadImage from '../../../utils/UploadImage';
import util from '../../../utils/util';
import { useNavigate } from 'react-router-dom';
// import DealerDetails from './Details';
import serviceRto from '../../../services/rto';
import AccountInformation from './AccountInformation';

export default function Dealer() {
	const [ar, setAr] = useState({
		viewAccess: util.checkRightAccess('list-dealer'),
		addAccess: util.checkRightAccess('add-dealer'),
		editAccess: util.checkRightAccess('edit-dealer'),
		deleteAccess: util.checkRightAccess('delete-dealer'),
		viewRightAccess: util.checkRightAccess('list-dealer'),
	});

	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(false);
	const [selected, setSelected] = useState([]);
	const [state, setState] = useState([]);
	const [rtos, setRtos] = useState([]);
	const [qData, setQData] = useState({ page: 1, limit: 20 });
	const navigate = useNavigate();
	const addNewModalRef = useRef();
	const dealerCarModalRef = useRef();
	const columns = [
		{
			title: 'Carenzy Id',
			dataIndex: 'crz',
			width: 120,
		},
		{
			title: 'Name',
			dataIndex: 'name',
			// width: 200,
		},
		{
			title: 'Dealership Name',
			dataIndex: 'dealershipName',
			width: 200,
		},
		{
			title: 'GST Number',
			dataIndex: 'gstNo',
			width: 150,
		},
		{
			title: 'Email',
			dataIndex: 'email',
			width: 200,
		},
		{
			title: "Details",
			dataIndex: "verifcationStatus",
			width: 80,
			render: (v, row) => <Button type="dashed" danger size="small" onClick={() => { dealerCarModalRef.current.openForm(row); }} >Details</Button>
		},
		{
			title: 'Vrfc. Status',
			dataIndex: 'verifcationStatus',
			width: 120,
			render: isActive => {
				if (isActive) {
					return <Tag color="green">Verified</Tag>
				} else {
					return <Tag color="red">Unverified</Tag>
				}
			},
		},
		{
			title: 'Login Status',
			dataIndex: 'status',
			width: 120,
			render: isActive => {
				if (isActive) {
					return <Tag color="green">Active</Tag>
				} else {
					return <Tag color="red">Inactive</Tag>
				}
			},
		},
		{
			title: 'Action',
			dataIndex: '_id',
			width: 70,
			hidden: !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
			render: (v, row) => {
				return <>
					{
						ar.deleteAccess
							? <Popconfirm
								title="Are you sure to delete this dealer?"
								onConfirm={() => { deleteData(row._id); }}
								okText="Yes"
								cancelText="No"
							>
								<Button type="primary" size='small' danger icon={<DeleteOutlined />} />&nbsp;
							</Popconfirm>
							: null
					}

					{
						ar.editAccess
							? <Button type="primary" size='small' icon={<EditOutlined />} onClick={() => { addNewModalRef.current.openForm(row) }} />
							: null
					}
					{
						!ar.editAccess && ar.viewAccess
							? <Button type="primary" size='small' icon={<EyeOutlined />} onClick={() => { addNewModalRef.current.openForm(row) }} />
							: null
					}
				</>
			}
		},
	].filter(item => !item.hidden);

	function list() {
		if (ar.viewAccess) {
			setLoading(true);
			serviceDealer.list(qData).then(res => {
				setData(res.data?.map((v) => ({ ...v, key: v._id })));
				setQData({ ...qData, limit: res.extra.limit, page: res.extra.page, total: res.extra.total });
			}).catch(err => { }).finally(() => {
				setLoading(false);
			});
		}
	}

	const deleteData = (id) => {
		serviceDealer.delete(id).then(res => {
			message.success(res.message);
			list();
			setSelected([]);
		}).catch(err => {
			message.error(err.message, 'error');
		});
	}

	const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

	tableColumns[0].fixed = true;
	tableColumns[tableColumns.length - 1].fixed = 'right';

	const tableProps = {
		bordered: true,
		loading,
		size: 'small',
		title: () => <Search {...{ addNewModalRef, selected, deleteData, qData, setQData, list, ar }} />,
		showHeader: true,
		footer: () => <Pagination {...{ qData, setQData }} />,
		rowSelection: {
			onChange: (selectedRowKeys) => {
				setSelected(selectedRowKeys);
			},
			columnWidth: 0
		},
		tableLayout: undefined,
	};

	useEffect(() => {
		list();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [qData.page, qData.limit]);

	useEffect(() => {
		if (ar.viewRightAccess) {
			serviceState.list({ isAll: 1 }).then(res => { setState(res.data || []); }).catch(err => { message.error('State data not loaded'); });
		}
		if (ar.viewRightAccess) {
			serviceRto.list({ isAll: 1 }).then(res => { setRtos(res.data || []); }).catch(err => { message.error('RTO data not loaded'); });
		}
	}, []);

	return (
		<>
			<Card bordered={false} size="small" title={
				<>
					<Space>
						<Button type="dashed" danger icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>Back</Button>
						List of Dealer
					</Space>
				</>
			}
				extra={
					<>
						<Row justify="end" gutter={12}>
							<Col>
								{
									selected.length && ar.deleteAccess
										? <Popconfirm
											title="Are you sure to delete these selected dealers?"
											onConfirm={() => { deleteData(selected); }}
											okText="Yes"
											cancelText="No"
										>
											<Button type="primary" danger style={{ float: 'right' }} icon={<DeleteOutlined />}>Delete Selected</Button>
										</Popconfirm>
										: null
								}
							</Col>
							<Col>
								{
									ar.addAccess
										? <Button type="primary" icon={<PlusOutlined />} onClick={() => { addNewModalRef.current.openForm() }}>Add New</Button>
										: null
								}
							</Col>
						</Row>
					</>
				}>
				<Table
					{...tableProps}
					pagination={{ position: ['none'], pageSize: qData.limit }}
					columns={tableColumns}
					dataSource={data.length ? data : []}
					scroll={{ y: 'calc(100vh - 340px)', x: 'calc(100vw - 387px)' }}
				/>
				<AddForm ref={addNewModalRef} {...{ list, ar, state, rtos }} />
				<DealerDetails
					ref={dealerCarModalRef}
					{...{ list, ar, state }}
				/>
			</Card>
		</>
	);
};

function Search({ qData, setQData, list }) {
	return (
		<Form onSubmitCapture={list}>
			<Row gutter={12}>
				<Col span={6}>
					<Input placeholder="Search by name / id / phone / email / dealership name" value={qData.key} onChange={e => (setQData({ ...qData, key: e.target.value }))} allowClear />
				</Col>
				<Col span={3}>
					<Button type="primary" htmlType="submit">Search</Button>
				</Col>
			</Row>
		</Form>
	);
};

const AddForm = forwardRef((props, ref) => {
	const { list, ar, state, rtos } = props;
	const [open, setOpen] = useState(false);
	const [data, setData] = useState({});
	const [ajxRequesting, setAjxRequesting] = useState(false);
	const [ajxRequestingNextCRZ, setAjxRequestingNextCRZ] = useState(false);
	const { token: { colorErrorActive, colorSuccess } } = theme.useToken();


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
			setData(
				dt
					? { ...dt, verifcationStatusChange: dt.verifcationStatus }
					: { phones: [''], status: true, verifcationStatusChange: false }
			);
		}
	}));

	const save = () => {
		setAjxRequesting(true);
		serviceDealer.save({ ...data, verifcationStatus: data.verifcationStatusChange }).then((res) => {
			message.success(res.message);
			setOpen(false);
			list();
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

	return (
		<>
			<Modal
				title={(!data._id ? 'Add' : 'Edit') + ' Dealer'}
				style={{ top: 20 }}
				open={open}
				okText="Save"
				onOk={save}
				okButtonProps={{ disabled: ajxRequesting }}
				onCancel={() => { setOpen(false); }}
				destroyOnClose
				maskClosable={false}
				width={1600}
				className="app-modal-body-overflow"
				footer={[
					<Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>,
					<Button key="save" type="primary" onClick={save}>Save</Button>,
				]}
			>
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
												<Form.Item label="Adhar Number" required>
													<Input placeholder="Adhar No.." value={data.aadhaarNo || ''} onChange={e => { handleChange({ aadhaarNo: e.target.value }) }} />
												</Form.Item>
											</Col>
											<Col span={24}>
												<Row gutter={[12]}>
													<Col span={12}>
														<Form.Item label="Adhar Front" required>
															<UploadImage
																value={data.adharFrontImgUrl ? [data.adharFrontImgUrl] : []}
																onChange={v => setData({ ...data, adharFrontImgUrl: v?.[0] })}
																listType="picture-card"
															/>
														</Form.Item>
													</Col>
													<Col span={12}>
														<Form.Item label="Adhar Back" required>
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
												<Form.Item label="Pan Number" required>
													<Input placeholder="Pan No." value={data.panNo || ''} onChange={e => { handleChange({ panNo: e.target.value }) }} />
												</Form.Item>
											</Col>
											<Col span={24}>
												<Form.Item label="Pan Card Photo" required>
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
										<Form.Item label="Dealership Registration Document Photo">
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
												<Form.Item label="GST Certificate (Optional)">
													<Input placeholder="Adhar No.." value={data.gstNo || ''} onChange={e => { handleChange({ gstNo: e.target.value }) }} />
												</Form.Item>
											</Col>
											<Col span={24}>
												<Form.Item label=" ">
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
										<Form.Item label="Shop Photo (Optional)">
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

const DealerDetails = forwardRef((props, ref) => {
	const { state } = props;
	const [open, setOpen] = useState(false);
	const [data, setData] = useState({});
	const [activeKey, setActiveKey] = useState("account-info")

	useImperativeHandle(ref, () => ({
		openForm(dt) {
			setOpen(true);
			setData(dt ? { ...dt } : {});
		},
	}));

	return (
		<>
			<Modal
				title="Dealer Details"
				style={{ top: 20 }}
				open={open}
				okText="Save"
				// onOk={save}
				onCancel={() => {
					setOpen(false);
				}}
				destroyOnClose
				maskClosable={false}
				width={"90%"}
				className="app-modal-without-footer-body-overflow"
				footer={null}
			>
				<Card size="small">
					<Row gutter={12}>
						<Col span={3}>
							<Row justify="center">
								<Col>
									<Avatar src={data.avatar} shape="square" alt="Profile-img" size={147} />
								</Col>
							</Row>
						</Col>
						<Col span={21}>
							<Descriptions bordered={true} colon={false} size="small" layout="vertical" column={5}
								title={
									<>
										<Typography.Text strong>{data?.crz}</Typography.Text>
										{data?.verifcationStatus && <Typography.Text type="success"> <CheckCircleOutlined /></Typography.Text>}
										{!data?.verifcationStatus && <Typography.Text type="danger"> <CloseCircleOutlined /></Typography.Text>}
									</>
								}
								extra={
									<Space>
										<Button type="text" style={{ color: theme.useToken().token.colorTextSecondary }}>{data?.followDetails?.followerCount} Followers</Button>
										<Divider type="vertical" />
										<Button type="text" style={{ color: theme.useToken().token.colorWarningText }}>{data?.followDetails?.followingCount} Following</Button>
										<Divider type="vertical" />
										<Button type="text" style={{ color: theme.useToken().token.colorPrimaryText }}>{data?.sold} Post</Button>
										<Divider type="vertical" />
										<Button type="text" danger>{data?.post} Sold</Button>
									</Space>
								}
							>
								<Descriptions.Item label={"User Name"}>
									<Typography.Text strong>{data?.name || "Empty"}</Typography.Text>
								</Descriptions.Item>
								<Descriptions.Item label="Dealership Name">
									<Typography.Text strong>{data?.dealershipName || "Empty"}</Typography.Text>
								</Descriptions.Item>
								<Descriptions.Item label={"Email"}>
									<Typography.Text strong>{data?.email || "Empty"}</Typography.Text>
								</Descriptions.Item>
								<Descriptions.Item label="Current Plan">
									<Typography.Text strong>₹ {data?.currentPlan?.amount}</Typography.Text>
									<Typography.Text style={{ fontSize: "12px" }}> {data?.currentPlan?.period}</Typography.Text>
								</Descriptions.Item>
								<Descriptions.Item label="Login Status">
									{data?.status && <Typography.Text strong type="success">Active</Typography.Text>}
									{!data?.status && <Typography.Text strong type="danger">Inactive</Typography.Text>}
								</Descriptions.Item>
							</Descriptions>
						</Col>
					</Row>
				</Card>
				<Card size="small">
					<Row gutter={24}>
						<Col span={24}>
							<Tabs
								type="card"
								onChange={(v) => {
									setActiveKey(v);
								}}
								activeKey={activeKey}
								items={[
									{
										label: `Account Information`,
										key: "account-info",
										children: <Card size="small">
											<AccountInformation dealerData={data} dealerId={data._id} state={state} />
										</Card>,
									},
									{
										label: `Ledger`,
										key: "ledger",
										children: <Card size="small">Two</Card>,
									},
									// {
									// 	label: `Bidding Car`,
									// 	key: "bidding-car",
									// 	children: (
									// 		<Card size="small">
									// 			<BiddingCarTab dealerId={data._id} />
									// 		</Card>
									// 	),
									// },
									// {
									// 	label: `Market Place`,
									// 	key: "market-place",
									// 	children: <Card size="small">
									// 		<MarketPlaceTab dealerId={data._id} />
									// 	</Card>,
									// },
									// {
									// 	label: `Sold Cars`,
									// 	key: "sold-cars",
									// 	children: <Card size="small">Five</Card>,
									// },
									// {
									// 	label: `Purchased Cars`,
									// 	key: "purchased-cars",
									// 	children: <Card size="small">Six</Card>,
									// },
								]}
							/>
						</Col>
					</Row>
				</Card>
			</Modal>
		</>
	);
});
