/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, Space, message, Input, Select, Image, DatePicker, Divider, Tag } from "antd";
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined, CloseOutlined, UploadOutlined, } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import TinyMce from "../../utils/TinyMce"
import dayjs from 'dayjs';
import service from "../../services/csr";
import serviceBlog from "../../services/blog";
// import Pagination from "../../components/Pagination";
import Pagination from "../components/Pagination"
import util from "../../utils/util";
import { useNavigate } from "react-router-dom";
import UploadImage from "../../utils/UploadImage";
import moment from "moment";

export default function Csr({ authorId }) {


    const [ar, setAr] = useState({
        viewAccess: util.checkRightAccess("super-admin-access-list"),
        addAccess: util.checkRightAccess("super-admin-access-add"),
        editAccess: util.checkRightAccess("super-admin-access-edit"),
        deleteAccess: util.checkRightAccess("super-admin-access-delete"),
    });

    const [data, setData] = useState([]);
    const [blog, setBlog] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [state, setState] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 20, authorId });
    const navigate = useNavigate();
    const addNewModalRef = useRef();
    const columns = [
        // {
        // 	title: "Feature Image",
        // 	dataIndex: "featureImage",
        // 	render: (v) => <Image src={v} />,
        // },
        {
            title: "Check",
            dataIndex: "title",
            // width: 300,
            render: (v) => <div>Check</div>
        },



        {
            title: "Action",
            dataIndex: "_id",
            width: 70,
            hidden:
                !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
            render: (v, row) => {
                return (
                    <>
                        {ar.deleteAccess ? (
                            <Popconfirm
                                title="Are you sure to delete ?"
                                onConfirm={() => {
                                    deleteData(row._id);
                                }}
                                okText="Yes"
                                cancelText="No"
                            >
                                <Button
                                    type="primary"
                                    size="small"
                                    danger
                                    icon={<DeleteOutlined />}
                                />
                                &nbsp;
                            </Popconfirm>
                        ) : null}

                        {ar.editAccess ? (
                            <Button
                                type="primary"
                                size="small"
                                icon={<EditOutlined />}
                                onClick={() => {
                                    addNewModalRef.current.openForm(row);
                                }}
                            />
                        ) : null}
                        {!ar.editAccess && ar.viewAccess ? (
                            <Button
                                type="primary"
                                size="small"
                                icon={<EyeOutlined />}
                                onClick={() => {
                                    addNewModalRef.current.openForm(row);
                                }}
                            />
                        ) : null}
                    </>
                );
            },
        },
    ].filter((item) => !item.hidden);

    function list() {
        if (ar.viewAccess) {
            setLoading(true);
            service
                .list(qData)
                .then((res) => {
                    setData(res.data?.map((v) => ({ ...v, key: v._id })));
                    setQData({
                        ...qData,
                        limit: res.extra.limit,
                        page: res.extra.page,
                        total: res.extra.total,
                    });
                })
                .catch((err) => { })
                .finally(() => {
                    setLoading(false);
                });
        }
    }

    const deleteData = (id) => {
        service
            .delete(id)
            .then((res) => {
                message.success(res.message);
                list();
                setSelected([]);
            })
            .catch((err) => {
                message.error(err.message);
            });
    };

    const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

    tableColumns[0].fixed = true;
    tableColumns[tableColumns.length - 1].fixed = "right";

    const tableProps = {
        bordered: true,
        loading,
        size: "small",
        // title: () => (
        // 	<Search
        // 		{...{ addNewModalRef, selected, deleteData, qData, setQData, list, ar }}
        // 	/>
        // ),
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
        serviceBlog.list().then((res) => {
            setBlog(res.data)
        })

    }, [qData.page, qData.limit]);

    return (
        <>
            <Card
                bordered={false}
                size="small"
                title={
                    <>
                        <Space>
                            <Button
                                type="dashed"
                                danger
                                icon={<ArrowLeftOutlined />}
                                onClick={() => navigate(-1)}
                            >
                                Back
                            </Button>
                            List of CSR & Sustainability
                        </Space>
                    </>
                }
                extra={
                    <>
                        <Row justify="end" gutter={12}>
                            <Col>
                                {selected.length && ar.deleteAccess ? (
                                    <Popconfirm
                                        title="Are you sure to delete ?"
                                        onConfirm={() => {
                                            deleteData(selected);
                                        }}
                                        okText="Yes"
                                        cancelText="No"
                                    >
                                        <Button
                                            type="primary"
                                            danger
                                            style={{ float: "right" }}
                                            icon={<DeleteOutlined />}
                                        >
                                            Delete Selected
                                        </Button>
                                    </Popconfirm>
                                ) : null}
                            </Col>
                            <Col>
                                {data.length >= 1 ? null :
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => {
                                            addNewModalRef.current.openForm();
                                        }}
                                    >
                                        Add New
                                    </Button>
                                }

                            </Col>
                        </Row>
                    </>
                }
            >
                <Table
                    {...tableProps}
                    pagination={{ position: ["none"], pageSize: qData.limit }}
                    columns={tableColumns}
                    dataSource={data.length ? data : []}
                    scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
                />
                <AddForm ref={addNewModalRef} {...{ list, state, ar, blog }} />
            </Card>
        </>
    );
}

// function Search({ qData, setQData, list }) {
// 	return (
// 		<Form onSubmitCapture={list}>
// 			<Row gutter={12}>
// 				<Col span={6}>
// 					<Input
// 						placeholder="Search by Location Name"
// 						value={qData.key}
// 						onChange={(e) => setQData({ ...qData, key: e.target.value })}
// 						allowClear
// 					/>
// 				</Col>
// 				<Col span={3}>
// 					<Button type="primary" htmlType="submit">
// 						Search
// 					</Button>
// 				</Col>
// 			</Row>
// 		</Form>
// 	);
// }

const AddForm = forwardRef((props, ref) => {
    const { list, ar, authorId, state, blog } = props;
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);

    const handleChange = (value) => {
        if (ar.addAccess || ar.editAccess) {
            setData({ ...data, ...value });
        }
    };
    console.log(data);

    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(dt ? { ...dt } : { authorId });
        },
    }));

    const save = () => {
        setAjxRequesting(true);
        service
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
        if (!data._id) {
            handleChange({ slug: util.removeSpecialChars(data.title || "") });
        }
    }, [data.title]);

    return (
        <>
            <Modal
                title={(!data._id ? "Add" : "Edit") + " CSR & Sustainability"}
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
                width={1600}
                className="app-modal-body-overflow"
                footer={[
                    <Button
                        key="cancel"
                        onClick={() => {
                            setOpen(false);
                        }}
                    >
                        Cancel
                    </Button>,
                    <Button key="save" type="primary" onClick={save}>
                        Save
                    </Button>,
                ]}
            >
                <Spin
                    spinning={ajxRequesting}
                    indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}
                >
                    <Form layout="vertical">
                        <Row gutter={[12, 0]}>
                            <Col span={12}>
                                <Row gutter={[12, 0]}>

                                    <Col span={24}>
                                        <Form.Item label="Feature Image" required>
                                            <UploadImage
                                                value={data.featureImage ? [data.featureImage] : []}
                                                onChange={(v) => {
                                                    setData({ ...data, featureImage: v?.[0] });
                                                }}
                                                listType="picture"
                                                uploadButton={
                                                    <Tag style={{ width: "100%", padding: 10 }}>
                                                        <Button block size="large" type="link" icon={<UploadOutlined />}>Upload Feature Image</Button>
                                                    </Tag>
                                                }
                                            />
                                        </Form.Item>
                                    </Col>

                                </Row>
                            </Col>



                            <Col span={12}>
                                <Form.Item label="Select Blog And News" required>
                                    <Select
                                        placeholder="Select Blog And News"
                                        mode="multiple"
                                        value={data.blogsId}
                                        onChange={(v) => {
                                            handleChange({ blogsId: v });
                                        }}
                                        options={blog.map((v) => ({
                                            value: v._id,
                                            label: v.title,
                                        }))}
                                    ></Select>
                                </Form.Item>
                            </Col>





                            <Col span={12}>
                                <Form.Item label="Certification">
                                    {data?.certificates?.length > 0 ? (
                                        <Col span={24}>
                                            <Variant3 variantDetails={data?.certificates} parentKay="certificates" handleChange={(newData) => handleChange({ ...data, certificates: newData })} />
                                        </Col>
                                    ) : (
                                        <Col span={24}>
                                            <Input placeholder="certificates" onChange={(e) => handleChange({
                                                ...data, certificates: [{
                                                    title: e.target.value,
                                                    image: ""
                                                }]
                                            })} />
                                        </Col>
                                    )}
                                </Form.Item>
                            </Col>

                            <Col span={24}>
                                <Form.Item label="Description" required>
                                    <TinyMce value={data.description} onChange={(v) => { data.description = v }} />
                                </Form.Item>
                            </Col>
                            <Divider dashed />
                        </Row>
                    </Form>
                </Spin>
            </Modal>
        </>
    );
});








function Variant3({ variantDetails: data, parentKay, handleChange }) {
    console.log(data, "do");

    const handleFieldChange = (value, fieldName, index) => {
        const newData = data.map((item, i) => {
            if (i === index) {
                return { ...item, [fieldName]: value };
            }
            return item;
        });
        handleChange(newData, parentKay);
    };

    const handleAddRow = () => {
        handleChange([...data, { title: '', image: "" }], parentKay);
    };

    const handleRemoveRow = (index) => {
        handleChange(data.filter((_, idx) => idx !== index), parentKay);
    };

    return (
        <Table
            bordered
            size="small"
            showHeader
            footer={null}
            tableLayout={undefined}
            pagination={false}
            columns={[
                {
                    title: 'Title',
                    dataIndex: 'title',
                    render: (title, record, index) => (
                        <Input
                            value={title}
                            placeholder="Title"
                            onChange={(e) => handleFieldChange(e.target.value, 'title', index)}
                        />
                    ),
                },

                // {
                // 	title: 'Designation',
                // 	dataIndex: 'designation',
                // 	render: (designation, record, index) => (
                // 		<Input

                // 			value={designation}
                // 			placeholder="Designation"
                // 			onChange={(e) => handleFieldChange(e.target.value, 'designation', index)}
                // 		/>
                // 	),
                // },
                {
                    title: 'Upload Image',
                    dataIndex: 'image',
                    render: (image, record, index) => (
                        // <Input
                        // 	value={image}
                        // 	placeholder="Image URL"
                        // 	onChange={(e) => handleFieldChange(v?.[0] , 'image', index)}
                        // />
                        <UploadImage
                            // value={data.featureImage ? [data.featureImage] : []}
                            value={image ? [image] : []}
                            onChange={(v) => handleFieldChange(v?.[0], 'image', index)}

                            listType="picture-card"
                        />
                    ),
                },
                {
                    width: 100,
                    render: (_, __, i) => (
                        <>
                            {i + 1 === data?.length ? (
                                <Button
                                    icon={<PlusOutlined />}
                                    shape="circle"
                                    type="dashed"
                                    onClick={handleAddRow}
                                />
                            ) : null}
                            {i + 1 === data?.length && i !== 0 ? (
                                <Button
                                    icon={<CloseOutlined />}
                                    shape="circle"
                                    type="dashed"
                                    className="mx-2"
                                    danger
                                    onClick={() => handleRemoveRow(i)}
                                />
                            ) : null}
                        </>
                    ),
                },
            ]}
            dataSource={data}
        />
    );
}
