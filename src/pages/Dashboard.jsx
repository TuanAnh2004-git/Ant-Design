import { Card, Row, Col, Statistic } from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Users", value: 400 },
  { name: "Orders", value: 300 },
  { name: "Products", value: 300 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

function Dashboard() {
  return (
    <div>
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic
              title="Active Users"
              value={1128}
              valueStyle={{ color: "#3f8600" }}
              prefix={<ArrowUpOutlined />}
              suffix="người"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="Orders" value={93} suffix="đơn" />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="Revenue" value={12345} suffix="$" />
          </Card>
        </Col>
      </Row>

      <Card style={{ marginTop: 24 }}>
        <h3>Thống kê</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={data} dataKey="value" outerRadius={100} label>
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

export default Dashboard;
