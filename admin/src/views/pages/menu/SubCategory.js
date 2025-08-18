/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Card, message, Input, theme, Modal, Typography, Spin, Select, Space, Tag, Cascader } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from 'react';
import Pagination from '../../components/Pagination';
import util from '../../../utils/util';
import service from '../../../services/menu';
import productService from "../../../services/product";
import offerService from "../../../services/offer";
import bogoService from "../../../services/BOGO";
import categroyService from "../../../services/master";
import attributeService from "../../../services/attribute";
const { SHOW_CHILD } = Cascader;

export default function SubCategory({ selected, setSelected }) {
    const [ar, setAr] = useState({
        viewAccess: true || util.checkRightAccess(),
        addAccess: true || util.checkRightAccess(),
        editAccess: true || util.checkRightAccess(),
        deleteAccess: true || util.checkRightAccess(),
        viewRightAccess: true || util.checkRightAccess(),
    });
    const { token: { colorPrimary } } = theme.useToken();

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [qData, setQData] = useState({ page: 1, limit: 20, parentId: selected.parentMenu });

    const addNewModalRef = useRef();
    const columns = [
        {
            title: "Name",
            dataIndex: 'title',
            render: (v, row) => {
                return (
                    <>
                        <Row justify="space-between">
                            <Col>
                                <Typography.Text>{v}</Typography.Text>
                            </Col>
                            <Col>
                                <Typography.Text>{row?.type}</Typography.Text>
                            </Col>
                            {/*<Col span={12}>
                                <Typography.Text>{row.productDetails?.length > 0 ? row?.productDetails.map(vv => <Tag>{vv?.name}</Tag>) : row.offerDetails?.length > 0 ? row?.offerDetails.map(vv => <Tag>{vv?.title}</Tag>) : row.categoryDetails?.length > 0 ? row?.categoryDetails.map(vv => <Tag>{vv?.name}</Tag>) : "NO DATA"}</Typography.Text>
                </Col>*/}
                            <Col>
                                <Row align="end">
                                    <Col>
                                        {
                                            ar.deleteAccess && selected.subCategory?.includes(row._id)
                                                ? <Popconfirm
                                                    title="Are you sure to delete this sub menu item?"
                                                    onConfirm={() => { deleteData(row._id); }}
                                                    okText="Yes"
                                                    cancelText="No"
                                                >
                                                    <Button type="text" size='small' style={{ color: "white" }} icon={<DeleteOutlined />} />&nbsp;
                                                </Popconfirm>
                                                : null
                                        }
                                    </Col>
                                    <Col>
                                        {
                                            ar.editAccess && selected.subCategory?.includes(row._id)
                                                ? <Button type="text" size='small' style={{ color: "white" }} icon={<EditOutlined />} onClick={() => { addNewModalRef.current.openForm({ selected, rowDetails: row }) }} />
                                                : null
                                        }
                                    </Col>
                                    <Col>

                                        {
                                            !ar.editAccess && ar.viewAccess && selected.subCategory?.includes(row._id)
                                                ? <Button type="text" size='small' style={{ color: "white" }} icon={<EyeOutlined />} onClick={() => { addNewModalRef.current.openForm({ selected, rowDetails: row }) }} />
                                                : null
                                        }
                                    </Col>
                                </Row>
                            </Col>
                        </Row>
                    </>
                );
            }
        }
    ].filter(item => !item.hidden);

    function list() {
        if (ar.viewAccess) {
            if (selected.parentMenu.length) {
                setLoading(true);
                service.list(qData).then(res => {
                    setData(res.data?.map((v) => ({ ...v, key: v._id })));
                    setQData({ ...qData, limit: res.extra.limit, page: res.extra.page, total: res.extra.total });
                }).catch(err => { }).finally(() => {
                    setLoading(false);
                });
            }
        }
    }

    const deleteData = (id) => {
        service.delete(id).then(res => {
            message.success(res.message);
            list();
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
        size: 'middle',
        title: () => <Search {...{ addNewModalRef, deleteData, qData, setQData, list, ar }} />,
        showHeader: false,
        footer: () => <Pagination {...{ qData, setQData }} />,
        rowSelection: {
            onChange: (selectedRowKeys) => {
                setSelected({ ...selected, subCategory: selectedRowKeys });
            },
            selectedRowKeys: selected.subCategory,
            columnWidth: 0,
        },
        tableLayout: undefined,
    };


    useEffect(() => {
        list();
    }, [qData.page, qData.limit, qData.parentId]);

    useEffect(() => {
        if (selected.parentMenu.length) {
            setQData({ ...qData, parentId: selected.parentMenu })
        }
    }, [selected.parentMenu]);

    return (
        <>
            <Card bordered={false} size="small" title={"List of Sub Menu Items"}
                extra={
                    <>
                        <Row justify="end" gutter={12}>
                            <Col>
                                {
                                    ar.addAccess
                                        ? <Button type="primary" icon={<PlusOutlined />} onClick={() => { addNewModalRef.current.openForm({ selected }) }}>Add New</Button>
                                        : null
                                }
                            </Col>
                        </Row>
                    </>
                }>
                <Table
                    className="table-row-border-none"
                    {...tableProps}
                    pagination={{ position: ['none'], pageSize: qData.limit }}
                    columns={tableColumns}
                    dataSource={data.length ? data : []}
                    scroll={{ y: 'calc(100vh - 340px)', x1: 'calc(100vw - 387px)' }}
                    onRow={(record) => {
                        return {
                            onClick: (event) => {
                                setSelected({ ...selected, subCategory: [record.key] });
                            }
                        };
                    }}
                    style={{ cursor: 'pointer' }}
                />
                <AddForm ref={addNewModalRef} {...{ list, ar, selected }} />
            </Card>
        </>
    );
};

function Search({ qData, setQData, list }) {
    return (
        <Form onSubmitCapture={list}>
            <Row gutter={12} justify={"space-between"}>
                <Col span={24}>
                    <Input.Search placeholder="Search by name" value={qData.key} onChange={e => (setQData({ ...qData, key: e.target.value }))} enterButton={<SearchOutlined />} onSearch={list} />
                </Col>
            </Row>
        </Form>
    );
};

const AddForm = forwardRef((props, ref) => {
    const { list, ar } = props;
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);

    const [products, setProducts] = useState([]);
    const [offers, setOffers] = useState([]);
    const [category, setCategory] = useState([]);
    const [attribute, setAttribute] = useState([])
    const [bogo, setBogo] = useState([]);


    useImperativeHandle(ref, () => ({
        openForm(data) {
            setOpen(true);
            setData({ ...data?.rowDetails, parentId: data.selected.parentMenu });
        }
    }));


    const handleChange = value => {
        if ((ar.addAccess && !data._id) || (ar.editAccess && data._id)) {
            setData({ ...data, ...value });
        }
    }

    function save() {
        setAjxRequesting(true);
        service.save({ ...data, }).then(res => {
            message.success(res.message);
            setOpen(false);
            list();
        }).catch(err => {
            message.error(err.message || err.errors?.[0]?.msg);
        }).finally(() => {
            setAjxRequesting(false);
        });
    }

    useEffect(() => {
        if (!data._id) {
            setData({ ...data, slug: util.removeSpecialChars(data.name) });
        }
    }, [data.name]);

    useEffect(() => {
        if (!data._id) {
            setData({ ...data, code: util.removeSpecialChars(data.title) });
        }
    }, [data.title]);

    useEffect(() => {
        productService.list({ isAll: 1, status: 1 }).then(({ data }) => {
            setProducts(data || []);
        }).catch(err => { });

        offerService.list({ isAll: 1, status: 1 }).then(({ data }) => {
            setOffers(data || []);
        }).catch(err => { });

        // categroyService.list({ isAll: 1, status: 1 }).then(({ data }) => {
        //     setCategory(data || []);
        // }).catch(err => { });
        categroyService.listWithChildren({ isAll: 1 }).then(res => { setCategory(res.data || []) });
        bogoService.list({ isAll: 1 }).then(res => setBogo(res.data));

    }, []);
    useEffect(() => {
        if (data.cascaderCategoryIds) {
            const flattenedIds = data.cascaderCategoryIds?.reduce((acc, innerArray) => {
                innerArray?.forEach(id => {
                    acc.add(id);
                });
                return acc;
            }, new Set());
            const uniqueIds = Array.from(flattenedIds) || [];
            attributeService.listByCat({ isAll: 1, status: 1, categoryIds: uniqueIds }).then(({ data }) => {
                setAttribute(data || []);
            }).catch(err => { });
        }

    }, [data.cascaderCategoryIds]);
    return (
        <>
            <Modal
                title={<Typography.Text>{data?._id ? "Edit Sub Menu Item" : "Add Sub Menu Item"}</Typography.Text>}
                width={800}
                okText="Save"
                onOk={save}
                okButtonProps={{ disabled: ajxRequesting }}
                onCancel={() => { setOpen(false) }}
                open={open}
                destroyOnClose
                footer={[
                    <Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>,
                    <Button key="save" type="primary" onClick={save}>Save</Button>,
                ]}
            >
                <Spin spinning={ajxRequesting}>
                    <Form layout="vertical" disabled={(!ar.addAccess && !ar.editAccess)} >
                        <Row gutter={20} style={{ marginTop: 20 }}>
                            <Col span={12}>
                                <Form.Item label="Index" required>
                                    <Input placeholder="Ex: 1" onChange={(e) => setData({ ...data, index: e.target.value })} value={data.index} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Title" required>
                                    <Input placeholder="Ex: Activewear" value={data.title} onChange={(e) => { setData({ ...data, title: e.target.value }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Code" required>
                                    <Input placeholder="Ex: activewear" onChange={(e) => setData({ ...data, code: e.target.value })} value={data.code} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Menu Item Type" required>
                                    <Select value={data?.type} placeholder="Choose menu type" onChange={e => { setData({ ...data, type: e }) }}>
                                        <Select.Option value={"Offer"}>Offer</Select.Option>
                                        <Select.Option value={"Custom"}>Custom URL</Select.Option>
                                        <Select.Option value={"Category"}>Category</Select.Option>
                                        <Select.Option value={"Bogo"}>BOGO</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            {/* <Col span={24}>
                            <Form.Item label="Tag" required>
                                <Input placeholder="Ex: Hot Selling" value={data.tag} onChange={(e) => { setData({ ...data, tag: e.target.value }) }} />
                            </Form.Item>
        </Col>*/}
                            {data.type === "Product Group" && <Col span={24}>
                                <Form.Item label="Products" required>
                                    <Select
                                        mode="multiple"
                                        filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                                        placeholder="Choose Products"
                                        value={data.productIds}
                                        onChange={ids => { setData({ ...data, productIds: ids }) }}
                                        options={products?.map(v => ({
                                            label: v.name,
                                            value: v._id
                                        }))}
                                    />
                                </Form.Item>
                            </Col>}
                            {data.type === "Offer" && <Col span={24}>
                                <Form.Item label="Offers" required>
                                    <Select
                                        mode="multiple"
                                        placeholder="Choose offers"
                                        value={data.offerIds}
                                        onChange={ids => { setData({ ...data, offerIds: ids }) }}
                                        options={offers?.map(v => ({
                                            label: <Space size={10}><Typography.Text>{v.title}</Typography.Text><Typography.Text type="danger">{v.discountPercent} % OFF</Typography.Text></Space>,
                                            value: v._id
                                        }))}
                                    />
                                </Form.Item>
                            </Col>}
                            {data.type === "Bogo" && <Col span={24}>
                                <Form.Item label="Bogo" required>
                                    <Select
                                        mode="multiple"
                                        placeholder="Choose Bogo offers"
                                        value={data.bogoIds}
                                        onChange={ids => { setData({ ...data, bogoIds: ids }) }}
                                        options={bogo?.map(v => ({
                                            label: <Space size={10}><Typography.Text>{v.title}</Typography.Text></Space>,
                                            value: v._id
                                        }))}
                                    />
                                </Form.Item>
                            </Col>}
                            {data.type === "Category" && <Col span={24}>
                                <Form.Item label='Choose Category' required>
                                    <Cascader style={{ width: '100%', }} value={data?.cascaderCategoryIds} options={category} onChange={e => { handleChange({ cascaderCategoryIds: e }); }} multiple placeholder="Choose categories" maxTagCount="responsive" showCheckedStrategy={SHOW_CHILD} />
                                </Form.Item>
                            </Col>}
                            {data.type === "Custom" && <Col span={24}>
                                <Form.Item label="URL" required>
                                    <Input placeholder="Paste Full URL" onChange={(e) => setData({ ...data, customURL: e.target.value })} value={data.customURL} />
                                </Form.Item>
                            </Col>}
                            {data.type === "Category" && <Col span={24}>
                                <Form.Item label="Render Attributes" required>
                                    <Select value={data.renderAttributes} allowClear placeholder="Search By Date" onChange={v => { setData({ ...data, renderAttributes: v }) }} >
                                        <Select.Option value={true}>Yes</Select.Option>
                                        <Select.Option value={false}>No</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>}
                            {data.renderAttributes === true && <Col span={24}>
                                <Form.Item label="Attributes" required>
                                    <Select
                                        filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                                        mode="multiple"
                                        placeholder="Choose Attributes"
                                        value={data.attributeIds}
                                        onChange={ids => { setData({ ...data, attributeIds: ids }) }}
                                        options={attribute?.map(v => ({
                                            label: v.name,
                                            value: v._id
                                        }))}
                                    />
                                </Form.Item>
                            </Col>}

                        </Row>
                    </Form>
                </Spin>
            </Modal>
        </>
    );
});