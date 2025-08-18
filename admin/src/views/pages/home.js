/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Modal, Spin, Card, Space, message, Input, Select, Image, } from "antd";
import { CloseOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined, } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef, } from "react";
import UploadImage from "../../utils/UploadImage";
import serviceHome from "../../services/home";
import serviceIndustry from "../../services/indusrty";
import serviceTestimonial from "../../services/testimonials";
import serviceServices from "../../services/services";
import serviceBlogs from "../../services/blog";

import Pagination from "../components/Pagination";
import util from "../../utils/util";
import { useNavigate } from "react-router-dom";

export default function Home({ stateId, teamId, testimonialId, projectId }) {
    const [ar, setAr] = useState({
        viewAccess: util.checkRightAccess("super-admin-access-list"),
        addAccess: util.checkRightAccess("super-admin-access-add"),
        editAccess: util.checkRightAccess("super-admin-access-edit"),
        deleteAccess: util.checkRightAccess("super-admin-access-delete"),
    });

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [state, setState] = useState([]);
    const [service, setService] = useState([])
    const [blog, setBlog] = useState([])
    const [industry, setIndustry] = useState([])
    const [testimonials, setTestimonials] = useState([])
    const [qData, setQData] = useState({ page: 1, limit: 20, stateId, teamId, testimonialId, projectId });
    const navigate = useNavigate();
    const addNewModalRef = useRef();
    const columns = [
        {
            title: "Check",
            dataIndex: "Check",
            render: (v, row) => <duv>Check</duv>,
            // width: 150,
        },
        
        {
            title: "Action",
            dataIndex: "_id",
            width: 60,
            hidden:
                !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
            render: (v, row) => {
                return (
                    <>
                        {/* {ar.deleteAccess ? (
              <Popconfirm
                title="Are you sure to delete this Detail?"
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
            ) : null} */}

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
            serviceHome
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
        serviceHome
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
        //     <Search
        //         {...{ addNewModalRef, selected, deleteData, qData, setQData, list, ar }}
        //     />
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
        if (ar.viewAccess) {
            serviceServices
                .list({ isAll: 1, })
                .then((res) => {
                    setService(res.data);
                })
                .catch((err) => {
                    message.error(" Data Not Loaded");
                });
        }
        if (ar.viewAccess) {
            serviceTestimonial
                .list({ isAll: 1, _id: testimonialId })
                .then((res) => {
                    setTestimonials(res.data);
                })
                .catch((err) => {
                    message.error("Testimonial Data Not Loaded");
                });
        }
        if (ar.viewAccess) {
            serviceBlogs
                .list({ isAll: 1, _id: testimonialId })
                .then((res) => {
                    setBlog(res.data);
                })
                .catch((err) => {
                    message.error("Property Data Not Loaded");
                });
        }
        if (ar.viewAccess) {
            serviceIndustry
                .list({ isAll: 1, _id: testimonialId })
                .then((res) => {
                    setIndustry(res.data);
                })
                .catch((err) => {
                    message.error(" Data Not Loaded");
                });
        }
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
                            Home Page Data
                        </Space>
                    </>
                }
                extra={
                    <>
                        <Row justify="end" gutter={12}>
                            {/* <Col>
                {selected.length && ar.deleteAccess ? (
                  <Popconfirm
                    title="Are you sure to delete these selected About Data?"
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
              </Col> */}
                            <Col>
                                {data.length<1 ? (
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => {
                                            addNewModalRef.current.openForm();
                                        }}
                                    >
                                        Add New
                                    </Button>
                                ) : null}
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
                <AddForm ref={addNewModalRef} {...{ list, state, ar, blog, testimonials, industry, service }} />
            </Card>
        </>
    );
}

function Search({ qData, setQData, list }) {
    return (
        <Form onSubmitCapture={list}>
            <Row gutter={12}>
                <Col span={6}>
                    <Input
                        placeholder="Search by Name"
                        value={qData.key}
                        onChange={(e) => setQData({ ...qData, key: e.target.value })}
                        allowClear
                    />
                </Col>
                <Col span={3}>
                    <Button type="primary" htmlType="submit">
                        Search
                    </Button>
                </Col>
            </Row>
        </Form>
    );
}

const AddForm = forwardRef((props, ref) => {
    const { list, ar, stateId, state, blog, testimonials, industry, service } = props;
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);

    const handleChange = (value) => {
        if (ar.addAccess || ar.editAccess) {
            setData({ ...data, ...value });
        }
    };

    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(dt ? { ...dt } : { stateId });
        },
    }));

    const save = () => {
        setAjxRequesting(true);
        serviceHome
            .save(data)
            .then((res) => {
                //setData(res.data);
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

    return (
        <>
            <Modal
                title={(!data?._id ? "Add" : "Edit") + " Home page"}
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
                width={1300}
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
                                <Form.Item label="At Tresor Heading" required>
                                    <Input
                                        placeholder="At Tresor Heading "
                                        value={data.atHeading}
                                        onChange={(e) => {
                                            handleChange({ atHeading: e.target.value });
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="At Tresor Detail " required>
                                    <Input.TextArea
                                        placeholder="At Tresor Detail"
                                        value={data.atDetail}
                                        onChange={(e) => {
                                            handleChange({ atDetail: e.target.value });
                                        }}
                                    />
                                </Form.Item>
                            </Col>

                            <Col span={24}>
                                <Form.Item label="Features points">
                                    {data?.feature?.length > 0 ? (
                                        <Col span={24}>
                                            <Variant variantDetails={data?.feature} parentKay="feature" handleChange={(newData) => handleChange({ ...data, feature: newData })} />
                                        </Col>
                                    ) : (
                                        <Col span={24}>
                                            <Input placeholder="feature" onChange={(e) => handleChange({
                                                ...data, feature: [{
                                                    name: e.target.value,
                                                    image: "",
                                                    detail: e.target.value

                                                }]
                                            })} />
                                        </Col>
                                    )}
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Select Services" required>
                                    <Select
                                        placeholder="Select Your Services"
                                        mode="multiple"
                                        value={data.servicesId}
                                        onChange={(v) => {
                                            handleChange({ servicesId: v });
                                        }}
                                        options={service.map((v) => ({
                                            value: v._id,
                                            label: v.title,
                                        }))}
                                    ></Select>
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Upload Video" required>
                                    <UploadImage
                                        value={data.video ? [data.video] : []}
                                        onChange={(v) => {
                                            setData({ ...data, video: v?.[0] });
                                        }}
                                        listType="picture-card"
                                    />
                                </Form.Item>
                            </Col>


                            <Col span={6}>
                                <Form.Item label="Step 1 Heading" required>
                                    <Input
                                        placeholder="Step 1 Heading"
                                        value={data.stepOneHeading}
                                        onChange={(e) => {
                                            handleChange({ stepOneHeading: e.target.value });
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Step 1 Detail" required>
                                    <Input.TextArea
                                        placeholder="Step 1 Detail"
                                        value={data.stepOneDetail}
                                        onChange={(e) => {
                                            handleChange({ stepOneDetail: e.target.value });
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Step 2 Heading" required>
                                    <Input
                                        placeholder="Step 2 Heading"
                                        value={data.stepTwoHeading}
                                        onChange={(e) => {
                                            handleChange({ stepTwoHeading: e.target.value });
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Step 2 Detail" required>
                                    <Input.TextArea
                                        placeholder="Step 2 Detail"
                                        value={data.stepTwoDetail}
                                        onChange={(e) => {
                                            handleChange({ stepTwoDetail: e.target.value });
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Step 3 Heading" required>
                                    <Input
                                        placeholder="Step 3 Heading"
                                        value={data.stepThreeHeading}
                                        onChange={(e) => {
                                            handleChange({ stepThreeHeading: e.target.value });
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item label="Step 3 Detail" required>
                                    <Input.TextArea
                                        placeholder="Step 3 Detail"
                                        value={data.stepThreeDetail}
                                        onChange={(e) => {
                                            handleChange({ stepThreeDetail: e.target.value });
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="WHY CHOOSE US">
                                    {data?.chooseUs?.length > 0 ? (
                                        <Col span={24}>
                                            <Variant2 variantDetails={data?.chooseUs} parentKay="choose Us" handleChange={(newData) => handleChange({ ...data, chooseUs: newData })} />
                                        </Col>
                                    ) : (
                                        <Col span={24}>
                                            <Input placeholder="choose Us" onChange={(e) => handleChange({
                                                ...data, chooseUs: [{
                                                    name: e.target.value,
                                                    logo: "",
                                                    description: ""

                                                }]
                                            })} />
                                        </Col>
                                    )}
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Records">
                                    {data?.records?.length > 0 ? (
                                        <Col span={24}>
                                            <Variant3 variantDetails={data?.records} parentKay="records" handleChange={(newData) => handleChange({ ...data, records: newData })} />
                                        </Col>
                                    ) : (
                                        <Col span={24}>
                                            <Input placeholder="records" onChange={(e) => handleChange({
                                                ...data, records: [{
                                                    name: e.target.value,
                                                    count: "",


                                                }]
                                            })} />
                                        </Col>
                                    )}
                                </Form.Item>
                            </Col>

                            <Col span={12}>
                                <Form.Item label="Select Industry" required>
                                    <Select
                                        placeholder="Select Your Industry"
                                        mode="multiple"
                                        value={data.industryId}
                                        onChange={(v) => {
                                            handleChange({ industryId: v });
                                        }}
                                        options={industry.map((v) => ({
                                            value: v._id,
                                            label: v.name,
                                        }))}
                                    ></Select>
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Select Testimonials" required>
                                    <Select
                                        placeholder="Select Your Testimonials"
                                        mode="multiple"
                                        value={data.testimonialsId}
                                        onChange={(v) => {
                                            handleChange({ testimonialsId: v });
                                        }}
                                        options={testimonials.map((v) => ({
                                            value: v._id,
                                            label: v.name,
                                        }))}
                                    ></Select>
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Select Blogs" required>
                                    <Select
                                        placeholder="Select Your Blogs"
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

                        </Row>
                    </Form>
                </Spin>
            </Modal>
        </>
    );
});



function Variant({ variantDetails: data, parentKay, handleChange }) {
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
        handleChange([...data, { name: '', image: "" }], parentKay);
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
                    title: 'Name',
                    dataIndex: 'name',
                    render: (name, record, index) => (
                        <Input
                            value={name}
                            placeholder="Name"
                            onChange={(e) => handleFieldChange(e.target.value, 'name', index)}
                        />
                    ),
                },
                {
                    title: 'Details',
                    dataIndex: 'detail',
                    render: (detail, record, index) => (
                        <Input
                            value={detail}
                            placeholder="Name"
                            onChange={(e) => handleFieldChange(e.target.value, 'detail', index)}
                        />
                    ),
                },
                // {
                // 	title: 'Description',
                // 	dataIndex: 'description',
                // 	width: 500,
                // 	render: (description, record, index) => (
                // 		<Input

                // 			value={description}
                // 			placeholder="Description"
                // 			onChange={(e) => handleFieldChange(e.target.value, 'description', index)}
                // 		/>
                // 	),
                // },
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
                    title: 'Image',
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




function Variant2({ variantDetails: data, parentKay, handleChange }) {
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
        handleChange([...data, { name: '', logo: "", description:"" }], parentKay);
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
                    title: 'Name',
                    dataIndex: 'name',
                    render: (name, record, index) => (
                        <Input
                            value={name}
                            placeholder="Name"
                            onChange={(e) => handleFieldChange(e.target.value, 'name', index)}
                        />
                    ),
                },
                {
                    title: 'Description',
                    dataIndex: 'description',
                    width: 500,
                    render: (description, record, index) => (
                        <Input

                            value={description}
                            placeholder="Description"
                            onChange={(e) => handleFieldChange(e.target.value, 'description', index)}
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
                    title: 'Logo',
                    dataIndex: 'logo',
                    render: (logo, record, index) => (
                        // <Input
                        // 	value={image}
                        // 	placeholder="Image URL"
                        // 	onChange={(e) => handleFieldChange(v?.[0] , 'image', index)}
                        // />
                        <UploadImage
                            // value={data.featureImage ? [data.featureImage] : []}
                            value={logo ? [logo] : []}
                            onChange={(v) => handleFieldChange(v?.[0], 'logo', index)}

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
        handleChange([...data, { name: '', count: "", }], parentKay);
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
                    title: 'Name',
                    dataIndex: 'name',
                    render: (name, record, index) => (
                        <Input
                            value={name}
                            placeholder="Name"
                            onChange={(e) => handleFieldChange(e.target.value, 'name', index)}
                        />
                    ),
                },
                // {
                //     title: 'Description',
                //     dataIndex: 'description',
                //     width: 500,
                //     render: (description, record, index) => (
                //         <Input

                //             value={description}
                //             placeholder="Description"
                //             onChange={(e) => handleFieldChange(e.target.value, 'description', index)}
                //         />
                //     ),
                // },
                {
                    title: 'Count',
                    dataIndex: 'count',
                    render: (count, record, index) => (
                        <Input

                            value={count}
                            placeholder="Designation"
                            onChange={(e) => handleFieldChange(e.target.value, 'count', index)}
                        />
                    ),
                },
                // {
                //     title: 'Logo',
                //     dataIndex: 'logo',
                //     render: (logo, record, index) => (
                //         // <Input
                //         // 	value={image}
                //         // 	placeholder="Image URL"
                //         // 	onChange={(e) => handleFieldChange(v?.[0] , 'image', index)}
                //         // />
                //         <UploadImage
                //             // value={data.featureImage ? [data.featureImage] : []}
                //             value={logo ? [logo] : []}
                //             onChange={(v) => handleFieldChange(v?.[0], 'logo', index)}

                //             listType="picture-card"
                //         />
                //     ),
                // },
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

// function Variant2({ variantDetails: data, parentKay, handleChange }) {
//   const handleFieldChange = (value, fieldName, index) => {
//     const newData = data.map((item, i) => {
//       if (i === index) {
//         return { ...item, [fieldName]: value };
//       }
//       return item;
//     });
//     handleChange(newData, parentKay);
//   };
//   const handleAddRow = () => {
//     handleChange(
//       [...data, { name: "", designation: "", image: "" }],
//       parentKay
//     );
//   };
//   const handleRemoveRow = (index) => {
//     handleChange(
//       data.filter((_, idx) => idx !== index),
//       parentKay
//     );
//   };
//   return (
//     <Table
//       bordered
//       size="small"
//       showHeader
//       footer={null}
//       tableLayout={undefined}
//       pagination={{ position: ["none"] }}
//       columns={[
//         {
//           title: "Image",
//           dataIndex: "image",
//           render: (image, record, index) => (
//             <UploadImage
//               value={image ? [image] : []}
//               onChange={(v) => handleFieldChange(v?.[0], "image", index)}
//               listType="picture-card"
//             />
//           ),
//         },
//         {
//           title: "Team Name",
//           dataIndex: "name",
//           render: (name, record, index) => (
//             <Input
//               placeholder="name"
//               value={name}
//               onChange={(e) => {
//                 handleFieldChange(e.target.value, "name", index);
//               }}
//             />
//           ),
//         },
//         {
//           title: "Team Designation",
//           dataIndex: "designation",
//           render: (designation, record, index) => (
//             <Input
//               placeholder="designation"
//               value={designation}
//               onChange={(e) => {
//                 handleFieldChange(e.target.value, "designation", index);
//               }}
//             />
//           ),
//         },
//         // <UploadImage
//         //     value={image ? [image] : []}
//         //     onChange={(v) => handleFieldChange(v?.[0], "image", index)}
//         //     listType="picture-card"
//         // />
//         {
//           width: 100,
//           render: (_, __, i) => (
//             <>
//               {i + 1 === data?.length ? (
//                 <Button
//                   icon={<PlusOutlined />}
//                   shape="circle"
//                   type="dashed"
//                   onClick={handleAddRow}
//                 />
//               ) : null}
//               {i + 1 === data?.length && i !== 0 ? (
//                 <Button
//                   icon={<CloseOutlined />}
//                   shape="circle"
//                   type="dashed"
//                   className="mx-2"
//                   danger
//                   onClick={() => handleRemoveRow(i)}
//                 />
//               ) : null}
//             </>
//           ),
//         },
//       ]}
//       dataSource={data}
//     />
//   );
// }
