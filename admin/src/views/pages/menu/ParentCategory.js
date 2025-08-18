/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Card, message, Input, Modal, Typography, Spin, theme, InputNumber, Select, Space, Tag } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from 'react';
import Pagination from '../../components/Pagination';
import util from '../../../utils/util';
import service from '../../../services/menu';
import productService from "../../../services/product";
import offerService from "../../../services/offer";
import categroyService from "../../../services/master";
import bogoService from "../../../services/BOGO";

export default function ParentCategory({ selected, setSelected }) {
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
    const [qData, setQData] = useState({ page: 1, limit: 20 });

    const addNewModalRef = useRef();
    const columns = [
        {
            title: "Title",
            dataIndex: 'title',
            render: (v, row) => {
                return (
                    <Row justify="space-between">
                        <Col>
                            <Typography.Text>{v}</Typography.Text>
                        </Col>
                        <Col>
                            <Row align="end">
                                <Col>
                                    {
                                        ar.deleteAccess && selected.parentMenu === row._id
                                            ? <Popconfirm
                                                title="Are you sure to delete this menu item?"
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
                                        ar.editAccess && selected.parentMenu === row._id
                                            ? <Button type="text" size='small' style={{ color: "white" }} icon={<EditOutlined />} onClick={() => { addNewModalRef.current.openForm({ selected, rowDetails: row }) }} />
                                            : null
                                    }
                                </Col>
                                <Col>

                                    {
                                        !ar.editAccess && ar.viewAccess && selected.parentMenu === row._id
                                            ? <Button type="text" size='small' style={{ color: "white" }} icon={<EyeOutlined />} onClick={() => { addNewModalRef.current.openForm({ selected, rowDetails: row }) }} />
                                            : null
                                    }
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                );
            }
        }
    ].filter(item => !item.hidden);

    function list() {
        if (ar.viewAccess) {
            setLoading(true);
            service.list(qData).then(res => {
                setData(res.data?.map((v) => ({ ...v, key: v._id })));
                setQData({ ...qData, limit: res.extra.limit, page: res.extra.page, total: res.extra.total });
            }).catch(err => { }).finally(() => {
                setLoading(false);
            });
        }
    }

    const deleteData = (id) => {
        service.delete(id).then(res => {
            message.success(res.message);
            list();
        }).catch(err => {
            message.error(err.message);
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
                console.log(selectedRowKeys)
                setSelected({ ...selected, parentMenu: selectedRowKeys?.[0] });
            },
            selectedRowKeys: [selected.parentMenu],
            columnWidth: 0,
        },
        tableLayout: undefined,
    };


    useEffect(() => {
        list();
    }, [qData.page, qData.limit]);

    return (
        <>
            <Card bordered={false} size="small" title={"List of Menu Items"}
                extra={
                    <Row justify="end" gutter={12}>
                        <Col>
                            {
                                ar.addAccess
                                    ? <Button type="primary" icon={<PlusOutlined />} onClick={() => { addNewModalRef.current.openForm({ selected }) }}>Add New</Button>
                                    : null
                            }
                        </Col>
                    </Row>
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

                                if (record.linkType !== "Single") {
                                    setSelected({ ...selected, parentMenu: record.key, canShowSub: true });

                                } else {
                                    setSelected({ ...selected, parentMenu: record.key, canShowSub: false });
                                }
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
    const [bogo, setBogo] = useState([]);


    useImperativeHandle(ref, () => ({
        openForm(data) {
            setOpen(true);
            setData({ ...data?.rowDetails });
        }
    }));

    function save() {
        setAjxRequesting(true);
        service.save({ ...data }).then(res => {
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

        categroyService.list({ isAll: 1, status: 1 }).then(({ data }) => {
            setCategory(data || []);
        }).catch(err => { });
        bogoService.list({ isAll: 1 }).then(res => setBogo(res.data));

    }, []);
    return (
        <>
            <Modal
                title={<Typography.Text>{data?._id ? "Edit Menu Item" : "Add Menu Item"}</Typography.Text>}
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
                                <Form.Item label="Link Type" required>
                                    <Select value={data?.linkType} placeholder="Link" onChange={e => { setData({ ...data, linkType: e }) }} >
                                        <Select.Option value={"Single"}>Single</Select.Option>
                                        <Select.Option value={"Dropdown"}>Dropdown</Select.Option>
                                        <Select.Option value={"Mega-Menu"}>Mega Menu Group</Select.Option>

                                    </Select>
                                </Form.Item>
                            </Col>
                            {data.linkType === "Single" && <>
                                <Col span={12}>
                                    <Form.Item label="Menu Item Type" required>
                                        <Select value={data?.type} placeholder="Type" onChange={e => { setData({ ...data, type: e }) }} >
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
                                {data.type === "Custom" && <Col span={24}>
                                    <Form.Item label="URL" required>
                                        <Input placeholder="Paste Full URL" onChange={(e) => setData({ ...data, customURL: e.target.value })} value={data.customURL} />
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
                                    <Form.Item label="Categories" required>
                                        <Select
                                            mode="multiple"
                                            filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                                            placeholder="Choose categories"
                                            value={data.categoryIds}
                                            onChange={ids => { setData({ ...data, categoryIds: ids }) }}
                                            options={category?.map(v => ({
                                                label: v.name,
                                                value: v._id
                                            }))}
                                        />
                                    </Form.Item>
                                </Col>}
                            </>}
                        </Row>
                    </Form>
                </Spin>
            </Modal>
        </>
    );
});