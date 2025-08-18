import React, { useEffect, useState } from 'react'
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import service from "../../services/order";
import serviceSetting from "../../services/setting";
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from 'antd';
import moment from "moment";

function MyPDF() {
    const [data, setData] = useState({})
    const [dt, setDt] = useState([])
    const { id } = useParams();
    const [isLoading, setisLoading] = useState(false)
    const navigate = useNavigate()

    const fetchData = () => {
        service
            .list({ _id: id })
            .then((res) => {
                setData(res.data[0]);
            })
            .catch((err) => { })
            .finally(() => {
                // setLoading(false);
                { }
            })
    }

    const companyDetail = () => {
        serviceSetting
            .listSetting()
            .then((res) => {
                setDt(res?.data)
            })
            .catch((err) => { })
            .finally(() => {
                // setLoading(false);
                { }
            })
    }

    useEffect(() => {
        fetchData()
        companyDetail()
        // eslint-disable-next-line
    }, [])


    const downloadPDF = () => {
        setisLoading(true)
        const invoiceBox = document.querySelector('.invoice-box');

        html2canvas(invoiceBox).then((canvas) => {
            const imgData = canvas.toDataURL('../image/bakeryLogo.webp');
            const pdf = new jsPDF();
            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            const imageRatio = canvas.width / canvas.height;
            const pdfWidth = pageWidth;
            const pdfHeight = pdfWidth / imageRatio;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save('invoice.pdf');
        });
        setisLoading(true)
    };


    return (
        <div>
            <div class="invoice-box">
                <table cellpadding="0" cellspacing="0">
                    <tr class="top">
                        <td colspan="2">
                            <table>
                                <tr>
                                    <td class="title">
                                        <img src={"../image/Group 652.svg"} style={{ width: "100%", maxWidth: "300px" }} alt='group-img'/>
                                    </td>
                                    <td>
                                        OrderId: {data?._id}<br />
                                        Created:{moment(data?.createdAt).format("dddd, MMMM Do YYYY")}<br />
                                        Delivery Date: {moment(data?.deliveryDate).format("dddd, MMMM Do YYYY")}<br />
                                        Delivery Time: {data?.deliveryDetails?.timings?.find(v => (v._id === data.deliveryTimeId))?.startTime} - {data?.deliveryDetails?.timings?.find(v => (v._id === data.deliveryTimeId)).endTime}<br />
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr class="information">
                        <td colspan="2">
                            <table>
                                <tr>
                                    <td>
                                        {
                                            dt.map((v) => {
                                                if (v?.type === 'invoiceAddress') {
                                                    return v.value?.split(',')?.map((val) => {
                                                        return <>{val} <br /></>
                                                    })
                                                }
                                            })
                                        }
                                        {
                                            dt.map((v) => {
                                                if (v?.type === 'gstNo') {
                                                    return `GST No : ${v.value}`
                                                }
                                            })
                                        }

                                    </td>
                                    <td>
                                        {data?.userDetails?.name || ""}<br />
                                        {data?.userDetails?.email || ""}<br />
                                        {data?.userDetails?.phone || ""}<br />
                                        Address: {data?.addressDetails ? JSON.parse(data?.addressDetails).landMark : ""}, {data?.addressDetails ? JSON.parse(data?.addressDetails).address : ""}  <br />
                                        {data?.addressDetails ? JSON.parse(data?.addressDetails).city : ""}, {data?.addressDetails ? JSON.parse(data?.addressDetails).pin : ""}  <br />

                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr class="heading">
                        <td>Payment Method</td>
                        <td></td>
                    </tr>
                    <tr class="details">
                        <td>{data?.paymentMethod === 'payment-gateway' ? 'Online' : 'Offline'}</td>
                        <td>₹{data?.priceDetails?.finalPrice || 0}</td>
                    </tr>
                    <tr class="heading">
                        <td>Items</td>
                        <td>Price</td>
                    </tr>
                    {
                        // var dt = `${it?.name} x ${vv?.quantity}`
                        data?.orders?.map((vv, i) => (
                            <tr class="item">
                                <td>
                                    {data?.ProductDetails?.map((prod, ii) => {
                                        if (vv?.productId === prod?._id) {
                                            return `${prod?.name} x ${vv?.quantity}`
                                        }
                                        return null

                                    })}
                                </td>
                                <td>
                                    ₹{data?.ProductDetails?.map((prod,ii) => {
                                        if (vv?.productId === prod?._id) {
                                            return `${vv?.price}`
                                        }
                                        return null
                                    })}
                                </td>

                            </tr>
                        ))
                    }

                    <tr class="heading">
                        <td>Price Details</td>
                        <td>Price</td>
                    </tr>
                    <tr class="item">
                        <td>MRP </td>
                        <td> ₹{data?.priceDetails?.mrp || 0}</td>
                    </tr>
                    <tr class="item">
                        <td>Price </td>
                        <td> ₹{data?.priceDetails?.price || 0}</td>
                    </tr>
                    <tr class="item">
                        <td>GST</td>
                        <td>₹{data?.priceDetails?.gst}</td>
                    </tr>
                    <tr class="item">
                        <td>Offer Discount</td>
                        <td>- ₹{data?.priceDetails?.offerDiscount}</td>
                    </tr>
                    <tr class="item">
                        <td>Coupon Discount</td>
                        <td>- ₹{data?.priceDetails?.couponDiscount}</td>
                    </tr>
                    <tr class="item">
                        <td>Sub Total</td>
                        <td>₹{data?.priceDetails?.subTotal || 0}</td>
                    </tr>
                    <tr class="item">
                        <td>Delivery</td>
                        <td>₹{data?.priceDetails?.shippingCharge || 0}</td>
                    </tr>
                    <tr class="total">
                        <td></td>
                        <td>Total: ₹{data?.priceDetails?.finalPrice || 0}</td>
                    </tr>
                </table>
            </div>
            <div style={{ maxWidth: '800px', margin: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                    <Button onClick={() => navigate(`/order`)}>Back</Button>
                    <Button loading={isLoading} type='primary' onClick={downloadPDF}>Download PDF</Button>
                </div>
            </div>
        </div>
    );
}

export default MyPDF;
