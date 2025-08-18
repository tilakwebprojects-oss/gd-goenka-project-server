/* eslint-disable react-hooks/exhaustive-deps */
import {
  Table,
  Button,
  Form,
  Row,
  Col,
  Popconfirm,
  Typography,
  Input,
  message,
  Tag,
} from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import React, { useEffect, useState } from "react";
import service from "../../services/query";
import Pagination from "../components/Pagination";

export default function Query() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [qData, setQData] = useState({ page: 1, limit: 20 });
  const [user, setUser] = useState([]);
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      width: 150,
    },
     {
      title: "Lead Type",
      dataIndex: "type",
      width: 150,
      render: (v) => {
        if (v === "landing") return <Tag color="green">Landing</Tag>;
        if (v === "admissions") return <Tag color="orange">Admissions</Tag>;
        return <Tag color="blue">Website</Tag>;
      },
    fixed: "left",
    },

    {
      title: "Date",
      dataIndex: "createdAt",
      render: (v) => v?.split("T")?.[0],
      width : 100
    },
    {
      title: "Qualification",
      dataIndex: "qualification",
      width: 150,
    },
    {
      title: "Phone",
      dataIndex: "phone",
      width: 150,
    },
    {
      title: "Course Category",
      dataIndex: "courseCategory",
      width: 150,
    },
    {
      title: "Course",
      dataIndex: "course",
      width: 150,
    },
    {
      title: "State",
      dataIndex: "state",
      width: 150,
    },
    {
      title: "Center Name",
      dataIndex: "centerName",
      width: 150,
    },
    {
      title: "Email",
      dataIndex: "email",
      width: 150,
    },
    {
      title: "Message",
      dataIndex: "message",
      width: 150,
    },
    {
      title: "Company Name",
      dataIndex: "companyName",
      width: 150,
    },

    {
      title: "Action",
      dataIndex: "_id",
      width: 70,
      render: (v, row) => {
        return (
          <>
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
            {/* <Button type="primary" size='small' icon={<EditOutlined />} onClick={() => { addNewModalRef.current.openForm(row) }} /> */}
          </>
        );
      },
    },
  ].filter((item) => !item.hidden);

  function list() {
    setLoading(true);
    service
      .list(qData)
      .then((res) => {
        console.log(res.data);

        setData(res.data?.map((v) => ({ key: v._id, ...v })));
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

  console.log(data, "ddddddddddddddddddddd");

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
      <Search {...{ selected, deleteData, qData, setQData, list, user }} />
    ),
    showHeader: true,
    footer: () => <Pagination {...{ qData, setQData }} />,
    tableLayout: undefined,
  };

  useEffect(() => {
    list();
  }, [qData.page, qData.limit]);

  return (
    <>
      <Typography.Title level={5} style={{ marginTop: 0 }}>
        List of Query & Contact
      </Typography.Title>
      <Table
        {...tableProps}
        pagination={{ position: ["none"], pageSize: qData.limit }}
        columns={tableColumns}
        dataSource={data.length ? data : []}
        scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
      />
      {/* <AddForm ref={addNewModalRef} {...{ list, user }} /> */}
    </>
  );
}

function Search({
  addNewModalRef,
  selected,
  deleteData,
  qData,
  setQData,
  list,
  user,
}) {
  const [userNames, setUserNames] = useState([]);

  const onChange = (v, key) => {
    qData[key] = v;
    if (v === undefined) {
      qData[key] = "";
      list();
    }
  };

  return (
    <Form onSubmitCapture={list} className="search-form">
      <Row gutter={[12, 2]}>
        <Col xs={24} xl={4}>
          <Form.Item style={{ marginBottom: 0 }}>
            <Input
              placeholder="Search by name"
              defaultValue={qData.key}
              onChange={(e) => onChange(e.target.value, "key")}
              allowClear
            />
          </Form.Item>
        </Col>

        <Col span={11}>
          <Form.Item style={{ marginBottom: 0 }}>
            <Button type="primary" htmlType="submit">
              Search
            </Button>
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
}
