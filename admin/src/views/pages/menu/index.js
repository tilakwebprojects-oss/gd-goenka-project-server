import { Col, Row } from "antd";
import { useState, useEffect } from "react";
import ParentCategory from "./ParentCategory";
import SubCategory from "./SubCategory";


export default function Category() {
    const [selected, setSelected] = useState({
        parentMenu: '',
        subCategory: '',
        canShowSub: true
    });


    useEffect(() => {
        setSelected({ parentMenu: selected.parentMenu, subCategory: '' });
        
    }, [selected.parentMenu]);
    
    return (
        <Row gutter={24}>
            <Col span={6}>
                <ParentCategory {...{ selected, setSelected }} />
            </Col>
            {
                selected.parentMenu.length && selected.canShowSub
                    ? <Col span={18}>
                        <SubCategory {...{ selected, setSelected }} />
                    </Col>
                    : null
            }
        </Row>
    );
}