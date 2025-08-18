/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Card, message, Input, theme, Modal, Typography, Spin, Select } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from 'react';
import Pagination from '../../../components/Pagination';
import util from '../../../../utils/util';
import serviceMaster from '../../../../services/master';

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
    const [qData, setQData] = useState({ page: 1, limit: 20, parentId: selected.parentCategory });

    const addNewModalRef = useRef();
    const columns = [
        {
            title: "Name",
            dataIndex: 'name',
            render: (v, row) => {
                return (
                    <>
                        <Row justify="space-between">
                            <Col>
                                <Typography.Text>{v} <sup style={{ color: colorPrimary }}>{row.tag}</sup> </Typography.Text>
                            </Col>
                            <Col>
                                <Row align="end">
                                    <Col>
                                        {
                                            ar.deleteAccess && selected.subCategory?.includes(row._id)
                                                ? <Popconfirm
                                                    title="Are you sure to delete this sub category?"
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
            if (selected.parentCategory.length) {
                setLoading(true);
                serviceMaster.list(qData).then(res => {
                    setData(res.data?.map((v) => ({ ...v, key: v._id })));
                    setQData({ ...qData, limit: res.extra.limit, page: res.extra.page, total: res.extra.total });
                }).catch(err => { }).finally(() => {
                    setLoading(false);
                });
            }
        }
    }

    const deleteData = (id) => {
        serviceMaster.delete(id).then(res => {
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
        if (selected.parentCategory.length) {
            setQData({ ...qData, parentId: selected.parentCategory })
        }
    }, [selected.parentCategory]);

    return (
        <>
            <Card bordered={false} size="small" title={"List of Sub Category"}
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
    const onChange = (v, key) => {
        qData[key] = v;
        if (v === undefined || v === "") {
            delete qData[key];
            list();
        }
    };

    return (
        <Form onSubmitCapture={list}>
            <Row gutter={12} justify={"space-between"}>
                <Col span={24}>
                    <Input.Search placeholder="Search by name" defaultValue={qData.key} onChange={e => onChange(e.target.value, "key")} enterButton={<SearchOutlined />} onSearch={list} allowClear />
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


    useImperativeHandle(ref, () => ({
        openForm(data) {
            setOpen(true);
            setData({ ...data?.rowDetails, parentId: data.selected.parentCategory });
        }
    }));


    const handleChange = value => {
        if ((ar.addAccess && !data._id) || (ar.editAccess && data._id)) {
            setData({ ...data, ...value });
        }
    }

    function save() {
        setAjxRequesting(true);
        serviceMaster.save({ ...data, }).then(res => {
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
            setData({ ...data, slug: util.removeSpecialChars(data.name), menuTitle: data.name });
        }
    }, [data.name]);

    return (
        <>
            <Modal
                title={<Typography.Text>{data?._id ? "Edit Sub Category" : "Add Sub Category"}</Typography.Text>}
                width={500}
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
                            <Col span={24}>
                                <Form.Item label="Sub Category Name" required>
                                    <Input placeholder="Sub Category Name" onChange={(e) => handleChange({ name: e.target.value })} value={data.name} />
                                </Form.Item>
                            </Col>

                            <Col span={24}>
                                <Form.Item label="Slug" required>
                                    <Input placeholder="Slug" onChange={(e) => handleChange({ slug: util.removeSpecialChars(e.target.value) })} value={data.slug} />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Menu Title" required>
                                    <Input placeholder="Category Name For Menu" onChange={(e) => setData({ ...data, menuTitle: e.target.value })} value={data.menuTitle} />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Tags">
                                    <Select
                                        mode="tags"
                                        style={{
                                            width: '100%',
                                        }}
                                        onChange={(e) => setData({ ...data, tags: e })}
                                        tokenSeparators={[',']}
                                        value={data.tags}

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