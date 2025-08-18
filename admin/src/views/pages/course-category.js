/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Modal, Spin, Card, Space, message, Input, Image, Select, Popconfirm, } from "antd";
import { CloseOutlined, DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import UploadImage from "../../utils/UploadImage";
import service from "../../services/course-category";
import serviceCourse from "../../services/course";
import Pagination from "../components/Pagination";
import util from "../../utils/util";
import { useNavigate } from "react-router-dom";

export default function CourseCategory({ stateId, ourMomentId }) {
  const [ar, setAr] = useState({
    viewAccess: util.checkRightAccess("super-admin-access-list"),
    addAccess: util.checkRightAccess("super-admin-access-add"),
    editAccess: util.checkRightAccess("super-admin-access-edit"),
    deleteAccess: util.checkRightAccess("super-admin-access-delete"),
  });

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [course, setCourse] = useState([]);
  const [qData, setQData] = useState({
    page: 1,
    limit: 20,
    stateId,
    ourMomentId,
  });
  const navigate = useNavigate();
  const addNewModalRef = useRef();
  const columns = [
    {
      title: "Course Category",
      dataIndex: "title",
      // render: (v, row) => <Avatar src={v} />,
      // width: 150,
    },

    {
      title: "Index",
      dataIndex: "index",
      // render: (v, row) => <Avatar src={v} />,
      // width: 150,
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
                title="Are you sure to delete "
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
    if (ar.viewAccess) {
      serviceCourse
        .list({ isAll: 1, })
        .then((res) => {
          setCourse(res.data);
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
              List of Course Category
            </Space>
          </>
        }
        extra={
          <>
            <Row justify="end" gutter={12}>
              <Col>
                {selected.length && ar.deleteAccess ? (
                  <Popconfirm
                    title="Are you sure to delete these selected Category?"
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
        <AddForm ref={addNewModalRef} {...{ list, course, ar }} />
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
            placeholder="Search by Title"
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
  const { list, ar, stateId, course, ourMomentId } = props;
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
      setData(dt ? { ...dt } : { ourMomentId });
    },
  }));

  const save = () => {
    setAjxRequesting(true);
    console.log(data);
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
        title={(!data?._id ? "Add" : "Edit") + " Course Category"}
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
              <Col span={24}>
                <Form.Item label="Course Category" required>
                  <Input
                    placeholder="Diploma Course"
                    value={data.title}
                    onChange={(e) => {
                      handleChange({ title: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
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
              <Col span={12}>
                <Form.Item label="Course Category Image" >
                  <UploadImage
                    value={data.categoryimage ? [data.categoryimage] : []}
                    onChange={(v) => {
                      setData({ ...data, categoryimage: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>

              <Col span={6}>
                <Form.Item label="Course Category Color" required>
                  <input
                    type="color"
                    value={data.color}
                    onChange={(e) => {
                      handleChange({ color: e.target.value });
                    }}
                    style={{ width: '100%', height: '40px', border: 'none', cursor: 'pointer' }}
                  />
                </Form.Item>
              </Col>


              {/* <Col span={24}>
                <Form.Item label="Select Courses" required>
                  <Select
                    placeholder="Select the Course"
                    value={data.courseIds}
                    showSearch
                    mode="multiple"
                    onChange={(v) => {
                      handleChange({ courseIds: v });
                    }}
                    filterOption={(input, option) =>
                      option.label.toLowerCase().includes(input.toLowerCase())
                    }
                    options={course.map((v) => ({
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
