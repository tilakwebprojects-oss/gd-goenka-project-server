/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Modal, Spin, Card, Space, message, Input, Select, Image, Popconfirm, Avatar } from "antd";
import { CloseOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined, DeleteOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import UploadImage from "../../utils/UploadImage";
import serviceAuthor from "../../services/feature-property";
import serviceProject from "../../services/project";
import serviceTestimonial from "../../services/testimonials";
import Pagination from "../components/Pagination";
import util from "../../utils/util";
import { useNavigate } from "react-router-dom";

export default function Feature({
  stateId,
  teamId,
  testimonialId,
  propertyId,
}) {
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
  const [qData, setQData] = useState({
    page: 1,
    limit: 20,
    stateId,
    teamId,
    testimonialId,
    propertyId,
  });
  const navigate = useNavigate();
  const addNewModalRef = useRef();
  const columns = [
    {
      title: "Heading",
      dataIndex: "heading",
      // width: 300,
    },
    {
      title: "Sub-Heading",
      dataIndex: "subHeading",
      // render: (v, row) => <Avatar src={v} />,
      // width: 150,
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
        .catch((err) => {})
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
              Feature Property Data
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
              {/* <Col>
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
              </Col> */}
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
        <AddForm
          ref={addNewModalRef}
          {...{ list, state, ar, test, property }}
        />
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
              <Col span={8}>
                <Form.Item label="Similar Property Heading" required>
                  <Input
                    placeholder="Our Landmark Projects"
                    value={data.heading}
                    onChange={(e) => {
                      handleChange({ heading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="Similar Property Sub-Heading" required>
                  <Input.TextArea
                    placeholder="Our Landmark Projects Description"
                    value={data.subHeading}
                    onChange={(e) => {
                      handleChange({ subHeading: e.target.value });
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
            </Row>
          </Form>
        </Spin>
      </Modal>
    </>
  );
});



