/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, Space, message, Input, Switch, Select, Tag } from 'antd';
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from 'react';
import serviveSubAdmin from '../../../services/subadmin';
import Pagination from '../../components/Pagination';
import util from '../../../utils/util';

export default function SubAdmin({ stateId }) {

    const [ar, setAr] = useState({
        viewAccess: util.checkRightAccess('super-admin-access-list'),
        addAccess: util.checkRightAccess('super-admin-access-add'),
        editAccess: util.checkRightAccess('super-admin-access-edit'),
        deleteAccess: util.checkRightAccess('super-admin-access-delete'),
    });
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20, stateId });
    const addNewModalRef = useRef();
    const columns = [
        {
            title: 'First Name',
            dataIndex: 'firstName',
            // width: 300,
        },
        {
            title: 'Last Name',
            dataIndex: 'lastName',
            // width: 300,
        },
        {
            title: 'Contact Number',
            dataIndex: 'phone',
            // width: 300,
        },
        {
            title: 'E-Mail',
            dataIndex: 'email',
            // width: 300,
        },
        // {
        //     title: 'Role',
        //     dataIndex: 'role',
        //     // width: 300,
        // },
        {
            title: 'Status',
            dataIndex: 'status',
            width: 60,
            render: isActive => {
                if (isActive) {
                    return <Tag color='green'>Active</Tag>
                } else {
                    return <Tag color='red'>Inactive</Tag>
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
                                title="Are you sure to delete this Sub-Admin?"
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
            serviveSubAdmin.list(qData).then(res => {
                setData(res.data?.map((v) => ({ ...v, key: v._id })));
                setQData({ ...qData, limit: res.extra.limit, page: res.extra.page, total: res.extra.total });
            }).catch(err => { }).finally(() => {
                setLoading(false);
            });
        }
    }

    const deleteData = (id) => {
        serviveSubAdmin.delete(id).then(res => {
            message.success(res.message);
            list();
            setSelected([]);
        }).catch(err => {
            message.error(err.message, 'error');
        })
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
        },
        tableLayout: undefined,
    };

    useEffect(() => {
        list();
    }, [qData.page, qData.limit]);

    return (
        <>
            <Card bordered={false} size="small" title={
                <>
                    <Space>
                        List of Sub Admins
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
                                            title="Are you sure to delete these selected images?"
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
                <AddForm ref={addNewModalRef} {...{ list, ar }} />
            </Card>
        </>
    );
};

function Search({ qData, setQData, list }) {
    return (
        <Form onSubmitCapture={list}>
            <Row gutter={12}>
                <Col span={6}>
                    <Input placeholder="Search by name / phone / email" value={qData.key} onChange={e => (setQData({ ...qData, key: e.target.value }))} allowClear />
                </Col>

                <Col span={3}>
                    <Button type="primary" htmlType="submit">Search</Button>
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
    const possibleRights = ['Product','User','Coupon', 'Sub Admin', 'Profile','Menu','Category','Brand','Attributes','Products','Popular Search','Colors','Size','Size Chart','Size Category','All About Products','Customization','Header Customization','Homepage Customization','Banner Master','BOGO','Single Offer','Orders','Blog Master','Blogs','Authors','Blog Comments','Setting Master','Delivery Area','Application','Contact Us','Settings','News Letter','User Queries','FAQ','Feedbacks']

    const handleChange = (value) => {
        if (ar.addAccess || ar.editAccess) {
            setData({ ...data, ...value });
        }
    }


    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(
                dt
                    ? { adminRights: [], ...dt }
                    : { adminRights: [] }
            );
        }
    }));

    const save = () => {
        setAjxRequesting(true);
        if (!data?._id) {
            if (data?.password) {
                serviveSubAdmin.save(data).then((res) => {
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
            } else {
                message.error("Password is Required");
                setAjxRequesting(false);
            }
        } else {
            serviveSubAdmin.save(data).then((res) => {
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

    }

    return (
        <>
            <Modal
                title={(!data._id ? 'Add' : 'Edit') + ' Sub-Admin'}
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
                    <Button key="save" type="primary" onClick={save}>Save</Button>
                ]}
            >
                <Spin spinning={ajxRequesting} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}>
                    <Form layout="vertical">
                        <Row gutter={[12, 0]}>
                            <Col span={12}>
                                <Form.Item label="First Name" required>
                                    <Input placeholder="Aishwary" value={data.firstName} onChange={e => { handleChange({ firstName: e.target.value }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Last Name" required>
                                    <Input placeholder="Nigam" value={data.lastName} onChange={e => { handleChange({ lastName: e.target.value }) }} />
                                </Form.Item>
                            </Col>

                            <Col span={12}>
                                <Form.Item label="E-Mail" required>
                                    <Input placeholder="aishwary@test.com" value={data.email} onChange={e => { handleChange({ email: e.target.value }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Contact Number" required>
                                    <Input placeholder="+910000000000" value={data.phone} onChange={e => { handleChange({ phone: e.target.value }) }} />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Choose Modules" required>
                                    <Select
                                        placeholder="Product, Coupon etc...."
                                        filterOption={(input, option) => option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                                        mode='multiple'
                                        value={data?.adminRights}
                                        onChange={e => { handleChange({ adminRights: e }); }}
                                        options={possibleRights?.map(v => ({ value: v, label: v }))}
                                    />
                                </Form.Item>
                            </Col>
                            {
                                !data._id ?
                                    <Col span={12}>
                                        <Form.Item label="Set Password" required>
                                            <Input placeholder="*********" type='password' value={data.password} onChange={e => { handleChange({ password: util.removeSpecialChars(e.target.value) }) }} />
                                        </Form.Item>
                                    </Col>
                                    :
                                    <Col span={12}>
                                        <Form.Item label="Update Password" required>
                                            <Input placeholder="*********" type='password' value={data.password} onChange={e => { handleChange({ password: e.target.value }) }} />
                                        </Form.Item>
                                    </Col>
                            }
                            <Col span={12}>
                                <Form.Item label="Status" required>
                                    <Select value={data.status} onChange={e => { handleChange({ status: e }) }} >
                                        <Select.Option value={true} >Active</Select.Option>
                                        <Select.Option value={false}>Inactive</Select.Option>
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