/* eslint-disable no-unused-vars */
import { Card, Checkbox, Button, Row, Col, Image, Typography, Modal, Form } from "antd";
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import React, { useState, useEffect, forwardRef, useImperativeHandle, useRef } from "react";
import UploadImage from "../../../utils/UploadImage";
import util from "../../../utils/util";
import ServiceBanner from '../../../services/banner';
import service from "../../../services/banner";

const HomeBanner = () => {


    const [ar, setAr] = useState({
        viewAccess: util.checkRightAccess('list-banner'),
        addAccess: util.checkRightAccess('add-banner'),
        editAccess: util.checkRightAccess('edit-banner'),
        deleteAccess: util.checkRightAccess('delete-banner'),
        // stateViewAccess: util.checkRightAccess('list-state'),
    });
    const [data, setData] = useState([]);
    const [dataToSave, setDataToSave] = useState({ position: "bidding" })
    const [qData, setQData] = useState({ "position": "home" });
    const [loading, setLoading] = useState(false);
    const editModalRef = useRef();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const showModal = () => {
        setIsModalOpen(true);
    };
    const handleOk = () => {
        setIsModalOpen(false);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const [value, setValue] = useState("");
    const onChange = (e) => {
        setValue(e.target.value);
    };


    function list() {
        if (ar.viewAccess) {
            setLoading(true);
            ServiceBanner.list().then(res => {
                setData(res.data?.map((v) => ({ ...v, key: v._id })));
                setQData({ ...qData, limit: res.extra.limit, page: res.extra.page, total: res.extra.total });
            }).catch(err => { }).finally(() => {
                setLoading(false);
            });
        }
    }

    const saveData = () => {
        service.save(dataToSave).then(res => {
            list();
            setIsModalOpen(false);
        })
            .catch(err => { })
    }

    const handleDelete = (id) => {
        service.delete(id)
            .then(res => {
                list();
            })
            .catch(err => { })
    }
    useEffect(() => {
        list();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])



    return (
        <>
            <Row style={{ display: 'flex', justifyContent: 'right', padding: 10 }}>
                <Button type="primary" icon={<PlusOutlined />} onClick={showModal}>Create Banner</Button>
            </Row>
            <Row gutter={[12, 12]}>

                {data?.map((v, i) => (
                    <Col span={6} key={i}>
                        <Card
                            bodyStyle={{ backgroundColor: '#F0F5FA', padding: 0 }}
                            hoverable
                        >
                            <Typography.Text strong style={{ padding: 10 }}>Set as Default <Checkbox key={v.url} checked={v.url === value} value={v.url} onChange={onChange} style={{ marginLeft: '160px' }} /></Typography.Text>
                            <Image alt="Banner" src={v.url} height='166px' />
                            <div style={{ textAlign: 'end', padding: 10 }}>
                                <Button type="text" size='small' style={{ color: "#FF5656", }} icon={<DeleteOutlined />} onClick={() => handleDelete(v?._id)} />&nbsp;
                                <Button type="text" size='small' style={{ color: "#FFA113", }} icon={<EditOutlined />} onClick={() => editModalRef.current.openForm(v)} />&nbsp;
                            </div>
                        </Card>
                    </Col>
                ))
                }
                <EditModal ref={editModalRef} {...{ list }} />
            </Row>

            <Modal title="Create Banner" open={isModalOpen} onOk={saveData} onCancel={handleCancel}>
                <Col span={24}>
                    <Form.Item label="Photo" style={{ width: "300px" }}>
                        {/*<UploadImage    {...{ count: 1, fileList, setFileList }} />*/}
                        <UploadImage
                            value={data.url ? [data.url] : []}
                            onChange={v => setDataToSave({ position: "home", url: v?.[0] })}
                            listType="picture-card"
                        />
                    </Form.Item>
                </Col>
            </Modal>
        </>
    )
}


const EditModal = forwardRef((props, ref) => {
    const { list } = props;
    const [open, setOpen] = useState(false);
    const [data, setData] = useState([]);
    const [dataToSave, setDataToSave] = useState({ position: "home" })
    const [id, setId] = useState("")
    const saveData = () => {
        service.save(dataToSave).then(res => {
            list();
            setOpen(false);
        })
            .catch(err => { })
    }
    useImperativeHandle(ref, () => ({

        openForm(dt) {
            setOpen(true);
            setData(
                dt
                    ? { ...dt }
                    : {}
            );

            if (dt?._id) {
                setId(dt?._id)
            } else {
                setId("")
            }

        }
    }));

    return (
        <>
            <Modal
                title={(!data._id ? 'Add' : 'Edit') + ' Banner'}
                style={{ top: 20 }}
                open={open}
                okText="Save"
                onOk={saveData}
                onCancel={() => { setOpen(false); }}
                destroyOnClose
                maskClosable={false}
                width={1000}
                footer={[
                    <Button key="cancel" onClick={() => { setOpen(false); }}>Cancel</Button>,
                    <Button key="save" type="primary" onClick={saveData}>Ok</Button>,
                ]}
            >
                <Col span={24}>
                    <Form.Item label="Photo" style={{ width: "300px" }}>
                        <UploadImage
                            value={data.url ? [data.url] : []}
                            onChange={v => setDataToSave({ position: "home", url: v?.[0] })}
                            listType="picture-card"
                        />
                    </Form.Item>

                </Col>
            </Modal>
        </>
    );
});


export default HomeBanner;