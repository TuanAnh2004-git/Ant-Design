import { Table, Button, Modal, Form, Input, Popconfirm, Space } from "antd";
import { useState, useEffect } from "react";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form] = Form.useForm();

  // 👉 Load dữ liệu từ localStorage khi component mount
  useEffect(() => {
    const savedUsers = localStorage.getItem("users");
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      // Nếu chưa có dữ liệu, tạo mặc định
      const defaultUsers = [
        { id: 1, name: "Nguyễn Văn A", email: "a@gmail.com" },
        { id: 2, name: "Trần Thị B", email: "b@gmail.com" },
      ];
      setUsers(defaultUsers);
      localStorage.setItem("users", JSON.stringify(defaultUsers));
    }
  }, []);

  // 👉 Mỗi khi users thay đổi, lưu vào localStorage
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleOk = () => {
    form.validateFields().then((values) => {
      if (editingUser) {
        setUsers(
          users.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u))
        );
      } else {
        setUsers([...users, { id: Date.now(), ...values }]);
      }
      form.resetFields();
      setEditingUser(null);
      setIsModalOpen(false);
    });
  };

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    form.setFieldsValue(user);
    setIsModalOpen(true);
  };

  const columns = [
    { title: "Tên", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "Hành động",
      render: (_, record) => (
        <Space>
          <Button
            color="primary"
            variant="outlined"
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>

          <Popconfirm
            title="Xóa user này?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Button
        type="primary"
        onClick={() => {
          form.resetFields();
          setEditingUser(null);
          setIsModalOpen(true);
        }}
      >
        Thêm User
      </Button>

      <Table
        dataSource={users}
        columns={columns}
        rowKey="id"
        style={{ marginTop: 16 }}
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editingUser ? "Sửa User" : "Thêm User"}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={() => {
          setIsModalOpen(false);
          setEditingUser(null);
          form.resetFields();
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default UserManagement;
