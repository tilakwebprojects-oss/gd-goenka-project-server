import util from "../../../utils/util";
import { Table, Button, Form, Row, Col, Spin, Space, Input, Divider, Select, Image, message } from "antd";
import { LoadingOutlined, PlusOutlined, CloseOutlined } from "@ant-design/icons";
import React, { Fragment, useEffect, useState } from "react";
import { Cascader } from 'antd';
import TinyMce from "../../../utils/TinyMce"
import service from "../../../services/sizeCategory";
import attributeService from "../../../services/attribute";


const { SHOW_CHILD } = Cascader;

export default function ProductBasicDetail(props) {
    const { ajxRequesting, data, handleChange, brand, category } = props
    const [sizeCategory, setSizeCategory] = useState([]);
    const [attribute, setAttribute] = useState([])
    const fetchSizeCategories = () => {
        service.list({ isAll: 1 })
            .then(res => {
                setSizeCategory(res.data);
            })
            .catch(err => {
                message.error(err.message);
            })
    }
    useEffect(() => {
        fetchSizeCategories()
    }, []);
    useEffect(() => {
        attributeService.list({ sizeCategoryId: data.sizeCategoryId, isAll: 1 })
            .then(res => setAttribute(res.data))
            .catch(err => message.error(err.message));
    }, [data.sizeCategoryId]);


    const selectAfterDim = (
        <Select defaultValue="Cm" onChange={e => { handleChange({ 'dimensions.unit': e }); }} value={data.dimensions?.unit}>
            <Select.Option value="Cm">Cm</Select.Option>
            <Select.Option value="Inch">Inch</Select.Option>
        </Select>
    );
    const selectAfterWeight = (
        <Select defaultValue="Kg" value={data.weightUnit} onChange={e => { handleChange({ 'weightUnit': e }); }}>
            <Select.Option value="Kg">Kg</Select.Option>
            <Select.Option value="Gm">Gm</Select.Option>
        </Select>
    );
    return <>
        <Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} >
            <Form layout="vertical">
                <Row gutter={[12, 0]}>
                    <Col span={3}>
                        <Form.Item label="Size Category" required>
                            <Select
                                placeholder="Select Your Size Category"
                                filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                                value={data?.sizeCategoryId}
                                onChange={e => { handleChange({ sizeCategoryId: e }); }}
                                options={sizeCategory?.map(v => ({ value: v?._id, label: v?.name }))}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={3}>
                        <Form.Item label="Show in group" required>
                            <Select value={data?.groupShow} placeholder="Choose" onChange={e => { handleChange({ groupShow: e }); }} >
                                <Select.Option value={true}>Yes</Select.Option>
                                <Select.Option value={false}>No</Select.Option>
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col span={3}>
                        <Form.Item label="Status" required>
                            <Select value={data?.status} placeholder="Choose Status" onChange={e => { handleChange({ status: e }); }} >
                                <Select.Option value={true}>Active</Select.Option>
                                <Select.Option value={false}>Inactive</Select.Option>
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col span={3}>
                        <Form.Item label='Choose Brand' required>
                            <Select placeholder="Select your brand" value={data?.brandId}
                                onChange={e => { handleChange({ brandId: e }); }}
                                options={brand?.map(v => ({
                                    value: v?._id,
                                    label: <Row align="middle" gutter={[10, 10]}> <Col> <Image style={{ height: 20 }} src={v.logoUrl} alt={v?.name} /> </Col> <Col> {v?.name} </Col> </Row>
                                }))}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item label="Name" required>
                            <Input placeholder="Name" value={data.name} onChange={(e) => { handleChange({ name: e.target.value }); }} />
                        </Form.Item>
                    </Col>
                    <Col span={24}>
                        <Form.Item label='Choose Category' required>
                            <Cascader style={{ width: '100%', }} value={data?.categoryIds} options={category} onChange={e => { handleChange({ categoryIds: e }); }} multiple placeholder="Choose categories" maxTagCount="responsive" showCheckedStrategy={SHOW_CHILD} />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item label='Choose Attribute' required>
                            <Select
                                placeholder="Select Your Attribute"
                                filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                                mode="multiple"
                                value={data?.attributeIds}
                                onChange={e => { handleChange({ attributeIds: e }); }}
                                options={attribute?.map(v => ({ value: v?._id, label: v?.name }))}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={6}>
                        <Form.Item label="Slug" required>
                            <Input placeholder="Unique slug" value={data.slug} onChange={(e) => { handleChange({ slug: util.removeSpecialChars(e.target.value) }); }} />
                        </Form.Item>
                    </Col>
                    <Col span={3}>
                        <Form.Item label="SKU Code" required>
                            <Input placeholder="Product SKU Code" value={data.productCode} onChange={(e) => { handleChange({ productCode: util.removeSpecialChars(e.target.value)?.toUpperCase() }); }} />
                        </Form.Item>
                    </Col>
                    <Col span={3}>
                        <Form.Item label="HSN Code" required>
                            <Input placeholder="Product HSN Code" value={data.hsnCode} onChange={(e) => { handleChange({ hsnCode: util.removeSpecialChars(e.target.value)?.toUpperCase() }); }} />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Row gutter={[12, 0]}>
                            <Col span={6}>
                                <Form.Item label="GST" required>
                                    <Input type="text" placeholder="GST" value={data.gst} onChange={(e) => { handleChange({ gst: util.handleFloat(e.target.value) }); }} />
                                </Form.Item>
                            </Col>
                            {/* <Col span={6}>
                                <Form.Item label="Number Of Set Items">
                                    <Input type="text" placeholder="3" value={data.noOfSetItems} onChange={(e) => { handleChange({ noOfSetItems: util.handleFloat(e.target.value) }); }} />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Number Of Set Items Price">
                                    <Input type="text" placeholder="899" value={data.noOfSetItemsPrice} onChange={(e) => { handleChange({ noOfSetItemsPrice: util.handleFloat(e.target.value) }); }} />
                                </Form.Item>
                            </Col>*/}
                            <Col span={6}>
                                <Form.Item label="Most Viewed Index">
                                    <Input type="text" placeholder="Most Viewed Index" value={data.mostViewedIndex} onChange={(e) => { handleChange({ mostViewedIndex: util.handleFloat(e.target.value) }); }} />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="New Arrival Index">
                                    <Input type="text" placeholder="New Arrival Index" value={data.newArrivalIndex} onChange={(e) => { handleChange({ newArrivalIndex: util.handleFloat(e.target.value) }); }} />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Best Selling Index">
                                    <Input type="text" placeholder="Best Selling Index" value={data.bestSellingIndex} onChange={(e) => { handleChange({ bestSellingIndex: util.handleFloat(e.target.value) }); }} />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Payment Methods" required>
                                    <Select value={data?.paymentMethods} placeholder="Choose Payment Methods" mode="multiple" onChange={e => { handleChange({ paymentMethods: e }) }} >
                                        <Select.Option value={"Online"}>Online</Select.Option>
                                        <Select.Option value={"COD"}>COD</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Return Available" required>
                                    <Select value={data?.returnAvalible} placeholder="Return Available" onChange={e => { handleChange({ returnAvalible: e }) }} >
                                        <Select.Option value={true}>Yes</Select.Option>
                                        <Select.Option value={false}>No</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Show Rating" required>
                                    <Select value={data?.rating?.show} placeholder="Show Rating" onChange={e => { handleChange({ [`rating.show`]: e }) }} >
                                        <Select.Option value={true}>Yes</Select.Option>
                                        <Select.Option value={false}>No</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Can Return upto ?">
                                    <Input placeholder="7" value={data.returnDays} onChange={(e) => { handleChange({ returnDays: e.target.value }); }} suffix="days" />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item>
                                    <CustomOffer {...{ variantDetails: data.customOffers, parentKay: 'customOffers', handleChange }} />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Meta Title" required>
                                    <Input.TextArea placeholder="Meta Title" value={data.metaTitle} onChange={(e) => { handleChange({ metaTitle: e.target.value }); }} />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Meta Description" required>
                                    <Input.TextArea placeholder="Meta Description" value={data.metaDescription} onChange={(e) => { handleChange({ metaDescription: e.target.value }); }} />
                                </Form.Item>
                            </Col>
                            <Divider orientation="left">Packaging Info</Divider>

                            <Col span={6}>
                                <Form.Item label="Length">
                                    <Input placeholder="12" value={data.dimensions?.len} onChange={(e) => { handleChange({ 'dimensions.len': e.target.value }); }} addonAfter={selectAfterDim} />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Height">
                                    <Input placeholder="5" value={data.dimensions?.height} onChange={(e) => { handleChange({ 'dimensions.height': e.target.value }); }} addonAfter={selectAfterDim} />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Width">
                                    <Input placeholder="6" value={data.dimensions?.width} onChange={(e) => { handleChange({ 'dimensions.width': e.target.value }); }} addonAfter={selectAfterDim} />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Weight">
                                    <Input placeholder="6" value={data.weight} onChange={(e) => { handleChange({ weight: e.target.value }); }} addonAfter={selectAfterWeight} />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item>
                                    <Variant {...{ variantDetails: data.additionalInfo, parentKay: 'additionalInfo', handleChange }} />
                                </Form.Item>
                            </Col>

                        </Row>
                    </Col>

                    <Col span={12}>
                        <Form.Item label="Description" required>
                            <TinyMce value={data.description} onChange={(v) => { data.description = v }} />
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
        </Spin>

    </>
}


function Variant({ variantDetails: data, parentKay, handleChange }) {

    return (
        <Fragment>
            <Divider orientation="left">Additional Information</Divider>
            <Table
                {...{
                    bordered: true,
                    size: 'small',
                    showHeader: true,
                    footer: null,
                    tableLayout: undefined,
                }}
                pagination={{ position: ['none'] }}
                columns={
                    [
                        {
                            title: 'Title',
                            dataIndex: 'title',
                            width: 170,
                            render: (v, row, i) => <Input placeholder="Title" value={v} onChange={(e) => { handleChange({ [`${parentKay}.${i}.title`]: e.target.value }) }} />
                        },
                        {
                            title: 'Info',
                            dataIndex: 'info',
                            render: (v, row, i) => <Input placeholder="Info" value={v} onChange={(e) => { handleChange({ [`${parentKay}.${i}.info`]: e.target.value }) }} />
                        },
                        {
                            title: 'Action',
                            dataIndex: 'title',
                            width: 100,
                            render: (v, row, i) => (
                                <Space size={10}>
                                    {
                                        i !== 0
                                            ? <Button icon={<CloseOutlined />} shape="circle" type="dashed" className="mx-2" danger
                                                onClick={() => {
                                                    handleChange({ [parentKay]: data.filter((v, ii) => i !== ii) });
                                                }} />
                                            : null
                                    }
                                    {
                                        i + 1 === data?.length
                                            ? <Button icon={<PlusOutlined />} shape="circle" type="dashed" onClick={() => { handleChange({ [parentKay]: [...data, {}] }); }} />
                                            : null
                                    }
                                </Space>
                            )
                        }
                    ]
                }
                dataSource={data?.length ? data?.map((v, i) => ({ ...v, key: i })) : []}
            />
        </Fragment>

    );
}
function CustomOffer({ variantDetails: data, parentKay, handleChange }) {

    return (
        <Fragment>
            <Divider orientation="left">Custom Offers</Divider>

            <Table
                {...{
                    bordered: true,
                    size: 'small',
                    showHeader: true,
                    footer: null,
                    tableLayout: undefined,
                }}
                pagination={{ position: ['none'] }}
                columns={
                    [
                        {
                            title: 'No. of set items',
                            dataIndex: 'noOfSetItems',
                            width: 170,
                            render: (v, row, i) => <Input placeholder="2" value={v} onChange={(e) => { handleChange({ [`${parentKay}.${i}.noOfSetItems`]: e.target.value }) }} />
                        },
                        {
                            title: 'Set price',
                            dataIndex: 'noOfSetItemsPrice',
                            render: (v, row, i) => <Input placeholder="399" value={v} onChange={(e) => { handleChange({ [`${parentKay}.${i}.noOfSetItemsPrice`]: e.target.value }) }} />
                        },
                        {
                            title: 'Action',
                            dataIndex: 'title',
                            width: 100,
                            render: (v, row, i) => (
                                <Space size={10}>
                                    {
                                        i !== 0
                                            ? <Button icon={<CloseOutlined />} shape="circle" type="dashed" className="mx-2" danger
                                                onClick={() => {
                                                    handleChange({ [parentKay]: data.filter((v, ii) => i !== ii) });
                                                }} />
                                            : null
                                    }
                                    {
                                        i + 1 === data?.length
                                            ? <Button icon={<PlusOutlined />} shape="circle" type="dashed" onClick={() => { handleChange({ [parentKay]: [...data, {}] }); }} />
                                            : null
                                    }
                                </Space>
                            )
                        }
                    ]
                }
                dataSource={data?.length ? data?.map((v, i) => ({ ...v, key: i })) : []}
            />
        </Fragment>

    );
}