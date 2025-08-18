/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Modal, Spin, Card, Space, message, Input, Select, Image, Popconfirm, Avatar } from "antd";
import { CloseOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined, DeleteOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef, } from "react";
import UploadImage from "../../utils/UploadImage";
import serviceAuthor from "../../services/developer";
import serviceProject from "../../services/project";
import serviceTestimonial from "../../services/testimonials";
import Pagination from "../components/Pagination";
import util from "../../utils/util";
import { useNavigate } from "react-router-dom";

export default function Developer({ stateId, teamId, testimonialId, propertyId }) {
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
  const [test, setTest] = useState([]);
  const [property, setProperty] = useState([]);
  const [qData, setQData] = useState({ page: 1, limit: 20, stateId, teamId, testimonialId, propertyId });
  const navigate = useNavigate();
  const addNewModalRef = useRef();
  const columns = [
    {
      title: "Feature Image",
      dataIndex: "featureImage",
      render: (v, row) => <Avatar src={v} />,
      // width: 150,
    },
    {
      title: "Heading",
      dataIndex: "heading",
      // width: 300,
    },
    {
      title: "Description",
      dataIndex: "description",
      // render: (v, row) => <Avatar src={v} />,
      // width: 150,
    },
    {
      title: "Experience",
      dataIndex: "experience",
      // render: (v, row) => <Avatar src={v} />,
      // width: 150,
    },
    {
      title: "Project",
      dataIndex: "project",
      // width: 300,
    },
    {
      title: "No. of City",
      dataIndex: "city",
      // render: (v, row) => <Avatar src={v} />,
      // width: 150,
    },

    // {
    //   title: "Testimonial Heading",
    //   dataIndex: "testHeading",
    //   // width: 300,
    // },
    // {
    //   title: "Testimonial Description",
    //   dataIndex: "testDescription",
    //   // render: (v, row) => <Avatar src={v} />,
    //   // width: 150,
    // },
    // // {
    // //   title: "Award Detail",
    // //   dataIndex: "awardDetail",
    // //   // width: 300,
    // // },
    // {
    //   title: "Champion Heading",
    //   dataIndex: "chamHeading",
    //   // width: 300,
    // },
    // {
    //   title: "Champion Paragraph",
    //   dataIndex: "chamDescription",
    //   // render: (v, row) => <Avatar src={v} />,
    //   // width: 150,
    // },
    // {
    //   title: "Champion Detail",
    //   dataIndex: "chamDetail",
    //   // width: 300,
    // },

    {
      title: "Action",
      dataIndex: "_id",
      width: 80,
      hidden:
        !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
      render: (v, row) => {
        return (
          <>
            {ar.deleteAccess ? (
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
      serviceAuthor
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
    serviceAuthor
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
    title: () => (
      <Search
        {...{ addNewModalRef, selected, deleteData, qData, setQData, list, ar }}
      />
    ),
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
    // if (ar.viewAccess) {
    //   serviceTeam
    //     .list({ isAll: 1, _id: teamId })
    //     .then((res) => {
    //       setState(res.data);
    //     })
    //     .catch((err) => {
    //       message.error("Team Data Not Loaded");
    //     });
    // }
    if (ar.viewAccess) {
      serviceTestimonial
        .list({ isAll: 1, _id: testimonialId })
        .then((res) => {
          setTest(res.data);
        })
        .catch((err) => {
          message.error("Testimonial Data Not Loaded");
        });
    }
    if (ar.viewAccess) {
      serviceProject
        .list({ isAll: 1, _id: propertyId })
        .then((res) => {
          setProperty(res.data);
        })
        .catch((err) => {
          message.error("Property Data Not Loaded");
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
              List of Developer
            </Space>
          </>
        }
        extra={
          <>
            <Row justify="end" gutter={12}>
              <Col>
                {selected.length && ar.deleteAccess ? (
                  <Popconfirm
                    title="Are you sure to delete these selected  Data?"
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
                {ar.addAccess ? (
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
        <AddForm ref={addNewModalRef} {...{ list, state, ar, test, property }} />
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
  const { list, ar, stateId, state, test, property } = props;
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
    serviceAuthor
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
        title={(!data?._id ? "Add" : "Edit") + " Developer"}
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
        width={1000}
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
                <Form.Item label="Heading" required>
                  <Input
                    placeholder="Heading"
                    value={data.heading}
                    onChange={(e) => {
                      handleChange({ heading: e.target.value });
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
              <Col span={8}>
                <Form.Item label="Year of Experience" required>
                  <Input
                    placeholder="10"
                    value={data.experience}
                    onChange={(e) => {
                      handleChange({ experience: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="No. of Project" required>
                  <Input
                    placeholder="50"
                    value={data.project}
                    onChange={(e) => {
                      handleChange({ project: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="No. of Cities" required>
                  <Input
                    placeholder="60"
                    value={data.city}
                    onChange={(e) => {
                      handleChange({ city: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="Similar Property Heading" required>
                  <Input
                    placeholder="Our Landmark Projects"
                    value={data.propertyHeading}
                    onChange={(e) => {
                      handleChange({ propertyHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="Similar Property Sub-Heading" required>
                  <Input
                    placeholder="Our Landmark Projects Description"
                    value={data.propertySubHeading}
                    onChange={(e) => {
                      handleChange({ propertySubHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="Select Property" required>
                  <Select
                    placeholder="Select Your Property"
                    mode="multiple"
                    value={data.propertyId}
                    onChange={(v) => {
                      handleChange({ propertyId: v });
                    }}
                    options={property.map((v) => ({
                      value: v._id,
                      label: v.title,
                    }))}
                  ></Select>
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Heading Detail 1" required>
                  <Input.TextArea rows={4}
                    placeholder="Detail"
                    value={data.description}
                    onChange={(e) => {
                      handleChange({ description: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
             
              <Col span={12}>
                <Form.Item label="Feature Image" required>
                  <UploadImage
                    value={data.featureImage ? [data.featureImage] : []}
                    onChange={(v) => {
                      setData({ ...data, featureImage: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>
              {/* <Form.Item label="Points For 1" required>
                  <Input
                    placeholder="List of Points"
                    value={data.points}
                    onChange={(e) => {
                      handleChange({ points: e.target.value });
                    }}
                  />
                </Form.Item> */}
              {/* <Col span={12}>
                <Form.Item label="Points For 1">
                  <Col span={24}>
                    <Variant
                      variantDetails={data?.points}
                      parentKay="points"
                      handleChange={(newData) =>
                        handleChange({ ...data, points: newData })
                      }
                    />
                  </Col>
                </Form.Item>
              </Col> */}
              <Col span={12}>
                <Form.Item label="Image" required>
                  <UploadImage
                    value={data.image ? [data.image] : []}
                    onChange={(v) => {
                      setData({ ...data, image: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>
              {/* <Col span={12}>
                <Form.Item label="Testimonial Heading" required>
                  <Input
                    placeholder="Testimonial Heading"
                    value={data.testHeading}
                    onChange={(e) => {
                      handleChange({ testHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Testimonial Description" required>
                  <Input
                    placeholder="Testimonial Description"
                    value={data.testDescription}
                    onChange={(e) => {
                      handleChange({ testDescription: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Select Your Testimonial" required>
                  <Select
                    placeholder="Select the Testimonial"
                    value={data.testimonialId}
                    mode="multiple"
                    onChange={(v) => {
                      handleChange({ testimonialId: v });
                    }}
                    options={test.map((v) => ({
                      value: v._id,
                      label: v.name,
                    }))}
                  ></Select>
                </Form.Item>
              </Col> */}
            </Row>
          </Form>
        </Spin>
      </Modal>
    </>
  );
});

function Variant({ variantDetails: data, parentKay, handleChange }) {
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
    handleChange([...data, { bulletPoints: "" }], parentKay);
  };
  const handleRemoveRow = (index) => {
    handleChange(
      data.filter((_, idx) => idx !== index),
      parentKay
    );
  };
  return (
    <Table
      bordered
      size="small"
      showHeader
      footer={null}
      tableLayout={undefined}
      pagination={{ position: ["none"] }}
      columns={[
        // {
        //     title: "Month",
        //     dataIndex: "description",
        //     render: (description, record, index) => (
        //         <DatePicker onChange={(e) =>
        //             handleFieldChange(new Date(e), "description", index)
        //         } picker="month" value={description && dayjs(choosedYear + '-' + moment(description).format(`MM`))} style={{
        //             width: "100%"
        //         }} />
        //     )
        // },
        {
          title: "Bullet Points",
          dataIndex: "bulletPoints",
          render: (bulletPoints, record, index) => (
            <Input
              placeholder="List of Points"
              value={bulletPoints}
              onChange={(e) => {
                handleFieldChange(e.target.value, "bulletPoints", index);
              }}
            />
          ),
        },
        // <UploadImage
        //     value={image ? [image] : []}
        //     onChange={(v) => handleFieldChange(v?.[0], "image", index)}
        //     listType="picture-card"
        // />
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

function Variant1({ variantDetails: data, parentKay, handleChange }) {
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
    handleChange([...data, { detail: "", image: "" }], parentKay);
  };
  const handleRemoveRow = (index) => {
    handleChange(
      data.filter((_, idx) => idx !== index),
      parentKay
    );
  };
  return (
    <Table
      bordered
      size="small"
      showHeader
      footer={null}
      tableLayout={undefined}
      pagination={{ position: ["none"] }}
      columns={[
        {
          title: "Image",
          dataIndex: "image",
          render: (image, record, index) => (
            <UploadImage
              value={image ? [image] : []}
              onChange={(v) => handleFieldChange(v?.[0], "image", index)}
              listType="picture-card"
            />
          ),
        },
        {
          title: "Image Detail",
          dataIndex: "detail",
          render: (detail, record, index) => (
            <Input
              placeholder="Detail"
              value={detail}
              onChange={(e) => {
                handleFieldChange(e.target.value, "detail", index);
              }}
            />
          ),
        },
        // <UploadImage
        //     value={image ? [image] : []}
        //     onChange={(v) => handleFieldChange(v?.[0], "image", index)}
        //     listType="picture-card"
        // />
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
    handleChange(
      [...data, { name: "", designation: "", image: "" }],
      parentKay
    );
  };
  const handleRemoveRow = (index) => {
    handleChange(
      data.filter((_, idx) => idx !== index),
      parentKay
    );
  };
  return (
    <Table
      bordered
      size="small"
      showHeader
      footer={null}
      tableLayout={undefined}
      pagination={{ position: ["none"] }}
      columns={[
        {
          title: "Image",
          dataIndex: "image",
          render: (image, record, index) => (
            <UploadImage
              value={image ? [image] : []}
              onChange={(v) => handleFieldChange(v?.[0], "image", index)}
              listType="picture-card"
            />
          ),
        },
        {
          title: "Team Name",
          dataIndex: "name",
          render: (name, record, index) => (
            <Input
              placeholder="name"
              value={name}
              onChange={(e) => {
                handleFieldChange(e.target.value, "name", index);
              }}
            />
          ),
        },
        {
          title: "Team Designation",
          dataIndex: "designation",
          render: (designation, record, index) => (
            <Input
              placeholder="designation"
              value={designation}
              onChange={(e) => {
                handleFieldChange(e.target.value, "designation", index);
              }}
            />
          ),
        },
        // <UploadImage
        //     value={image ? [image] : []}
        //     onChange={(v) => handleFieldChange(v?.[0], "image", index)}
        //     listType="picture-card"
        // />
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
