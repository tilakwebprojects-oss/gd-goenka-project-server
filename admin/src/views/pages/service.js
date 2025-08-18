/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Popconfirm, Modal, Spin, Card, Space, message, Input, Select, Image, DatePicker, Divider, Tag, Typography } from "antd";
import { DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined, CloseOutlined, UploadOutlined, } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import TinyMce from "../../utils/TinyMce"
import dayjs from 'dayjs';
import service from "../../services/services";
import servicePrograms from "../../services/program";

// import serviceAuthor from "../../../services/author";
// import Pagination from "../../components/Pagination";
import Pagination from "../components/Pagination"
import util from "../../utils/util";
import { useNavigate } from "react-router-dom";
import UploadImage from "../../utils/UploadImage";
import moment from "moment";

export default function Services({ authorId }) {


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
    const [qData, setQData] = useState({ page: 1, limit: 20, authorId });
    const [programs, setPrograms] = useState([]);

    const navigate = useNavigate();
    const addNewModalRef = useRef();
    const columns = [
        // {
        // 	title: "Feature Image",
        // 	dataIndex: "featureImage",
        // 	render: (v) => <Image src={v} />,
        // },
        {
            title: "Title",
            dataIndex: "title",
            // width: 300,
            // render: (v) => <div>Check</div>
        },
        {
            title: "Index",
            dataIndex: "index",
            // width: 300,
            // render: (v) => <div>Check</div>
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
                                    disabled={row?._id === "66fa693198ff865c366fc56f"}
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

        servicePrograms
            .list({ isAll: 1, })
            .then((res) => {
                setPrograms(res.data);
            })
            .catch((err) => {
                message.error("Author data not Loaded");
            });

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
                            List of Services
                        </Space>
                    </>
                }
                extra={
                    <>
                        <Row justify="end" gutter={12}>
                            <Col>
                                {selected.length && ar.deleteAccess ? (
                                    <Popconfirm
                                        title="Are you sure to delete these selected services?"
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

                                <Button
                                    type="primary"
                                    icon={<PlusOutlined />}
                                    onClick={() => {
                                        addNewModalRef.current.openForm();
                                    }}
                                >
                                    Add New
                                </Button>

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
                <AddForm ref={addNewModalRef} {...{ list, state, ar, programs }} />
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
    const { list, ar, authorId, state, programs } = props;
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
        handleChange({ slug: util.removeSpecialChars(data.title || "") });
    }, [data.title]);

    return (
        <>
            <Modal
                title={(!data._id ? "Add" : "Edit") + " Services"}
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
                width={1200}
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
                            <Col span={24}>
                                <Row gutter={[12, 0]}>
                                    <Col span={12}>
                                        <Form.Item label="Title" required >
                                            <Input
                                                placeholder="Title"
                                                value={data.title}
                                                onChange={(e) => {
                                                    handleChange({ title: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') });
                                                }}
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col span={12}>
                                        <Form.Item label="Slug" required>
                                            <Input
                                                placeholder="Slug"
                                                value={data.slug}
                                                onChange={(e) => {
                                                    handleChange({ slug: e.target.value });
                                                }}
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col span={12}>
                                        <Form.Item label="Thumbnail Image" >
                                            <UploadImage
                                                value={data.thumbnailImgUrl ? [data.thumbnailImgUrl] : []}
                                                onChange={(v) => {
                                                    setData({ ...data, thumbnailImgUrl: v?.[0] });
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
                                    <Col span={12}>
                                        <Form.Item label="Index" required>
                                            <Input
                                                type="number"
                                                min={0}
                                                placeholder="Index"
                                                value={data.index}
                                                onChange={(e) => {
                                                    handleChange({ index: e.target.value });
                                                }}
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col span={24}>
                                        <Form.Item label="Select Programs" required>
                                            <Select
                                                placeholder="Select Programs"
                                                mode="multiple"
                                                showSearch
                                                value={data.relatedProgramsId}
                                                onChange={(v) => {
                                                    handleChange({ relatedProgramsId: v });
                                                }}
                                                filterOption={(input, option) =>
                                                    option.label.toLowerCase().includes(input.toLowerCase())
                                                }
                                                options={programs.map((v) => ({
                                                    value: v._id,
                                                    label: v.title,
                                                }))}
                                            ></Select>
                                        </Form.Item>
                                    </Col>

                                    <Col span={24}>
                                        <Form.Item label="Description" >
                                            <TinyMce value={data.description} onChange={(v) => { data.description = v }} />
                                        </Form.Item>
                                    </Col>


                                </Row>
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
        handleChange([...data, { name: '', }], parentKay);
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
                // {
                // 	title: 'Image',
                // 	dataIndex: 'image',
                // 	render: (image, record, index) => (
                // 		// <Input
                // 		// 	value={image}
                // 		// 	placeholder="Image URL"
                // 		// 	onChange={(e) => handleFieldChange(v?.[0] , 'image', index)}
                // 		// />
                // 		<UploadImage
                // 			// value={data.featureImage ? [data.featureImage] : []}
                // 			value={image ? [image] : []}
                // 			onChange={(v) => handleFieldChange(v?.[0], 'image', index)}

                // 			listType="picture-card"
                // 		/>
                // 	),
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
        handleChange([...data, { name: '', description: "" }], parentKay);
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
                    width: 400,
                    render: (description, record, index) => (
                        <TinyMce height={200} value={description} onChange={(e) => handleFieldChange(e, 'description', index)} />

                        // <Input

                        // 	value={description}
                        // 	placeholder="Description"
                        // 	onChange={(e) => handleFieldChange(e.target.value, 'description', index)}
                        // />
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
                // {
                // 	title: 'Image',
                // 	dataIndex: 'image',
                // 	render: (image, record, index) => (
                // 		// <Input
                // 		// 	value={image}
                // 		// 	placeholder="Image URL"
                // 		// 	onChange={(e) => handleFieldChange(v?.[0] , 'image', index)}
                // 		// />
                // 		<UploadImage
                // 			// value={data.featureImage ? [data.featureImage] : []}
                // 			value={image ? [image] : []}
                // 			onChange={(v) => handleFieldChange(v?.[0], 'image', index)}

                // 			listType="picture-card"
                // 		/>
                // 	),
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
        handleChange([...data, { title: '', file: "" }], parentKay);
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
                    title: 'Upload Brochure',
                    dataIndex: 'file',
                    render: (file, record, index) => (
                        // <Input
                        // 	value={image}
                        // 	placeholder="Image URL"
                        // 	onChange={(e) => handleFieldChange(v?.[0] , 'image', index)}
                        // />
                        <UploadImage
                            // value={data.featureImage ? [data.featureImage] : []}
                            value={file ? [file] : []}
                            onChange={(v) => handleFieldChange(v?.[0], 'file', index)}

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
