/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Input, message, Select, Tag } from 'antd';
import { DeleteOutlined, EditOutlined, LoadingOutlined, PlusOutlined } from '@ant-design/icons';
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from 'react';
import Pagination from '../../components/Pagination';
import util from '../../../utils/util';
import service from '../../../services/productVarient';
import serviceSize from "../../../services/size"



export default function ProductVarient({ productDetails, colorDetails }) {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [size, setSize] = useState([])
    const [qData, setQData] = useState({ page: 1, limit: 20, isAll: 1, productId: productDetails._id, productColorId: colorDetails._id });
    const addNewModalRef = useRef();

    const columns = [
        {
            title: '#',
            width: 40,
            render: (v, row, i) => <b>{i + 1}</b>
        },
        {
            title: 'Inventory',
            dataIndex: 'inventory',
            render: v => parseInt(v)?.toLocaleString('en-IN') + " Quantity",
            width: 250
        },
        {
            title: 'Size',
            dataIndex: 'sizeNumber',
            render: ((v, row) => v + (row?.cupNumber?.name ? `(${row?.cupNumber?.name})` : ''))
        },
        {
            title: 'Code',
            dataIndex: 'code',
        },
        {
            title: 'Default',
            dataIndex: 'isDefault',
            width: 100,
            render: isDefault => isDefault ? <Tag color='green'>Yes</Tag> : <Tag color='red'>No</Tag>
        },
        {
            title: 'Status',
            dataIndex: 'status',
            width: 100,
            render: isActive => isActive ? <Tag color='green'>Active</Tag> : <Tag color='red'>Inactive</Tag>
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

    const deleteData = (id) => {
        service.delete(id).then(res => {
            message.success(res.message);
            list();
        }).catch(err => {
            message.error('Can not delete. Reason: ' + err.message);
        });
    }

    const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

    tableColumns[0].fixed = true;
    tableColumns[tableColumns.length - 1].fixed = 'right';

    const tableProps = {
        bordered: true,
        loading,
        size: 'small',
        title: () => <Search {...{ addNewModalRef, deleteData, qData, setQData, list, }} />,
        showHeader: true,
        footer: null,// () => <Pagination {...{ qData, setQData }} />,
        tableLayout: undefined,
    };

    useEffect(() => {
        list();
        serviceSize.list({ isAll: 1 }).then(res => { setSize(res.data || []) });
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
            <AddForm ref={addNewModalRef} {...{ list, productDetails, size, colorDetails }} />
        </>
    );
}

function Search({ addNewModalRef, qData, setQData, list, }) {

    return (
        <Form onSubmitCapture={list} className="search-form">
            <Row gutter={[12, 12]}>
                <Col span={18}>
                    <Row gutter={[12, 12]}>
                        <Col span={8}>
                            <Form.Item style={{ marginBottom: 0 }}>
                                <Input placeholder="Search by code" defaultValue={qData.code} onChange={e => (setQData({ ...qData, code: e.target.value }))} allowClear />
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
    const { list, productDetails, size, colorDetails } = props;
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);


    const handleChange = (value) => { setData({ ...data, ...value }); }

    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(
                dt
                    ? { ...dt }
                    : { productId: productDetails._id, productColorId: colorDetails._id }
            );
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
                title={(!data._id ? 'Add' : 'Edit') + ' Variant'}
                style={{ top: 20 }}
                open={open}
                okText="Save"
                onOk={save}
                okButtonProps={{ disabled: ajxRequesting }}
                onCancel={() => { setOpen(false); }}
                destroyOnClose
                maskClosable={false}
                width={600}
                className="app-modal-body"
                footer={[
                    <Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>,
                    <Button key="save" type="primary" onClick={save}>save</Button>,
                ]}
            >
                <Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}>
                    <Form layout="vertical">
                        <Row gutter={[12, 2]}>
                            <Col span={12}>
                                <Form.Item label="Inventory" required>
                                    <Input placeholder="Ex- 555" value={data.inventory} onChange={e => { handleChange({ inventory: util.handleInteger(e.target.value) }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Code" required>
                                    <Input placeholder="Code" value={data.code} onChange={e => { handleChange({ code: util.removeSpecialChars(e.target.value).toUpperCase() }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label='Choose Size' required>
                                    <Select placeholder="Select Your Size" value={data?.sizeId} onChange={e => { handleChange({ sizeId: e, cupSizeId: null }) }}
                                        options={
                                            size?.filter(v => v.sizeCategoryId === productDetails.sizeCategoryId)?.map(v => (
                                                {
                                                    value: v?._id,
                                                    label: v?.number,
                                                }
                                            ))
                                        }
                                    />
                                </Form.Item>
                            </Col>
                            {
                                size?.find(v => v._id === data.sizeId)?.type === "withCup"
                                    ? <Col span={12}>
                                        <Form.Item label='Choose Cup Size' required>
                                            <Select placeholder="Select Your Cup Size" value={data?.cupSizeId} onChange={e => { handleChange({ cupSizeId: e }); }}
                                                options={
                                                    size?.find(v => v._id === data.sizeId)?.cup?.map(v => ({
                                                        value: v._id,
                                                        label: v.name
                                                    }))
                                                }
                                            />
                                        </Form.Item>
                                    </Col>
                                    : null
                            }
                            <Col span={24}></Col>
                            <Col span={12}>
                                <Form.Item label="Status" required>
                                    <Select value={data?.status} placeholder="Set Default Product" onChange={e => { handleChange({ status: e }) }} >
                                        <Select.Option value={true}>Active</Select.Option>
                                        <Select.Option value={false}>Inactive</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Is Default" required>
                                    <Select value={data?.isDefault} placeholder="Set Default Product" onChange={e => { handleChange({ isDefault: e }) }} >
                                        <Select.Option value={true}>Yes</Select.Option>
                                        <Select.Option value={false}>No</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                        </Row>
                    </Form>
                </Spin>
            </Modal>
        </>
    );
});