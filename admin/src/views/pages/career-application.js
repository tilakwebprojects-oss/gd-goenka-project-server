/* eslint-disable react-hooks/exhaustive-deps */
import { Table, Button, Form, Row, Col, Modal, Spin, Card, Space, message, Input, Image, Select, Popconfirm, Embed } from "antd";
import { CloseOutlined, DeleteOutlined, EditOutlined, LoadingOutlined, EyeOutlined, PlusOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import UploadImage from "../../utils/UploadImage";
import serviceAuthor from "../../services/career-application";
import Pagination from "../components/Pagination";
import util from "../../utils/util";
import { useNavigate } from "react-router-dom";
import { Document, Page, pdfjs } from 'react-pdf';

export default function CareerApplication({ stateId }) {
  const [ar, setAr] = useState({
    viewAccess: util.checkRightAccess("super-admin-access-list"),
    addAccess: util.checkRightAccess("super-admin-access-add"),
    editAccess: util.checkRightAccess("super-admin-access-edit"),
    deleteAccess: util.checkRightAccess("super-admin-access-delete"),
  });
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [state, setState] = useState([]);
  const [qData, setQData] = useState({ page: 1, limit: 20, stateId });
  const navigate = useNavigate();
  const addNewModalRef = useRef();


  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const handleDownload = (v) => {
    window.open(v, '_blank'); // Open the PDF in a new tab for download
  };
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      // render: (v, row) => <Avatar src={v} />,
      // width: 150,
    },
    {
      title: "Phone",
      dataIndex: "phone",
      // width: 300,
    },
    {
      title: "Email",
      dataIndex: "email",
      // render: (v, row) => <Avatar src={v} />,
      // width: 150,
    },
    {
      title: "Position Applied For",
      dataIndex: "position",
      // width: 300,
    },
    {
      title: "Salary",
      dataIndex: "salary",
      // render: (v, row) => <Avatar src={v} />,
      // width: 150,
    },
    {
      title: "Qualification",
      dataIndex: "qualification",
      // width: 300,
    },
    {
      title: "Resume",
      // dataIndex: "resume",
      render: (v) => <div>
        <a href={v.resume} download style={{ display: 'inline-block', overflow: 'hidden', color: 'black' }}>
          {v.resume && " Download Resume"}
        </a>

      </div>
    },
    // {
    //   title: "HR Number",
    //   dataIndex: "hrNumber",
    //   // render: (v, row) => <Avatar src={v} />,
    //   // width: 150,
    // },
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
                title="Are you sure to delete this Job?"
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

            {/* {ar.editAccess ? (
              <Button
                type="primary"
                size="small"
                icon={<EditOutlined />}
                onClick={() => {
                  addNewModalRef.current.openForm(row);
                }}
              />
            ) : null} */}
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
              List of Applicants
            </Space>
          </>
        }
        extra={
          <>
            <Row justify="end" gutter={12}>
              <Col>
                {selected.length && ar.deleteAccess ? (
                  <Popconfirm
                    title="Are you sure to delete these selected Job?"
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
        <AddForm ref={addNewModalRef} {...{ list, state, ar }} />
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
  const { list, ar, stateId, state } = props;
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
        title={(!data?._id ? "Add" : "Edit") + " About-Us"}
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
                <Form.Item label="Job Title" required>
                  <Input
                    placeholder="CEO/CTO/JS etc."
                    value={data.title}
                    onChange={(e) => {
                      handleChange({ title: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Slug" required>
                  <Input
                    placeholder="Your URL for Detail Page"
                    value={data.slug}
                    onChange={(e) => {
                      handleChange({ slug: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Job Location" required>
                  <Input
                    placeholder="Kanpur U.P."
                    value={data.location}
                    onChange={(e) => {
                      handleChange({ location: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Required Experience" required>
                  <Input
                    placeholder="1-3 Year"
                    value={data.experience}
                    onChange={(e) => {
                      handleChange({ experience: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              {/* <Col span={12}>
                <Form.Item label="Category" required>
                <Select defaultValue={true} value={data.category} onChange={e => { handleChange({ category: e }) }}>
                      <Select.Option value="HR">HR</Select.Option>
                      <Select.Option value="TELECALLER">Telecaller</Select.Option>
                      <Select.Option value="SALES">Sales</Select.Option>
                      <Select.Option value="IT">IT</Select.Option>
                      <Select.Option value="DEVELOPER">Developer</Select.Option>
                      <Select.Option value="UI/UX">UI/UX</Select.Option>
                     </Select> 
                </Form.Item>
              </Col> */}
              <Col span={12}>
                <Form.Item label="Salary" required>
                  <Input
                    placeholder="1 Crore+"
                    value={data.salary}
                    onChange={(e) => {
                      handleChange({ salary: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Job Detail" required>
                  <Input
                    placeholder=""
                    value={data.detail}
                    onChange={(e) => {
                      handleChange({ detail: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="HR Email" required>
                  <Input
                    placeholder="aishuhr@yourcompany.com"
                    value={data.hrEmail}
                    onChange={(e) => {
                      handleChange({ hrEmail: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="HR Contact Number" required>
                  <Input
                    placeholder="+91-00000-00000"
                    value={data.hrNumber}
                    onChange={(e) => {
                      handleChange({ hrNumber: e.target.value });
                    }}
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
