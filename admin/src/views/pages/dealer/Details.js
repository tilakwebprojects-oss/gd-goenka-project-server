/* eslint-disable no-unused-vars */
import { Button, Row, Col, Card, Spin, Typography, message, Divider, Space, Tag, Modal, Tabs, Carousel, Image, Avatar, Descriptions, theme } from "antd";
import { HeartOutlined, BookOutlined, TwitterOutlined, CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import serviceDealer from "../../../services/dealer";
import util from "../../../utils/util";
import serviceDealerCar from "../../../services/dealerCar";
import AccountInformation from "./AccountInformation";

const DealerDetails = forwardRef((props, ref) => {
	const { list, state } = props;
	const [open, setOpen] = useState(false);
	const [data, setData] = useState({});
	const [ajxRequesting, setAjxRequesting] = useState(false);
	const [activeKey, setActiveKey] = useState("account-info");
	useImperativeHandle(ref, () => ({
		openForm(dt) {
			setOpen(true);
			setData(dt ? { ...dt } : {});
		},
	}));

	const save = () => {
		setAjxRequesting(true);
		serviceDealer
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
		if (open) {
			list();
		}
	}, [open])
	return (
		<>
			<Modal
				title="Dealer Details"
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
				width={"90%"}
				className="app-modal-without-footer-body-overflow"
				footer={null}
			>
				<Spin spinning={ajxRequesting}>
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
										{
											label: `Bidding Car`,
											key: "bidding-car",
											children: (
												<Card size="small">
													<BiddingCarTab dealerId={data._id} />
												</Card>
											),
										},
										{
											label: `Market Place`,
											key: "market-place",
											children: <Card size="small">
												<MarketPlaceTab dealerId={data._id} />
											</Card>,
										},
										{
											label: `Sold Cars`,
											key: "sold-cars",
											children: <Card size="small">Five</Card>,
										},
										{
											label: `Purchased Cars`,
											key: "purchased-cars",
											children: <Card size="small">Six</Card>,
										},
									]}
								/>
							</Col>
						</Row>
					</Card>
				</Spin>
			</Modal>
		</>
	);
});


const BiddingCarTab = ({ dealerId }) => {
	const [ajxRequesting, setAjxRequesting] = useState(true);
	const [biddingCars, setBiddingCars] = useState([]);

	function list() {
		setAjxRequesting(true);
		serviceDealerCar
			.list({ dealerId })
			.then((res) => {
				setBiddingCars(res.data);
				setAjxRequesting(false);
			})
			.catch((err) => { })
			.finally(() => {
				setAjxRequesting(false);
			});
	}

	useEffect(() => {
		list();
	}, [dealerId]);

	let data = {
		img: [
			"https://images.unsplash.com/photo-1654157925394-4b7809721149?ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1460&q=80",
			"https://images.unsplash.com/photo-1654157925394-4b7809721149?ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1460&q=80",
		],

		title: "Cars",
		Price: "$99798878",
		description:
			"Rishawa motors collect and monitor list of app in your device for credit debit enrichmentRishawa motors collect and monitor list of app in your device for credit debit enrichmentRishawa motors collect and monitor list of app in your device for credit debit enrichmentRishawa motors collect and monitor list of app in your device for credit debit enrichmentRishawa motors collect and monitor list of app in your device for credit debit enrichmentRishawa motors collect and monitor list of app in your device for credit debit enrichment",
	};
	return (
		<>
			<Spin spinning={ajxRequesting}>
				<Row style={{ color: "red" }} gutter={[24]}>
					{biddingCars.map((v) => (
						<Col span={6}>
							<Card style={{ background: "#e1ebf2" }}>
								<Carousel dots={true}>
									{v?.exteriorImageVideos?.map((vv) => {
										return (
											<div>
												<Image
													preview={false}
													style={{ width: "280px", height: "210px" }}
													src={vv}
													alt="exterior-images"
												/>
											</div>
										);
									})}
									{v?.interiorImageVideos?.map((vv) => {
										return (
											<div>
												<Image
													preview={false}
													style={{ width: "280px", height: "210px" }}
													src={vv}
													alt="exterior-images"
												/>
											</div>
										);
									})}
								</Carousel>
								<Row gutter={[10, 10]}>
									<Col span={24}>2014 NISSAN SUNNY XV-DIESEL</Col>
									<Col span={24}>
										<Space size={[0, 8]} wrap>
											<Tag
												color="rgb(165 205 235)"
												style={{ color: "black", borderRadius: "5px" }}
											>
												{v?.fuelType}
											</Tag>
											<Tag
												color="rgb(165 205 235)"
												style={{ color: "black", borderRadius: "5px" }}
											>
												{v?.kmsDriven} kms
											</Tag>
											<Tag
												color="rgb(165 205 235)"
												style={{ color: "black", borderRadius: "5px" }}
											>
												{v?.numberOfOwners == 1 ? "1st Owner" : null}
												{v?.numberOfOwners == 2 ? "2nd Owner" : null}
												{v?.numberOfOwners == 3 ? "3rd Owner" : null}
											</Tag>
										</Space>
									</Col>
									<br />
									<Col span={24}>
										<Row justify={"space-between"}>
											<Col span={14} style={{ background: "#003D78 0%" }}>
												<div
													style={{
														padding: "5px",
														color: "white",
														fontWeight: "600",
													}}
												>
													<span>Highest Bid</span>{" "}
													<span style={{ float: "right" }}>₹ {util.convertToCommaSeperatedValue(v?.liveBiddingDetails?.[0].lastBid)}</span>
												</div>
											</Col>
											<Col span={10} style={{ background: "rgb(0, 61, 120)" }}>
												<div className="proPrice">
													<div
														style={{
															color: "white",
															fontWeight: "500",
															margin: "10px 0 0 20px",
														}}
													>
														<Timer now={new Date(v?.liveBiddingDetails?.[0].startTime)} endTime={new Date(v?.liveBiddingDetails?.[0].endTime)} />
													</div>
												</div>
											</Col>
										</Row>
									</Col>
									<br />
									<br />
									<Col span={24}>
										<Space size={[10, 8]} wrap>
											<HeartOutlined style={{ fontSize: "20px" }} />
											<BookOutlined style={{ fontSize: "20px" }} />
											<TwitterOutlined style={{ fontSize: "20px" }} />
										</Space>
									</Col>
									<br />
									<Col span={24}>
										<div>{util.convertToCommaSeperatedValue(v.likeCount)} Likes</div>
									</Col>
									<br />
									<Col span={24}>
										<Typography.Paragraph
											ellipsis={{
												rows: 2,
												expandable: true,
												symbol: "more",
											}}
										>
											{v?.information}
										</Typography.Paragraph>
									</Col>
								</Row>
							</Card>
						</Col>
					))}
				</Row>
			</Spin>

		</>
	);
};

const MarketPlaceTab = ({ dealerId }) => {
	const [ajxRequesting, setAjxRequesting] = useState(true);
	const [marketPlaceCars, setMarketPlaceCars] = useState([]);

	function list() {
		setAjxRequesting(true);
		serviceDealerCar
			.list({ dealerId, type: "Market" })
			.then((res) => {
				setMarketPlaceCars(res.data);
				setAjxRequesting(false);
			})
			.catch((err) => { })
			.finally(() => {
				setAjxRequesting(false);
			});
	}

	useEffect(() => {
		list();
	}, [dealerId]);

	let data = [{
		img: [
			"https://images.unsplash.com/photo-1654157925394-4b7809721149?ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1460&q=80",
			"https://images.unsplash.com/photo-1654157925394-4b7809721149?ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1460&q=80",
		],

		title: "Cars",
		Price: "$99798878",
		description:
			"Rishawa motors collect and monitor list of app in your device for credit debit enrichmentRishawa motors collect and monitor list of app in your device for credit debit enrichmentRishawa motors collect and monitor list of app in your device for credit debit enrichmentRishawa motors collect and monitor list of app in your device for credit debit enrichmentRishawa motors collect and monitor list of app in your device for credit debit enrichmentRishawa motors collect and monitor list of app in your device for credit debit enrichment",
	}];
	return (
		<>
			<Spin spinning={ajxRequesting}>
				<Row style={{ color: "red" }}>
					{marketPlaceCars.map((v) => (
						<Col span={6}>
							<Card style={{ background: "#e1ebf2" }}>
								<Carousel dots={true}>
									{v?.exteriorImageVideos?.map((vv) => {
										return (
											<div>
												<Image
													preview={false}
													style={{ width: "280px", height: "210px" }}
													src={vv}
													alt="exterior-images"
												/>
											</div>
										);
									})}
									{v?.interiorImageVideos?.map((vv) => {
										return (
											<div>
												<Image
													preview={false}
													style={{ width: "280px", height: "210px" }}
													src={vv}
													alt="exterior-images"
												/>
											</div>
										);
									})}
								</Carousel>
								<Row gutter={[10, 10]}>
									<Col span={24}>2014 NISSAN SUNNY XV-DIESEL</Col>
									<Col span={24}>
										<Space size={[0, 8]} wrap>
											<Tag
												color="rgb(165 205 235)"
												style={{ color: "black", borderRadius: "5px" }}
											>
												{v?.fuelType}
											</Tag>
											<Tag
												color="rgb(165 205 235)"
												style={{ color: "black", borderRadius: "5px" }}
											>
												{v?.kmsDriven} kms
											</Tag>
											<Tag
												color="rgb(165 205 235)"
												style={{ color: "black", borderRadius: "5px" }}
											>
												{v?.numberOfOwners == 1 ? "1st Owner" : null}
												{v?.numberOfOwners == 2 ? "2nd Owner" : null}
												{v?.numberOfOwners == 3 ? "3rd Owner" : null}
											</Tag>
										</Space>
									</Col>
									<br />
									<Col span={24}>
										<Row justify={"space-between"}>
											<Col span={14} style={{ background: "#003D78 0%" }}>
												<div
													style={{
														padding: "5px",
														color: "white",
														fontWeight: "600",
													}}
												>
													<span>₹ {util.convertToCommaSeperatedValue(v?.askingPrice)}</span>
												</div>
											</Col>
										</Row>
									</Col>
									<br />
									<br />
									<Col span={24}>
										<Space size={[10, 8]} wrap>
											<HeartOutlined style={{ fontSize: "20px" }} />
											<BookOutlined style={{ fontSize: "20px" }} />
											<TwitterOutlined style={{ fontSize: "20px" }} />
										</Space>
									</Col>
									<br />
									<Col span={24}>
										<div>{util.convertToCommaSeperatedValue(v.likeCount)} Likes</div>
									</Col>
									<br />
									<Col span={24}>
										<Typography.Paragraph
											ellipsis={{
												rows: 2,
												expandable: true,
												symbol: "more",
											}}
										>
											{v?.information}
										</Typography.Paragraph>
									</Col>
								</Row>
							</Card>
						</Col>
					))}
				</Row>
			</Spin>

		</>
	);
};

const Timer = ({ endTime }) => {
	const [now, setNow] = useState(new Date());
	const [timer, setTimer] = useState("");

	useEffect(() => {
		const interval = setInterval(() => {
			setNow(new Date()); // Update the current time

			const distance = endTime.getTime() - now.getTime();

			if (distance <= 0) {
				clearInterval(interval);
				setTimer("Bidding Over");
			} else {
				const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
				const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
				const seconds = Math.floor((distance % (1000 * 60)) / 1000);

				setTimer(`${hours.toString().padStart(2, "0")}h ${minutes.toString().padStart(2, "0")}m ${seconds.toString().padStart(2, "0")}s`);
			}
		}, 1000);

		return () => {
			clearInterval(interval);
		};
	}, [now, endTime]);

	return <div>{timer}</div>;
};

export default DealerDetails;