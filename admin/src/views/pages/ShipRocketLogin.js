import { Input, Button, Row, Col, Form, message } from 'antd';
import { Logo } from '../components/svgIcons';
import { useState } from 'react';
import service from '../../ship-services/login';
import util from '../../utils/util';

export default function ShipLogin() {
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);

    const login = () => {
        setAjxRequesting(true);
        service.login({ ...data }).then(res => {
            message.success("Logged In Successfully.");
            util.setShipRocketApiUserData(res);
            window.location.reload();
        }).catch((err) => {
            if (typeof err.message !== 'string') {
                message.error(err.message[Object.keys(err.message)[0]][0]);
            } else {
                message.error(err.message);
            }
        }).finally(() => {
            setAjxRequesting(false);
        });
    }

    return (
        <>

            <div>
                <Row justify="center" style={{ width: '100%' }}>
                    <Col span={24}>
                        <Form layout="vertical" size="large" onSubmitCapture={login}>
                            <Row gutter={[12, 2]} span={20}>
                                <Col span={24}>
                                    <Form.Item label="Email">
                                        <Input placeholder="User name" value={data.email} onChange={e => { setData({ ...data, email: e.target.value }) }} />
                                    </Form.Item>
                                </Col>
                                <Col span={24}>
                                    <Form.Item label="Password">
                                        <Input.Password placeholder="Password" value={data.password} onChange={e => { setData({ ...data, password: e.target.value }) }} />
                                    </Form.Item>
                                </Col>
                                <Col span={24}>
                                    <Form.Item label=" ">
                                        <Button type="primary" htmlType="submit" block loading={ajxRequesting}>Login</Button>
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Form>
                    </Col>
                </Row>
            </div>
        </>
    );
};