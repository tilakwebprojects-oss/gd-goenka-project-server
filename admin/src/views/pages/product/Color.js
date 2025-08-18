/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Typography, Input, message, Select, Tag, Space, Avatar, Image, Card } from 'antd';
import { DeleteOutlined, EditOutlined, LoadingOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons';
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from 'react';
import Pagination from '../../components/Pagination';
import util from '../../../utils/util';
import service from '../../../services/color';
import shadeService from '../../../services/shade';
import UploadImage from '../../../utils/UploadImage';
import ProductVarient from './ProductVarient';

export default function Color({ productDetails }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [shade, setShade] = useState([])
    const [ids, setIds] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20, productId: productDetails._id });
    const addNewModalRef = useRef();
    const variantModalRef = useRef();

    const columns = [
        {
            title: '#',
            width: 40,
            render: (v, row, i) => <b>{i + 1}</b>
        },
        {
            title: 'Color name',
            dataIndex: 'color',
            render: (v, row) => (
                <Space size={10}>
                    <Avatar style={{ backgroundColor: row.code }} icon={<Image src={row.shadePicture} preview={row.shadePicture?.length} />} />
                    {v}
                </Space>
            )
        },
        {
            title: 'Varient Type',
            dataIndex: 'variantType',
            render: v => {
                if (v === "pack-size") {
                    return <span>Pack Size</span>
                } else if (v === "color") {
                    return <span>Color</span>
                } else {
                    return <span>Not Mentioned</span>
                }
            }
        },
        {
            title: 'MRP',
            dataIndex: 'mrp',
            width: 150,
            render: v => "₹ " + parseFloat(v)?.toLocaleString('en-IN')
        },
        {
            title: 'Selling Price',
            dataIndex: 'price',
            width: 150,
            render: v => "₹ " + parseFloat(v)?.toLocaleString('en-IN')
        },
        {
            title: 'Varient',
            dataIndex: '_id',
            width: 80,
            render: (v, row) => <Button type="primary" size='small' onClick={() => { variantModalRef.current.openForm({ _id: row._id, name: row.name, }) }} >Variant</Button>
        },
        {
            title: 'Default',
            dataIndex: 'isDefault',
            width: 100,
            render: isDefault => isDefault ? <Tag color='green'>Yes</Tag> : <Tag color='red'>No</Tag>
        },
        {
            title: 'Action',
            dataIndex: '_id',
            width: 70,
            render: (v, row) => {
                return <>
                    <Popconfirm
                        title="Are you sure to delete this data?"
                        onConfirm={() => { deleteData(row._id); }}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button type="primary" size='small' danger icon={<DeleteOutlined />} />&nbsp;
                    </Popconfirm>
                    <Button type="primary" size='small' icon={<EditOutlined />} onClick={() => { addNewModalRef.current.openForm(row) }} />
                </>
            }
        },
    ].filter(item => !item.hidden);

    function list() {
        setLoading(true);
        service.list(qData).then(res => {
            setData(res.data?.map((v) => ({ ...v, key: v._id })));
            setQData({ ...qData, limit: res.extra.limit, page: res.extra.page, total: res.extra.total });
        }).catch(err => { }).finally(() => {
            setLoading(false);
        });
    }
    function shadeList() {
        shadeService.list({ isAll: 1 }).then(res => {
            setShade(res.data?.map((v) => ({ ...v, key: v._id })));
        }).catch(err => { }).finally(() => {
        });
    }

    const deleteData = (id) => {
        service.delete(id).then(res => {
            message.success(res.message);
            list();
        }).catch(err => {
            message.error('Can not be deleted. Reason: ' + err.message);
        });
    }

    const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

    tableColumns[0].fixed = true;
    tableColumns[tableColumns.length - 1].fixed = 'right';

    const tableProps = {
        expandable: {
            expandedRowRender: (data) => <Card size="small"><ProductVarient colorDetails={data} productDetails={productDetails} /></Card>,
            // defaultExpandedRowKeys: ['0'],
        },
        bordered: true,
        loading,
        size: 'small',
        title: () => <Search {...{ addNewModalRef, deleteData, qData, setQData, list, }} />,
        showHeader: true,
        footer: () => <Pagination {...{ qData, setQData }} />,
        tableLayout: undefined,
    };

    useEffect(() => {
        list();
        setIds(productDetails._id);
        shadeList();
    }, [qData.page, qData.limit]);




    return (
        <>
            <Table
                {...tableProps}
                pagination={{ position: ['none'], pageSize: qData.limit }}
                columns={tableColumns}
                dataSource={data.length ? data : []}
            // scroll={{ y: 'calc(100vh - 340px)', x: 'calc(100vw - 387px)' }}
            />
            <AddForm ref={addNewModalRef} {...{ list, productDetails, shade }} />
            <VariantModal ref={variantModalRef} {...{ list, productDetails, ids }} />
        </>
    );
}

function Search({ addNewModalRef, qData, setQData, list, }) {

    return (
        <Form onSubmitCapture={list} className="search-form">
            <Row gutter={[12, 2]}>
                <Col span={18}>
                    <Row gutter={[12, 2]}>
                        <Col span={16}>
                            <Form.Item style={{ marginBottom: 0 }}>
                                <Input placeholder="Search by Color | Code" defaultValue={qData.key} onChange={e => (setQData({ ...qData, key: e.target.value }))} allowClear />
                            </Form.Item>
                        </Col>
                        <Col span={3}>
                            <Form.Item style={{ marginBottom: 0 }}>
                                <Button type="primary" htmlType="submit">Search</Button>
                            </Form.Item>
                        </Col>
                    </Row>
                </Col>
                <Col span={6}>
                    <Form.Item style={{ marginBottom: 0, float: 'right' }}>
                        <Button type="primary" icon={<PlusOutlined />} onClick={() => { addNewModalRef.current.openForm() }}>Add New</Button>
                    </Form.Item>
                </Col>
            </Row>
        </Form>
    );
};

const AddForm = forwardRef((props, ref) => {
    const { list, productDetails, shade } = props;
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);


    const handleChange = (value) => { setData({ ...data, ...value }); }

    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(dt ? { ...dt } : { productId: productDetails._id, price: 0, variantType: "color" });
        }
    }));


    const save = () => {
        setAjxRequesting(true);
        service.save(data).then((res) => {
            message.success(res.message);
            handleChange({ ...res.data });
            list();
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
                title={(!data._id ? 'Create a New' : 'Edit') + ' Color'}
                style={{ top: 20 }}
                open={open}
                okText="Save"
                onOk={save}
                okButtonProps={{ disabled: ajxRequesting }}
                onCancel={() => { setOpen(false); }}
                destroyOnClose
                maskClosable={false}
                width={1000}
                footer={[
                    <Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>,
                    <Button key="save" type="primary" onClick={save}>save</Button>,
                ]}
            >
                <Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}>
                    <Form layout="vertical">
                        <Row gutter={[12, 2]}>
                            <Col span={6}>
                                <Form.Item label="Variant Type" required>
                                    <Select value={data?.variantType} placeholder="Choose a variant type" onChange={e => { handleChange({ variantType: e }) }} >
                                        <Select.Option value={"color"}>Color</Select.Option>
                                        <Select.Option value={"pack-size"}>Pack Size</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            {data?.variantType === "color" ? <>
                                <Col span={6}>
                                    <Form.Item label="Color" required>
                                        <Input placeholder="Ex- Red" value={data.color} onChange={e => { handleChange({ color: e.target.value }) }} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item label="Code">
                                        <input type="color" style={{ width: "100%" }} placeholder="Choose Color" value={data.code} onChange={e => { handleChange({ code: e.target.value }) }} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item label="Choose Color Group" required>
                                        <Select placeholder="Select your Color" value={data?.colorIds}
                                            mode='multiple'
                                            style={{ width: "100%" }}
                                            onChange={e => { handleChange({ colorIds: e }); }}
                                            options={shade?.map(v => ({
                                                value: v?._id,
                                                searchKey: v?.name,
                                                label: <Row align="middle" gutter={[10, 10]}> <Col> <Image style={{ height: 20 }} src={v.image} alt={v?.name} /> </Col> <Col> {v?.name} </Col> </Row>
                                            }))}
                                            filterOption={(input, option) =>
                                                (option?.searchKey ?? '').toLowerCase().includes(input.toLowerCase())
                                            }
                                        />

                                    </Form.Item>
                                </Col>
                            </> : null}
                            <Col span={data?.variantType === "color" ? 3 : 6}>
                                <Form.Item label="MRP" required>
                                    <Input prefix="₹ " placeholder="mrp" value={parseFloat(data.mrp)?.toLocaleString('en-IN') || 0} onChange={e => { handleChange({ mrp: util.handleFloat(e.target.value) }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={data?.variantType === "color" ? 3 : 6}>
                                <Form.Item label="Selling Price" required>
                                    <Input prefix="₹ " placeholder="200" value={parseFloat(data.price)?.toLocaleString('en-IN') || 0} onChange={e => { handleChange({ price: util.handleFloat(e.target.value) }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Is Default" required>
                                    <Select value={data?.isDefault} placeholder="Set Default Product" onChange={e => { handleChange({ isDefault: e }) }} >
                                        <Select.Option value={true}>Yes</Select.Option>
                                        <Select.Option value={false}>No</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Thumbnail Image" required>
                                    <UploadImage
                                        value={data.thumbnailPicture ? [data.thumbnailPicture] : []}
                                        onChange={(v) => {
                                            setData({ ...data, thumbnailPicture: v?.[0] });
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
                            {data?.variantType === "color" ?
                                <>
                                    <Col span={12}>
                                        <Form.Item label="Shade Picture">
                                            <UploadImage
                                                cropImage={{ shape: "circle" }}
                                                value={data.shadePicture ? [data.shadePicture] : []}
                                                onChange={(v) => {
                                                    setData({ ...data, shadePicture: v?.[0] });
                                                }}
                                                listType="picture"
                                                uploadButton={
                                                    <Tag style={{ width: "100%", padding: 10 }}>
                                                        <Button block size="large" type="link" icon={<UploadOutlined />}>Upload Shade Picture</Button>
                                                    </Tag>
                                                }
                                            />
                                        </Form.Item>
                                    </Col>
                                </> : <Col span={6}>
                                    <Form.Item label="Pack Lable" required>
                                        <Input placeholder="Pack Of 2" value={data.packLabel} onChange={(e) => { handleChange({ packLabel: (e.target.value) }); }} />
                                    </Form.Item>
                                </Col>}
                            {data?.variantType === "color" ? <Col span={24}>
                                <Form.Item label="Unique Color Code" required>
                                    <Input placeholder="Soft-001-XD" value={data.colorUniqueCode} onChange={(e) => { handleChange({ colorUniqueCode: (e.target.value) }); }} />
                                </Form.Item>
                            </Col> : <Col span={6}>
                                <Form.Item label="Unique Pack Code" required>
                                    <Input placeholder="Soft-001-XD" value={data.packUniqueCode} onChange={(e) => { handleChange({ packUniqueCode: (e.target.value) }); }} />
                                </Form.Item>
                            </Col>}
                            <Col span={24}>
                                <Form.Item label="Product Picture" required>
                                    <UploadImage
                                        value={data.pictures?.length ? data.pictures : []}
                                        count={8}
                                        onChange={(v, i) => {
                                            setData({ ...data, pictures: v });
                                        }}
                                        listType="picture-card"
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

const VariantModal = forwardRef((props, ref) => {
    const { productDetails } = props;
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});

    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(dt ? { ...dt } : { status: true });
        }
    }));

    return (
        <>
            <Modal
                title={<>Variants of <Typography.Text type="danger">{data?.name}</Typography.Text></>}
                style={{ top: 20 }}
                open={open}
                onCancel={() => { setOpen(false); }}
                destroyOnClose
                maskClosable={false}
                width={800}
                footer={[
                    <Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>
                ]}
            >
                <ProductVarient colorDetails={data} productDetails={productDetails} />
            </Modal>
        </>
    );
});