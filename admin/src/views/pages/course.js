/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Modal, Spin, Card, Space, message, Input, Select, Image, Popconfirm, Avatar, DatePicker } from "antd";
import { CloseOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined, DeleteOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef, } from "react";
import UploadImage from "../../utils/UploadImage";
import service from "../../services/course";
import serviceTeam from "../../services/team";
import Pagination from "../components/Pagination";
import util from "../../utils/util";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import dayjs from 'dayjs';
import TinyMce from "../../utils/TinyMce"
import serviceCategory from "../../services/course-category";




export default function Course({ stateId, teamId, testimonialId }) {
  const [ar, setAr] = useState({
    viewAccess: util.checkRightAccess("super-admin-access-list"),
    addAccess: util.checkRightAccess("super-admin-access-add"),
    editAccess: util.checkRightAccess("super-admin-access-edit"),
    deleteAccess: util.checkRightAccess("super-admin-access-delete"),
  });

  const [data, setData] = useState([]);
  const [course, setCourse] = useState([])
  const [catagory, setCategory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [state, setState] = useState([]);
  const [test, setTest] = useState([]);
  const [qData, setQData] = useState({ page: 1, limit: 20, stateId, teamId, testimonialId });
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
      title: "Name",
      dataIndex: "name",
      // width: 300,
    },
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
    title: () => (
      <Search
        {...{ addNewModalRef, selected, deleteData, qData, setQData, list, ar, catagory }}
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


    service
      .list({ isAll: 1, })
      .then((res) => {
        setCourse(res.data);
      })
      .catch((err) => {
        message.error(" Data Not Loaded");
      });

    serviceCategory
      .list({ isAll: 1, })
      .then((res) => {
        setCategory(res.data);
      })
      .catch((err) => {
        message.error(" Data Not Loaded");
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
              Courses
            </Space>
          </>
        }
        extra={
          <>
            <Row justify="end" gutter={12}>
              <Col>
                {selected.length && ar.deleteAccess ? (
                  <Popconfirm
                    title="Are you sure to delete these selected Data?"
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
        <AddForm ref={addNewModalRef} {...{ list, state, ar, test, course, catagory }} />
      </Card>
    </>
  );
}

function Search({ qData, setQData, list, catagory }) {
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
        <Col span={6}>
          <Select
            placeholder="Select Course Category"
            value={qData.categoryIds}
            onChange={(value) => setQData({ ...qData, categoryIds: value })}
            allowClear
            style={{ width: "100%" }}
          >
            {catagory?.map((category) => (
              <Select.Option key={category._id} value={category._id}>
                {category.title}
              </Select.Option>
            ))}
          </Select>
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
  const { list, ar, stateId, state, test, course, catagory } = props;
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
    service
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
        title={(!data?._id ? "Add" : "Edit") + " Course"}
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
        width={1500}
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
                <Col span={12}>
                  <Form.Item label="Select Course Category" required>
                    <Select
                      placeholder="Select Course Category"
                      mode="multiple"
                      showSearch
                      value={data.categoryIds}
                      onChange={(v) => handleChange({ categoryIds: v })}
                      options={catagory.map((v) => ({
                        value: v._id,
                        label: v.title,
                      }))}
                      filterOption={(input, option) =>
                        option.label.toLowerCase().includes(input.toLowerCase())
                      }
                    />
                  </Form.Item>
                </Col>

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
                <Form.Item label="Name" required >
                  <Input
                    placeholder="Name"
                    value={data.name}
                    onChange={(e) => {
                      handleChange({ name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Heading" >
                  <Input
                    placeholder="Heading"
                    value={data.detailName}
                    onChange={(e) => {
                      handleChange({ detailName: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="Sub Heading" >
                  <Input
                    placeholder="Sub Heading"
                    value={data.subHeading}
                    onChange={(e) => {
                      handleChange({ subHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>


              <Col span={12}>
                <Form.Item label="Thumnail Image" >
                  <UploadImage
                    value={data.thumnailImage ? [data.thumnailImage] : []}
                    onChange={(v) => {
                      setData({ ...data, thumnailImage: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>

              <Col span={4}>
                <Form.Item label="Course Duration" >
                  <Input
                    placeholder="Course Duration"
                    value={data.courseDuration}
                    onChange={(e) => {
                      handleChange({ courseDuration: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>

              <Col span={4}>
                <Form.Item label="Course Eligibility" >
                  <Input
                    placeholder="Course Eligibility"
                    value={data.courseEligibility}
                    onChange={(e) => {
                      handleChange({ courseEligibility: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>

              <Col span={4}>
                <Form.Item label="rating" >
                  <Input
                    placeholder="3.4"
                    value={data.rating}
                    onChange={(e) => {
                      handleChange({ rating: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={4}>
                <Form.Item label="Academics Logo" >
                  <UploadImage
                    value={data.academicsLogo ? [data.academicsLogo] : []}
                    onChange={(v) => {
                      setData({ ...data, academicsLogo: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>


              <Col span={4}>
                <Form.Item label="Academics Logo Two" >
                  <UploadImage
                    value={data.academicsLogoTwo ? [data.academicsLogoTwo] : []}
                    onChange={(v) => {
                      setData({ ...data, academicsLogoTwo: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>




              <Col span={24}>
                <Form.Item label="Course Cover Points">
                  {data?.courseCoverpoints?.length > 0 ? (
                    <Col span={24}>
                      <Variant variantDetails={data?.courseCoverpoints} parentKay="Course Cover Points" handleChange={(newData) => handleChange({ ...data, courseCoverpoints: newData })} />
                    </Col>
                  ) : (
                    <Col span={24}>
                      <Input placeholder="Course Cover points" onChange={(e) => handleChange({
                        ...data, courseCoverpoints: [{
                          point: e.target.value,
                        }]
                      })} />
                    </Col>
                  )}
                </Form.Item>
              </Col>


              <Col span={12}>
                <Form.Item label="Course  Image One" >
                  <UploadImage
                    value={data.courseImgOne ? [data.courseImgOne] : []}
                    onChange={(v) => {
                      setData({ ...data, courseImgOne: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="Course  Image Two" >
                  <UploadImage
                    value={data.courseImgTwo ? [data.courseImgTwo] : []}
                    onChange={(v) => {
                      setData({ ...data, courseImgTwo: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Scope Description" >
                  <Input.TextArea
                    placeholder="Scope Description"
                    value={data.scopesDescription}
                    onChange={(e) => {
                      handleChange({ scopesDescription: e.target.value });
                    }}
                  />  
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="video Id" >
                  <Input
                    placeholder="video Id"
                    value={data.videoId}
                    onChange={(e) => {
                      handleChange({ videoId: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Scopes Points">
                  {data?.scopesPoints?.length > 0 ? (
                    <Col span={24}>
                      <Variant1 variantDetails={data?.scopesPoints} parentKay="Scopes Points" handleChange={(newData) => handleChange({ ...data, scopesPoints: newData })} />
                    </Col>
                  ) : (
                    <Col span={24}>
                      <Input placeholder="Scopes Points" onChange={(e) => handleChange({
                        ...data, scopesPoints: [{
                          title: e.target.value,
                          description: '',
                        }]
                      })} />
                    </Col>
                  )}
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item label="Course Highlights">
                  {data?.coursehighlights?.length > 0 ? (
                    <Col span={24}>
                      <Variant2 variantDetails={data?.coursehighlights} parentKay="courseHighlight" handleChange={(newData) => handleChange({ ...data, coursehighlights: newData })} />
                    </Col>
                  ) : (
                    <Col span={24}>
                      <Input placeholder="courseHighlight" onChange={(e) => handleChange({
                        ...data, coursehighlights: [{
                          title: e.target.value,
                          description: '',
                        }]
                      })} />
                    </Col>
                  )}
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
    handleChange([...data, { point: '', }], parentKay);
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
          title: 'Point',
          dataIndex: 'point',
          render: (point, record, index) => (
            <Input
              value={point}
              placeholder="Point"
              onChange={(e) => handleFieldChange(e.target.value, 'point', index)}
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
        // {
        //   title: 'Count',
        //   dataIndex: 'count',
        //   render: (count, record, index) => (
        //     <Input

        //       value={count}
        //       placeholder="Designation"
        //       onChange={(e) => handleFieldChange(e.target.value, 'count', index)}
        //     />
        //   ),
        // },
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
function Variant1({ variantDetails: data, parentKay, handleChange }) {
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
    handleChange([...data, { title: '', description: '', }], parentKay);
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
          width: 200,
          render: (title, record, index) => (
            <Input
              value={title}
              placeholder="Title"
              onChange={(e) => handleFieldChange(e.target.value, 'title', index)}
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
        // {
        //   title: 'Count',
        //   dataIndex: 'count',
        //   render: (count, record, index) => (
        //     <Input

        //       value={count}
        //       placeholder="Designation"
        //       onChange={(e) => handleFieldChange(e.target.value, 'count', index)}
        //     />
        //   ),
        // },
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
    handleChange([...data, { title: '', description: '', }], parentKay);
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
          width: 200,
          render: (title, record, index) => (
            <Input
              value={title}
              placeholder="Title"
              onChange={(e) => handleFieldChange(e.target.value, 'title', index)}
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
        // {
        //   title: 'Count',
        //   dataIndex: 'count',
        //   render: (count, record, index) => (
        //     <Input

        //       value={count}
        //       placeholder="Designation"
        //       onChange={(e) => handleFieldChange(e.target.value, 'count', index)}
        //     />
        //   ),
        // },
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
