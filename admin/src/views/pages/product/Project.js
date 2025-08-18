/* eslint-disable react-hooks/exhaustive-deps */
import { CloseOutlined, DeleteOutlined, EditOutlined, EyeOutlined, LoadingOutlined, PlusOutlined, } from "@ant-design/icons";
import { Button, Card, Cascader, Col, Divider, Form, Image, Input, Modal, Popconfirm, Row, Select, Space, Spin, Table, message } from "antd";
import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import amenityService from "../../../services/amenity";
import blogService from "../../../services/blog";
import cityService from "../../../services/city";
import developerService from "../../../services/developer";
import faqService from "../../../services/faq";
import service from "../../../services/project";
import stateService from "../../../services/state";
import typeService from "../../../services/type";
import UploadImage from "../../../utils/UploadImage";
import util from "../../../utils/util";
import Pagination from "../../components/Pagination";
import brandService from "../../../services/trustBrand";

const { SHOW_CHILD } = Cascader;

export default function Project() {
  const [ar, setAr] = useState({
    viewAccess: util.checkRightAccess("super-admin-access-list"),
    addAccess: util.checkRightAccess("super-admin-access-add"),
    editAccess: util.checkRightAccess("super-admin-access-edit"),
    deleteAccess: util.checkRightAccess("super-admin-access-delete"),
  });

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [qData, setQData] = useState({ page: 1, limit: 20 });
  const [type, setType] = useState([]);
  const [state, setState] = useState([]);
  const [city, setCity] = useState([]);
  const [faqs, setFaq] = useState([]);
  const [developer, setDeveloper] = useState([]);
  const [amenity, setAmenity] = useState([]);
  const [property, setProperty] = useState([]);
  const [blog, setBlog] = useState([]);
  const [trustedBrands, setTrustedBrands] = useState([])
  const addNewModalRef = useRef();
  const columns = [
    {
      title: "#",
      width: 40,
      render: (v, row, i) => <b>{i + 1}</b>,
    },
    {
      title: "Title",
      dataIndex: "title",
      width: 150,
    },
    {
      title: "Location",
      dataIndex: "location",
      width: 150,
    },
    {
      title: "Price",
      dataIndex: "price",
      width: 150,
    },
    {
      title: "Area",
      dataIndex: "area",
      width: 150,
    },
    {
      title: "Action",
      dataIndex: "_id",
      width: 70,
      hidden:
        !ar.addAccess && !ar.editAccess && !ar.deleteAccess && !ar.viewAccess,
      render: (v, row) => {
        return (
          <Space size={6}>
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
          </Space>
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
      <Search {...{ addNewModalRef, deleteData, qData, setQData, list, ar }} />
    ),
    showHeader: true,
    footer: () => <Pagination {...{ qData, setQData }} />,
    tableLayout: undefined,
  };

  useEffect(() => {
    list();
    typeService.listWithChildren({ isAll: 1 }).then((res) => {
      setType(res.data || []);
    });
    cityService.list({ isAll: 1 }).then((res) => {
      setCity(res.data || []);
    });
    stateService.list({ isAll: 1 }).then((res) => {
      setState(res.data || []);
    });
    faqService.list({ isAll: 1 }).then((res) => {
      setFaq(res.data || []);
    });
    developerService.list({ isAll: 1 }).then((res) => {
      setDeveloper(res.data || []);
    });
    amenityService.list({ isAll: 1 }).then((res) => {
      setAmenity(res.data || []);
    });
    service.list({ isAll: 1 }).then((res) => {
      setProperty(res.data || [])
    })
    blogService.list({ isAll: 1 }).then((res) => {
      setBlog(res.data || [])
    })
    brandService.list({ isAll: 1 }).then((res) => {
      setTrustedBrands(res.data || [])
    })
  }, [qData.page, qData.limit]);

  return (
    <Card
      bordered={false}
      size="small"
      title="List of Project"
      extra={
        <Row justify="end" gutter={12}>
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
        {...{ list, ar, type, city, state, faqs, developer, data, amenity, property, blog, trustedBrands }}
      />
    </Card>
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
            {" "}
            Search{" "}
          </Button>
        </Col>
      </Row>
    </Form>
  );
}


const AddForm = forwardRef((props, ref) => {
  const { list, ar, type, city, state, faqs, developer, amenity, property, blog, trustedBrands } = props;
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [ajxRequesting, setAjxRequesting] = useState(false);

  const handleChange = (value) => {
    if (ar.addAccess || ar.editAccess) {
      Object.entries(value).forEach((ent) => {
        let varDt = data;
        const k = ent[0];
        const v = ent[1];
        let keys = k.split(".");
        for (let i = 0; i < keys.length; i++) {
          if (i + 1 === keys.length) {
            varDt[keys[i]] = v;
          } else {
            if (typeof varDt[keys[i]] === "undefined") {
              if (parseInt(keys[i + 1]) * 1 >= 0) {
                varDt[keys[i]] = [];
              } else {
                varDt[keys[i]] = {};
              }
            }
            varDt = varDt[keys[i]];
          }
        }
      });
      setData({ ...data });
    }
  };

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setData(
        dt
          ? { ...dt }
          : {
            keyFeature: [{}],
            propertyFeatureDetail: [{}],
            residenceHighlightPoints: [{}],
            gallaryDescription: [{}],
            residenceDetail: [{}],
            priceDetail: [{}],
            locationPoints: [{}],
          }
      );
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
        message.error(err.message);
      })
      .finally(() => {
        setAjxRequesting(false);
      });
  };

  useEffect(() => {
    if (!data._id) {
      handleChange({ slug: util.removeSpecialChars(data.name) });
    }
  }, [data.name]);
  return (
    <>
      <Modal
        title={(!data._id ? "Add" : "Edit") + " Project"}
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
        footer={[
          <Button
            key="cancel"
            onClick={() => {
              setOpen(false);
            }}
          >
            {" "}
            Cancel{" "}
          </Button>,
          <Button key="save" type="primary" onClick={save}>
            {" "}
            Save{" "}
          </Button>,
        ]}
      >
        <Spin
          spinning={ajxRequesting}
          indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}
        >
          <Form layout="vertical">
            <Row gutter={[24, 24]}>
              <Col span={12}>
                <Form.Item label="Title" required>
                  <Input
                    placeholder="Ex:- Aishwary Complex"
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
                    placeholder="ex: green"
                    value={data.slug}
                    onChange={(e) => {
                      handleChange({
                        slug: util.removeSpecialChars(e.target.value),
                      });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Choose Type" required>
                  <Cascader style={{ width: '100%', }} value={data?.cascaderTypeIds} options={type} onChange={e => { setData({ ...data, cascaderTypeIds: e }); }} multiple placeholder="Choose categories" maxTagCount="responsive" showCheckedStrategy={SHOW_CHILD} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Location" required>
                  <Input
                    placeholder="Ex:- Shubhas Market, Kanpur"
                    value={data.location}
                    onChange={(e) => {
                      handleChange({ location: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Choose State" required>
                  <Select
                    placeholder="Select your State"
                    value={data?.stateId}
                    onChange={(e) => {
                      handleChange({ stateId: e });
                    }}
                    options={state?.map((v) => ({
                      value: v?._id,
                      label: (
                        <Row align="middle" gutter={[10, 10]}>
                          {" "}
                          <Col> </Col> <Col> {v?.name} </Col>
                        </Row>
                      ),
                    }))}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Choose City" required>
                  <Select
                    placeholder="Select your City"
                    value={data?.cityId}
                    onChange={(e) => {
                      handleChange({ cityId: e });
                    }}
                    options={city?.map((v) => ({
                      value: v?._id,
                      label: (
                        <Row align="middle" gutter={[10, 10]}>
                          {" "}
                          <Col> </Col> <Col> {v?.name} </Col>
                        </Row>
                      ),
                    }))}
                  />
                </Form.Item>
              </Col>
              {/* <Col span={12}>
                <Form.Item label="Choose Brands" >
                  <Select
                    placeholder="Select your brands"
                    mode="multiple"
                    value={data?.brandIds}
                    onChange={(e) => {
                      handleChange({ brandIds: e });
                    }}
                    options={trustedBrands?.map((v) => ({
                      value: v?._id,
                      label: (
                        <Row align="middle" gutter={[10, 10]}>
                          {" "}
                          <Col> 
                            <Image src={v.brandLogo} width={40} preview/>
                          </Col> 
                        </Row>
                      ),
                    }))}
                  />
                </Form.Item>
              </Col> */}

              <Divider plain>Overview</Divider>
              <Col span={12}>
                <Form.Item label="Feature Property" required>
                  <Select
                    placeholder="Property is Featured or Not"
                    value={data?.featureProperty}
                    onChange={(e) => {
                      handleChange({ featureProperty: e });
                    }}
                  >
                    <Select.Option value={true}>Yes</Select.Option>
                    <Select.Option value={false}>No</Select.Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Price" required>
                  <Input
                    placeholder="Ex:- 2.5 CRORE"
                    value={data.price}
                    onChange={(e) => {
                      handleChange({ price: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Area" required>
                  <Input
                    placeholder="Ex:- 15000 sq ft."
                    value={data.area}
                    onChange={(e) => {
                      handleChange({ area: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Size" required>
                  <Input
                    placeholder="Ex:- 1-2 BHK"
                    value={data.size}
                    onChange={(e) => {
                      handleChange({ size: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Property Logo" >
                  <UploadImage
                    value={data.logo ? [data.logo] : []}
                    onChange={(v) => {
                      setData({ ...data, logo: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>
              {/* <Col span={12}>
								<Form.Item label="Property Detail" required>
									<Input placeholder="Ex:- Some Detail about the Property" value={data.propertyDetail} onChange={(e) => { handleChange({ propertyDetail: e.target.value }); }} />
								</Form.Item>
							</Col> */}
              <Col span={12}>
                <Form.Item label="Property Description" required>
                  <Input
                    placeholder="Ex:- Some Detail about the Property"
                    value={data.propertyDescription}
                    onChange={(e) => {
                      handleChange({ propertyDescription: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Key Feature" required>
                  <Variant
                    variantDetails={data?.keyFeature}
                    parentKay="keyFeature"
                    handleChange={(newData) =>
                      handleChange({ ...data, keyFeature: newData })
                    }
                  // choosedYear={moment(data.year).format("YYYY")}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Property Feature Detail" required>
                  <Variant1
                    variantDetails={data?.propertyFeatureDetail}
                    parentKay="propertyFeatureDetail"
                    handleChange={(newData) =>
                      handleChange({ ...data, propertyFeatureDetail: newData })
                    }
                  // choosedYear={moment(data.year).format("YYYY")}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Residence Highlight Heading" required>
                  <Input
                    placeholder="Ex:- Embassy One Residences Highlights"
                    value={data.residenceHighlightHeading}
                    onChange={(e) => {
                      handleChange({
                        residenceHighlightHeading: e.target.value,
                      });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Residence Highlight Images" required>
                  <UploadImage
                    value={
                      data.residenceHighlightImage
                        ? [data.residenceHighlightImage]
                        : []
                    }
                    onChange={(v) => {
                      setData({ ...data, residenceHighlightImage: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Residence Highlight Detail" required>
                  <Input.TextArea
                    placeholder="Ex:- Something About The Residence Highlight"
                    value={data.residenceHighlightDetail}
                    onChange={(e) => {
                      handleChange({
                        residenceHighlightDetail: e.target.value,
                      });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Residence Highlight Points" required>
                  <Variant2
                    variantDetails={data?.residenceHighlightPoints}
                    parentKay="residenceHighlightPoints"
                    handleChange={(newData) =>
                      handleChange({
                        ...data,
                        residenceHighlightPoints: newData,
                      })
                    }
                  // choosedYear={moment(data.year).format("YYYY")}
                  />
                </Form.Item>
              </Col>
              {/* <Col span={24}>
								<Form.Item label="Description" required>
									<TinyMce value={data.description} onChange={(v) => { data.description = v }} />
								</Form.Item>
							</Col> */}
              <Divider plain> Select Amenities</Divider>
              <Col span={12}>
                <Form.Item label="Amenities Heading" required>
                  <Input
                    placeholder="Ex:- Embassy One Amenities"
                    value={data.amenitiesHeading}
                    onChange={(e) => {
                      handleChange({ amenitiesHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Amenities Details" required>
                  <Input
                    placeholder="Ex:- Something About The Amenities"
                    value={data.amentiesDetail}
                    onChange={(e) => {
                      handleChange({ amentiesDetail: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Select Your Amenities" required>
                  <Select
                    showSearch
                    placeholder="Select your Amenities"
                    value={data?.amentiesIds}
                    onChange={(e) => {
                      handleChange({ amentiesIds: e });
                    }}
                    mode="multiple"
                    filterOption={(input, option) =>
                      (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                    }
                    options={amenity?.map((v) => ({
                      value: v?._id,
                      label: v?.title
                    }))}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Gallary Heading" required>
                  <Input
                    placeholder="Ex:- Embassy One Property Gallery"
                    value={data.gallaryHeading}
                    onChange={(e) => {
                      handleChange({ gallaryHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Gallary Details" required>
                  <Input
                    placeholder="Ex:- Something About The Gallary"
                    value={data.gallaryDetail}
                    onChange={(e) => {
                      handleChange({ gallaryDetail: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Gallary Description" required>
                  <Variant
                    variantDetails={data?.gallaryDescription}
                    parentKay="gallaryDescription"
                    handleChange={(newData) =>
                      handleChange({ ...data, gallaryDescription: newData })
                    }
                  // choosedYear={moment(data.year).format("YYYY")}
                  />
                </Form.Item>
              </Col>
              {/* <Col span={12}>
                <Form.Item label="Recidence Heading" required>
                  <Input
                    placeholder="Ex:- Embassy One Residences Plan"
                    value={data.recidenceHeading}
                    onChange={(e) => {
                      handleChange({ recidenceHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col> */}
              {/* <Col span={12}>
                <Form.Item label="Recidence Detail" required>
                  <Variant3
                    variantDetails={data?.residenceDetail}
                    parentKay="residenceDetail"
                    handleChange={(newData) =>
                      handleChange({ ...data, residenceDetail: newData })
                    }
                  // choosedYear={moment(data.year).format("YYYY")}
                  />
                </Form.Item>
              </Col> */}
              <Col span={12}>
                <Form.Item label="Price Heading" required>
                  <Input
                    placeholder="Ex:- Embassy One PRICE LIST"
                    value={data.priceHeading}
                    onChange={(e) => {
                      handleChange({ priceHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Price Detail" required>
                  <Variant4
                    variantDetails={data?.priceDetail}
                    parentKay="priceDetail"
                    handleChange={(newData) =>
                      handleChange({ ...data, priceDetail: newData })
                    }
                  // choosedYear={moment(data.year).format("YYYY")}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Price Description" required>
                  <Input.TextArea
                    placeholder="Ex:- Price Description"
                    value={data.priceDescription}
                    onChange={(e) => {
                      handleChange({ priceDescription: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Location Heading" required>
                  <Input
                    placeholder="Ex:- Embassy One Location Advantages"
                    value={data.locationHeading}
                    onChange={(e) => {
                      handleChange({ locationHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Location Detail" required>
                  <Input.TextArea
                    placeholder="Ex:- Location Detail"
                    value={data.locationDetail}
                    onChange={(e) => {
                      handleChange({ locationDetail: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Location Images" required>
                  <UploadImage
                    value={data.locationImage ? [data.locationImage] : []}
                    onChange={(v) => {
                      setData({ ...data, locationImage: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Location Advantages Points" required>
                  <Variant2
                    variantDetails={data?.locationPoints}
                    parentKay="locationPoints"
                    handleChange={(newData) =>
                      handleChange({ ...data, locationPoints: newData })
                    }
                  // choosedYear={moment(data.year).format("YYYY")}
                  />
                </Form.Item>
              </Col>
              {/* <Col span={12}>
                <Form.Item label="Select Your FAQs" required>
                  <Select
                    placeholder="Select your FAQs'"
                    value={data?.faqIds}
                    onChange={(e) => {
                      handleChange({ faqIds: e });
                    }}
                    mode="multiple"
                    options={faqs?.map((v) => ({
                      value: v?._id,
                      label: (
                        <Row align="middle" gutter={[10, 10]}>
                          {" "}
                          <Col> </Col> <Col> {v?.question} </Col>
                        </Row>
                      ),
                    }))}
                  />
                </Form.Item>
              </Col> */}
              {/* <Col span={12}>
                <Form.Item label="Video Heading" required>
                  <Input.TextArea
                    placeholder="Ex:- Embassy One Video"
                    value={data.videoHeading}
                    onChange={(e) => {
                      handleChange({ videoHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col> */}
              {/* <Col span={12}>
                <Form.Item label="Video Description" required>
                  <Input.TextArea
                    placeholder="Ex:- Something About the Video"
                    value={data.videoDescription}
                    onChange={(e) => {
                      handleChange({ videoDescription: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col> */}
              {/* <Col span={12}>
                <Form.Item label="Video Link" required>
                  <Input.TextArea
                    placeholder="Ex:- Video Link"
                    value={data.video}
                    onChange={(e) => {
                      handleChange({ video: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col> */}
              {/* <Col span={12}>
                <Form.Item label="Select Your Developer" required>
                  <Select
                    placeholder="Select the Developer'"
                    value={data?.developerId}
                    onChange={(e) => {
                      handleChange({ developerId: e });
                    }}
                    options={developer?.map((v) => ({
                      value: v?._id,
                      label: (
                        <Row align="middle" gutter={[10, 10]}>
                          {" "}
                          <Col> </Col> <Col> {v?.heading} </Col>
                        </Row>
                      ),
                    }))}
                  />
                </Form.Item>
              </Col> */}
              <Col span={12}>
                <Form.Item label="Contact Heading" required>
                  <Input.TextArea
                    placeholder="Ex:- Contact Heading"
                    value={data.contactHeading}
                    onChange={(e) => {
                      handleChange({ contactHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Contact Description" required>
                  <Input
                    placeholder="Ex:- Contact Description"
                    value={data.contactDescription}
                    onChange={(e) => {
                      handleChange({ contactDescription: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              {/* <Col span={12}>
                <Form.Item label="Broucher Heading" required>
                  <Input
                    placeholder="Ex:- Broucher Heading"
                    value={data.broucherHeading}
                    onChange={(e) => {
                      handleChange({ broucherHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col> */}
              {/* <Col span={12}>
                <Form.Item label="Broucher Description" required>
                  <Input.TextArea
                    placeholder="Ex:- Broucher Description"
                    value={data.broucherDescription}
                    onChange={(e) => {
                      handleChange({ broucherDescription: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col> */}


              <Col span={12}>
                <Form.Item label="Similar Property Heading" required>
                  <Input
                    placeholder="Similar Property"
                    value={data.similarPropertyHeading}
                    onChange={(e) => {
                      handleChange({ similarPropertyHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>



              <Col span={12}>
                <Form.Item label="Similar Property" required>
                  <Select
                    placeholder="Select Similar Property'"
                    value={data?.propertyIds}
                    onChange={(e) => {
                      handleChange({ propertyIds: e });
                    }}
                    mode="multiple"
                    options={property?.map((v) => ({
                      value: v?._id,
                      label: (
                        <Row align="middle" gutter={[10, 10]}>
                          {" "}
                          <Col> </Col> <Col> {v?.title} </Col>
                        </Row>
                      ),
                    }))}
                  />
                </Form.Item>
              </Col>


              <Col span={12}>
                <Form.Item label="Blog Heading" required>
                  <Input
                    placeholder="Blog Heading"
                    value={data.blogHeading}
                    onChange={(e) => {
                      handleChange({ blogHeading: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>



              <Col span={12}>
                <Form.Item label="Blog " required>
                  <Select
                    placeholder="Select Blog'"
                    value={data?.blogIds}
                    onChange={(e) => {
                      handleChange({ blogIds: e });
                    }}
                    mode="multiple"
                    options={blog?.map((v) => ({
                      value: v?._id,
                      label: (
                        <Row align="middle" gutter={[10, 10]}>
                          {" "}
                          <Col> </Col> <Col> {v?.title} </Col>
                        </Row>
                      ),
                    }))}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="Meta Title" >
                  <Input
                    placeholder="Meta Title"
                    value={data.metaTitle}
                    onChange={(e) => {
                      handleChange({ metaTitle: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Meta Description" >
                  <Input
                    placeholder="Meta Description"
                    value={data.metaDescription}
                    onChange={(e) => {
                      handleChange({ metaDescription: e.target.value });
                    }}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="Thumbnail Image" required>
                  <UploadImage
                    value={data.thumbnailImage ? [data.thumbnailImage] : []}
                    onChange={(v) => {
                      setData({ ...data, thumbnailImage: v?.[0] });
                    }}
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Feature Images" required>
                  <UploadImage
                    value={data.featureImage ? [...data.featureImage] : []}
                    onChange={(v) => {
                      setData({ ...data, featureImage: v });
                    }}
                    listType="picture-card"
                    count={11}
                  />
                </Form.Item>
              </Col>
              {/* <Col span={12}>
								<Form.Item label='Select Your Properties' required>
									<Select placeholder="Select your Properties'" value={data?.propertyIds}
										onChange={e => { handleChange({ propertyIds: e }); }}
										mode="multiple"
										options={list?.map(v => ({
											value: v?._id,
											label: <Row align="middle" gutter={[10, 10]}> <Col> </Col> <Col> {v?.title} </Col>
											</Row>
										}))}
									/>
								</Form.Item>
							</Col> */}
              {/* <Col span={6}>
                                <Form.Item label="Garden" required>
                                    <Select value={data?.garden} placeholder="Is Garden ?" onChange={e => { handleChange({ garden: e }) }} >
                                        <Select.Option value={true}>Yes</Select.Option>
                                        <Select.Option value={false}>No</Select.Option>
                                    </Select>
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
    handleChange(
      [...data, { bulletPoints: "", heading: "", image: "" }],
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
        {
          title: "Title",
          dataIndex: "heading",
          render: (heading, record, index) => (
            <Input
              placeholder="List of Points"
              value={heading}
              onChange={(e) => {
                handleFieldChange(e.target.value, "heading", index);
              }}
            />
          ),
        },
        {
          title: "Bullet Points",
          dataIndex: "image",
          render: (image, record, index) => (
            <UploadImage
              value={image ? [image] : []}
              onChange={(v) => handleFieldChange(v?.[0], "image", index)}
              listType="picture-card"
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
    handleChange([...data, { bulletPoints: "", heading: "" }], parentKay);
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
        {
          title: "Title",
          dataIndex: "heading",
          render: (heading, record, index) => (
            <Input
              placeholder="List of Points"
              value={heading}
              onChange={(e) => {
                handleFieldChange(e.target.value, "heading", index);
              }}
            />
          ),
        },
        //   {
        // 	title: "Bullet Points",
        // 	dataIndex: "image",
        // 	render: (image, record, index) => (
        // 	   <UploadImage
        //        value={image ? [image] : []}
        //        onChange={(v) => handleFieldChange(v?.[0], "image", index)}
        //        listType="picture-card"
        //    />
        // 	),
        //   },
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
        //   {
        // 	title: "Bullet Points",
        // 	dataIndex: "image",
        // 	render: (image, record, index) => (
        // 	   <UploadImage
        //        value={image ? [image] : []}
        //        onChange={(v) => handleFieldChange(v?.[0], "image", index)}
        //        listType="picture-card"
        //    />
        // 	),
        //   },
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

function Variant3({ variantDetails: data, parentKay, handleChange }) {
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
      [...data, { bulletPoints: "", heading: "", image: "", detail: "" }],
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
        {
          title: "Title",
          dataIndex: "heading",
          render: (heading, record, index) => (
            <Input
              placeholder="List of Points"
              value={heading}
              onChange={(e) => {
                handleFieldChange(e.target.value, "heading", index);
              }}
            />
          ),
        },
        {
          title: "Detail",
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
        {
          title: "Bullet Points",
          dataIndex: "image",
          render: (image, record, index) => (
            <UploadImage
              value={image ? [image] : []}
              onChange={(v) => handleFieldChange(v?.[0], "image", index)}
              listType="picture-card"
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

function Variant4({ variantDetails: data, parentKay, handleChange }) {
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
    handleChange([...data, { heading: "", size: "", price: "" }], parentKay);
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
          title: "Main Heading",
          dataIndex: "heading",
          render: (heading, record, index) => (
            <Input
              placeholder="List of Points"
              value={heading}
              onChange={(e) => {
                handleFieldChange(e.target.value, "heading", index);
              }}
            />
          ),
        },
        {
          title: "Size",
          dataIndex: "size",
          render: (size, record, index) => (
            <Input
              placeholder="List of Points"
              value={size}
              onChange={(e) => {
                handleFieldChange(e.target.value, "size", index);
              }}
            />
          ),
        },
        {
          title: "Price",
          dataIndex: "price",
          render: (price, record, index) => (
            <Input
              placeholder="List of Points"
              value={price}
              onChange={(e) => {
                handleFieldChange(e.target.value, "price", index);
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
