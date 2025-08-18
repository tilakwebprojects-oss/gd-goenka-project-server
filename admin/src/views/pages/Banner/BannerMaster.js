/* eslint-disable no-unused-vars */
import { Card, Checkbox, Button, Row, Col, Image, Typography, Modal, Form, message, Cascader, Select, Spin, Popconfirm, Pagination, Table, Tag } from "antd";
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import React, { useState, useEffect, forwardRef, useImperativeHandle, useRef } from "react";
import UploadImage from "../../../utils/UploadImage";
import util from "../../../utils/util";
import ServiceBanner from '../../../services/banner';
import service from "../../../services/banner";
import serviceCategory from "../../../services/master"
import serviceProduct from "../../../services/product";

const { SHOW_CHILD } = Cascader;

const HomeBanner = () => {


    const [ar, setAr] = useState({
        viewAccess: util.checkRightAccess('list-banner'),
        addAccess: util.checkRightAccess('add-banner'),
        editAccess: util.checkRightAccess('edit-banner'),
        deleteAccess: util.checkRightAccess('delete-banner'),
        // stateViewAccess: util.checkRightAccess('list-state'),
    });
    const [data, setData] = useState([]);
    const [dataToSave, setDataToSave] = useState({ position: "bidding" })
    const [qData, setQData] = useState({ "position": "home" });
    const [loading, setLoading] = useState(false);
    const editModalRef = useRef();
    const [category, setCategory] = useState([])

    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const [value, setValue] = useState("");
    const columns = [
        {
            title: '#',
            width: 20,
            render: (v, row, i) => <b>{i + 1}</b>
        },
        {
            title: 'Row No.',
            dataIndex: "rowNo",
            width: 20,
            render: (v, row, i) => <b>{v}</b>
        },
        {
            title: 'Image',
            dataIndex: 'picture',
            width: 100,
            render: (v, row) => {
                return <Image src={row.rowNo === 1 ? v[0] : v} height={80} />
            }
        },
        {
            title: 'Products',
            dataIndex: 'productDetails',
            width: 100,
            render: (v) => v?.map(vv => <Tag>{vv?.name}</Tag>)
        },
        {
            title: 'Action',
            dataIndex: '_id',
            width: 70,
            render: (v, row) => {
                return <>
                    <Popconfirm
                        title="Are you sure to delete this image?. Be sure to delete the image from server."
                        onConfirm={() => { handleDelete(row._id); }}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button type="primary" size='small' danger icon={<DeleteOutlined />} />&nbsp;
                    </Popconfirm>
                    <Button type="primary" size='small' icon={<EditOutlined />} onClick={() => { editModalRef.current.openForm(row) }} />
                </>
            }
        },
    ].filter(item => !item.hidden);


    function list() {
        if (ar.viewAccess) {
            setLoading(true);
            ServiceBanner.list().then(res => {
                setData(res.data?.map((v) => ({ ...v, key: v._id })));
                setQData({ ...qData, limit: res.extra.limit, page: res.extra.page, total: res.extra.total });
            }).catch(err => { message.error(err.message) }).finally(() => {
                setLoading(false);
            });
        }
    }

    const saveData = () => {
        service.save(dataToSave).then(res => {
            list();
            setIsModalOpen(false);
        })
            .catch(err => { message.error(err.message) })
    }

    const handleDelete = (id) => {
        service.delete(id)
            .then(res => {
                list();
            })
            .catch(err => { })
    }

    const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

    tableColumns[0].fixed = true;
    tableColumns[tableColumns.length - 1].fixed = 'right';

    const tableProps = {
        bordered: true,
        loading,
        size: 'small',
        showHeader: true,
        footer: () => <Pagination {...{ qData, setQData }} />,
        tableLayout: undefined,
    };

    useEffect(() => {
        list();
        serviceCategory.listWithChildren({ isAll: 1 }).then(res => { setCategory(res.data || []) });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [qData.page, qData.limit])


    return (
        <>
            <Row style={{ display: 'flex', justifyContent: 'right', padding: 10 }}>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => editModalRef.current.openForm()}>Create Banner</Button>
            </Row>
            {/*<Row gutter={[12, 12]}>

                {data?.map((v, i) => (
                    <Col span={6} key={i}>
                        <Card
                            bodyStyle={{ backgroundColor: '#F0F5FA', padding: 0 }}
                            hoverable
                        >
                            <Typography.Text strong style={{ padding: 10 }}>Row No. :- {v.rowNo}</Typography.Text>
                            {v.rowNo === 1 && <Image alt="Banner" src={v.picture[0]} height='166px' />}
                            {v.rowNo !== 1 && <Image alt="Banner" src={v.picture} height='166px' />}
                            <div style={{ textAlign: 'end', padding: 10 }}>
                                <Button type="text" size='small' style={{ color: "#FF5656", }} icon={<DeleteOutlined />} onClick={() => handleDelete(v?._id)} />&nbsp;
                                <Button type="text" size='small' style={{ color: "#FFA113", }} icon={<EditOutlined />} onClick={() => editModalRef.current.openForm(v)} />&nbsp;
                            </div>
                        </Card>
                    </Col>
                ))
                }
            </Row>*/}
            <EditModal ref={editModalRef} {...{ list, category }} />
            <Table
                {...tableProps}
                pagination={{ position: ['none'], pageSize: qData.limit }}
                columns={tableColumns}
                dataSource={data.length ? data : []}
                scroll={{ y: 'calc(100vh - 340px)', x: 'calc(100vw - 387px)' }}
            />
            <Modal title="Create Banner" open={isModalOpen} onOk={saveData} onCancel={handleCancel}>
                <Col span={24}>
                    <Form.Item label="Photo" style={{ width: "300px" }}>
                        {/*<UploadImage    {...{ count: 1, fileList, setFileList }} />*/}
                        <UploadImage
                            value={data.picture ? [data.picture] : []}
                            onChange={v => setDataToSave({ picture: v?.[0] })}
                            listType="picture-card"
                        />
                    </Form.Item>
                </Col>
            </Modal>
        </>
    )
}


const EditModal = forwardRef((props, ref) => {
    const { list, category } = props;
    const [open, setOpen] = useState(false);
    const [data, setData] = useState([]);
    const [productsData, setProductsData] = useState([])
    const [dataToSave, setDataToSave] = useState({})
    const [ajxRequesting, setAjxRequesting] = useState(false)
    const handleChange = (v, k) => {
        let varDt = dataToSave;
        let keys = k?.split('.');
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
        setDataToSave({ ...dataToSave, ...v });
    }
    const saveData = () => {
        service.save(dataToSave).then(res => {
            list();
            setOpen(false);
        })
            .catch(err => {
                message.error(err.message)
            })
    }
    useImperativeHandle(ref, () => ({

        openForm(dt) {
            setOpen(true);
            setDataToSave(
                dt
                    ? { ...dt }
                    : {}
            );
        }
    }));

    function listProducts() {
        setAjxRequesting(true);
        serviceProduct
            .list({ isAll: 1, categoryIds: data.categoryIds })
            .then((res) => {
                setProductsData(res.data?.map((v) => ({ label: v.name, value: v._id })));
            })
            .catch((err) => {
                message.error(err.message)
            })
            .finally(() => {
                setAjxRequesting(false);
            });
    }

    useEffect(() => {
        listProducts();
    }, [data.categoryIds])

    return (
        <>
            <Modal
                title={(!dataToSave._id ? 'Add' : 'Edit') + ' Banner'}
                style={{ top: 20 }}
                open={open}
                okText="Save"
                onOk={saveData}
                onCancel={() => { setOpen(false); }}
                destroyOnClose
                maskClosable={false}
                width={1000}
                footer={[
                    <Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>,
                    <Button key="save" type="primary" onClick={saveData}>Save</Button>,
                ]}
            >
                <Spin spinning={ajxRequesting} >
                    <Form layout="vertical">
                        <Row gutter={[12, 12]}>
                            <Col span={24}>
                                <Form.Item label='Choose Row Number' required>
                                    <Select placeholder="Select Your Products" onChange={e => { handleChange(e, "rowNo"); }} value={dataToSave?.rowNo} options={[1, 2, 3, 4, 5].map(v => ({ label: v, value: v }))} />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label='Choose Category' required>
                                    <Cascader
                                        style={{
                                            width: '100%',
                                        }}
                                        value={dataToSave?.categoryIds}
                                        options={category}
                                        onChange={e => { handleChange(e, "categoryIds"); }}
                                        multiple
                                        maxTagCount="responsive"
                                        showCheckedStrategy={SHOW_CHILD}

                                    />

                                </Form.Item>
                            </Col>
                            {dataToSave?.categoryIds?.length > 0 && <Col span={24}>
                                <Form.Item label='Choose Products' required>
                                    <Select placeholder="Select Your Products" type="multiple" onChange={e => { handleChange(e, "productIds"); }} value={dataToSave.productIds} options={productsData} />
                                </Form.Item>
                            </Col>}
                            {dataToSave?.rowNo !== 1 && <Col span={24}>
                                <Form.Item label="Photo" style={{ width: "300px" }}>
                                    <UploadImage
                                        value={dataToSave.picture ? dataToSave.picture : []}
                                        onChange={v => setDataToSave({ ...dataToSave, picture: v?.[0] })}
                                        listType="picture-card"
                                    />
                                </Form.Item>
                            </Col>}
                            {dataToSave?.rowNo === 1 && <Col span={24}>
                                <Form.Item label="Photo" style={{ width: "300px" }}>
                                    <UploadImage
                                        value={dataToSave?.picture?.length ? dataToSave.picture : []}
                                        onChange={v => setDataToSave({ ...dataToSave, picture: v })}
                                        listType="picture-card"
                                        count={10}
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


export default HomeBanner;