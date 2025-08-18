import React from 'react';
import { Card, Descriptions, Tabs } from 'antd';

const { TabPane } = Tabs;

const TrackingDetails = ({ trackingData }) => {
    const { tracking_data: data } = trackingData[0] || [];

    return (
        <Card title="Shipment Tracking Details">
            <Descriptions bordered column={1}>
                <Descriptions.Item label="Current Status" style={{fontWeight:"600"}}>{data?.shipment_track[0]?.current_status}</Descriptions.Item>
                <Descriptions.Item label="Weight">{data?.shipment_track[0]?.weight}</Descriptions.Item>
                {/* Add other shipment details here */}
            </Descriptions>

            <Tabs defaultActiveKey="1">
                <TabPane tab="Shipment Activities" key="1">
                    {data?.shipment_track_activities?.map(activity => (
                        <Card key={activity.date} style={{ margin: '16px 0' }}>
                            <Descriptions bordered column={1}>
                                <Descriptions.Item label="Date">{activity.date}</Descriptions.Item>
                                <Descriptions.Item label="Status">{activity.status}</Descriptions.Item>
                                <Descriptions.Item label="Activity">{activity.activity}</Descriptions.Item>
                                {/* Add other activity details here */}
                            </Descriptions>
                        </Card>
                    ))}
                </TabPane>
                {/* You can add more tabs for additional details if needed */}
            </Tabs>

            <div style={{ marginTop: '16px' }}>
                <a href={data?.track_url} target="_blank" rel="noopener noreferrer">
                    Track Shipment
                </a>
            </div>
        </Card>
    );
};

export default TrackingDetails;
