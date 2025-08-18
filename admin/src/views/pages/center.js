
/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Modal, Spin, Card, Space, message, Input, Select, Image, Popconfirm, Divider, Typography, } from "antd";
import { CloseOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined, DeleteOutlined, CopyOutlined, } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef, } from "react";
import UploadImage from "../../utils/UploadImage";
import serviceState from "../../services/state";
import serviceCity from "../../services/city";

import serviceCourse from "../../services/course";
import serviceTestimonial from "../../services/testimonials";
import serviceServices from "../../services/state";
import serviceBlogs from "../../services/blog";
import serviceCenter from "../../services/center";
import Pagination from "../components/Pagination";
import util from "../../utils/util";
import { useNavigate } from "react-router-dom";
import TinyMce from "../../utils/TinyMce"




export default function Center({ teamId, testimonialId, projectId }) {
  const [ar, setAr] = useState({
    viewAccess: util.checkRightAccess("super-admin-access-list"),
    addAccess: util.checkRightAccess("super-admin-access-add"),
    editAccess: util.checkRightAccess("super-admin-access-edit"),
    deleteAccess: util.checkRightAccess("super-admin-access-delete"),
  });

  const [data, setData] = useState([]);
  const [courseData, setCourseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);


  const [blog, setBlog] = useState([])
  const [industry, setIndustry] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const [qData, setQData] = useState({ page: 1, limit: 20, teamId, testimonialId, projectId });
  const navigate = useNavigate();
  const addNewModalRef = useRef();
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      // render: (v, row) => <duv>Check</duv>,
      // width: 150,
    },
    {
      title: "Image",
      dataIndex: "thumnailImage",
      render: (v, row) => <Image src={v} width={60} height={60}></Image>,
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
            <Button
              type="primary"
              size="small"
              icon={<CopyOutlined />} // Duplicate button
              onClick={() => duplicateRow(row)}
            />
          </>
        );
      },
    },
  ].filter((item) => !item.hidden);

  function list() {
    if (ar.viewAccess) {
      setLoading(true);
      serviceCenter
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


  const duplicateRow = async (row) => {
    try {
      setLoading(true);
      const { _id, ...rowData } = row; // Remove old _id before sending
      serviceCenter
        .save(rowData)
        .then((res) => {
          message.success(res.message);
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
          setLoading(false);
        });

    } catch (error) {
      console.error("Error duplicating row:", error);
    }
  };
  const deleteData = (id) => {
    serviceCenter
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
    serviceCourse.list({ isAll: 1 }).then((res) => {
      setCourseData(res?.data)
    }).catch((err) => {
      console.log(err);
    })
  }, [])

  useEffect(() => {
    list();

  }, [qData.page, qData.limit]);

  console.log(courseData, "llo");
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
              Centers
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
        <AddForm ref={addNewModalRef} {...{ list, ar, blog, testimonials, industry, courseData }} />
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
  const { list, ar, blog, testimonials, industry, courseData } = props;
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [ajxRequesting, setAjxRequesting] = useState(false);
  const [state, setState] = useState([]);
  const [stateId, setStateId] = useState(null);

  const [city, setCity] = useState([]);

  const handleChange = (value) => {
    if (ar.addAccess || ar.editAccess) {
      setData({ ...data, ...value });
    }
  };

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setData(dt ? { ...dt } : { stateId });
      setStateId(dt ? dt?.stateId : null)
    },
  }));

  const save = () => {
    setAjxRequesting(true);
    serviceCenter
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
  useEffect(() => {
    serviceState
      .list({ isAll: 1, })
      .then((res) => {
        setState(res.data);
      })
      .catch((err) => {
        message.error(" Data Not Loaded");
      });

  }, [open])

  useEffect(() => {
    if (stateId) {
      serviceCity
        .list({ isAll: 1, stateId: stateId })
        .then((res) => {
          setCity(res.data);
        })
        .catch((err) => {
          message.error(" Data Not Loaded");
        });
    }
  }, [stateId, open])

  useEffect(() => {
    if (!data._id) {
      handleChange({ slug: util.removeSpecialChars(data.name || "") });
    }
  }, [data.name]);
  return (
    <>
      <Modal
        title={(!data?._id ? "Add" : "Edit") + " center"}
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
              setStateId(null)
              setCity([])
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
              <Typography.Title level={5} >Section 1</Typography.Title>
              <Divider style={{ margin: "5px 0px" }} />
              <Col span={24}>
                <Form.Item label="Upload banners" >
                  <UploadImage

                    value={data.banner ? [...data.banner] : []}
                    onChange={(v) => {
                      setData({ ...data, banner: v });
                    }}
                    listType="picture-card"
                    count={10}
                  />
                </Form.Item>
              </Col>
              <Divider style={{ margin: "10px 0px" }} />
              <Typography.Title level={5} >Section 2</Typography.Title>
              <Divider style={{ margin: "5px 0px" }} />
              <Col span={3}>
                <Form.Item label="Select State" required>
                  <Select
                    placeholder="Select State"
                    // mode="multiple"
                    value={data.stateId}
                    onChange={(v) => {
                      handleChange({ stateId: v });
                      setStateId(v)
                    }}
                    options={state.map((v) => ({
                      value: v._id,
                      label: v.name,
                    }))}
                  ></Select>
                </Form.Item>
              </Col>

              <Col span={3}>
                <Form.Item label="Select City" required>
                  <Select

                    placeholder="Select City"
                    // mode="multiple"
                    value={data.cityId}
                    onChange={(v) => {
                      handleChange({ cityId: v });

                    }}
                    options={city.map((v) => ({
                      value: v._id,
                      label: v.name,
                    }))}
                  ></Select>
                </Form.Item>
              </Col>
              <Col span={3}>
                <Form.Item label="Select Now Open" >
                  <Select

                    placeholder="Select now open"
                    // mode="multiple"
                    value={data.nowOpen}
                    onChange={(v) => {
                      handleChange({ nowOpen: v });

                    }}
                    options={[
											{
												value: true,
												label: "Yes",
											},
											{
												value: false,
												label: "No",
											},
										]}
                  ></Select>
                </Form.Item>
              </Col>
              <Col span={3}>
                <Form.Item label="Select Opening shortly" >
                  <Select

                    placeholder="Select Opening shortly"
                    // mode="multiple"
                    value={data.openShortly}
                    onChange={(v) => {
                      handleChange({ openShortly: v });

                    }}
                    options={[
											{
												value: true,
												label: "Yes",
											},
											{
												value: false,
												label: "No",
											},
										]}
                  ></Select>
                </Form.Item>
              </Col>
              <Col span={3}>
                <Form.Item label="Select Coming Soon" >
                  <Select

                    placeholder="Select Coming Soon"
                    // mode="multiple"
                    value={data.comingSoon}
                    onChange={(v) => {
                      handleChange({ comingSoon: v });

                    }}
                    options={[
											{
												value: true,
												label: "Yes",
											},
											{
												value: false,
												label: "No",
											},
										]}
                  ></Select>
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="Center Name" required>
                  <Input
                    placeholder="center name "
                    value={data.name}
                    onChange={(e) => {
                      handleChange({ name: e.target.value });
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
                                        handleChange({ slug: util.removeSpecialChars(e.target.value) });
                                      }}
                                    />
                                  </Form.Item>
                                </Col>
              {/* <Col span={12}>
                <Form.Item label=" Detail " required>
                  <Input.TextArea
                    placeholder="Detail"
                    value={data.description}
                    onChange={(e) => {
                      handleChange({ description: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col> */}

              <Col span={24}>
                <Form.Item label="ThumnailImage" required>
                  <UploadImage

                    value={data.thumnailImage ? [data.thumnailImage] : []}
                    onChange={(v) => {
                      setData({ ...data, thumnailImage: v?.[0] });
                    }}
                    listType="picture"

                  />
                </Form.Item>
              </Col>





              <Typography.Title level={5} >Section 4</Typography.Title>
              <Divider style={{ margin: "5px 0px" }} />
              <Col span={12}>

                <Form.Item label="Address " required>
                  <Input
                    placeholder="About us Detail"
                    value={data.address}
                    onChange={(e) => {
                      handleChange({ address: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>

                <Form.Item label="About  " >
                  <Input.TextArea
                    placeholder="About "
                    value={data.aboutDescription}
                    onChange={(e) => {
                      handleChange({ aboutDescription: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>



              <Col span={12}>
                <Form.Item label="Enter embed google map link (take from google)" required>
                  <Input
                    placeholder="Location"
                    value={data.location}
                    onChange={(e) => {
                      handleChange({ location: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item label="Description" required>
                  <TinyMce value={data.description} onChange={(v) => { data.description = v }} />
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
    handleChange([...data, { name: '', video: "", designation: "", }], parentKay);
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
          title: 'Designation',
          dataIndex: 'designation',
          render: (designation, record, index) => (
            <Input

              value={designation}
              placeholder="Designation"
              onChange={(e) => handleFieldChange(e.target.value, 'designation', index)}
            />
          ),
        },
        {
          title: ' Upload Video',
          dataIndex: 'video',
          render: (video, record, index) => (
            // <Input
            // 	value={image}
            // 	placeholder="Image URL"
            // 	onChange={(e) => handleFieldChange(v?.[0] , 'image', index)}
            // />
            <UploadImage
              // value={data.featureImage ? [data.featureImage] : []}
              value={video ? [video] : []}
              onChange={(v) => handleFieldChange(v?.[0], 'video', index)}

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
    handleChange([...data, { name: '', image: "", description: "", designation: "", rating: "" }], parentKay);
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
            <Input.TextArea

              value={description}
              placeholder="Description"
              onChange={(e) => handleFieldChange(e.target.value, 'description', index)}
            />
          ),
        },
        {
          title: 'Designation',
          dataIndex: 'designation',
          render: (designation, record, index) => (
            <Input

              value={designation}
              placeholder="Designation"
              onChange={(e) => handleFieldChange(e.target.value, 'designation', index)}
            />
          ),
        },
        {
          title: 'Rating',
          dataIndex: 'rating',
          render: (rating, record, index) => (
            <Input

              value={rating}
              placeholder="rating"
              onChange={(e) => handleFieldChange(util.handleFloat(e.target.value, 5), 'rating', index)}
            />
          ),
        },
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
    handleChange([...data, { title: '', icon: "", }], parentKay);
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
              placeholder="Name"
              onChange={(e) => handleFieldChange(e.target.value, 'title', index)}
            />
          ),
        },



        {
          title: 'Icon',
          dataIndex: 'icon',
          render: (icon, record, index) => (
            <UploadImage
              value={icon ? [icon] : []}
              onChange={(v) => handleFieldChange(v?.[0], 'icon', index)}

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



function Variant4({ variantDetails: data, parentKay, handleChange, courseData }) {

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
    handleChange([...data, { title: '', courses: [], }], parentKay);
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
          width: 400,
          render: (title, record, index) => (
            <Input
              value={title}
              placeholder="Name"
              onChange={(e) => handleFieldChange(e.target.value, 'title', index)}
            />
          ),
        },



        {
          title: ' Select Courses',
          dataIndex: 'courses',
          render: (courses, record, index) => (
            <Select
              placeholder="Select Courses"
              mode="multiple" // Use single select if `icon` is not an array
              showSearch
              value={courses} // Bind to the current row's `icon` field
              onChange={(value) => handleFieldChange(value, 'courses', index)} // Update the `icon` field for the specific row
              options={courseData.map((v) => ({
                value: v._id,
                label: v.name,
              }))}
              filterOption={(input, option) =>
                option.label.toLowerCase().includes(input.toLowerCase())
              }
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