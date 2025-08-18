import { Col, Row } from "antd";
import { useState, useEffect } from "react";
import ParentCategory from "./ParentCategory";
import SubCategory from "./SubCategory";


export default function Category() {
    const [selected, setSelected] = useState({
        parentCategory: '',
        subCategory: '',
    });


    useEffect(() => {
        setSelected({ parentCategory: selected.parentCategory, subCategory: '' });
    }, [selected.parentCategory]);

    return (
        <Row gutter={24}>
            <Col span={8}>
                <ParentCategory {...{ selected, setSelected }} />
            </Col>
            {
                selected.parentCategory.length
                    ? <Col span={8}>
                        <SubCategory {...{ selected, setSelected }} />
                    </Col>
                    : null
            }
        </Row>
    );
}