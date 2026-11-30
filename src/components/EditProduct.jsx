import { useState } from "react";
import { Input, Modal,Select ,Button} from "antd";
import {categoryNames} from "../data/sample";
const EditProduct = ({ products, handleEditProduct }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(products || {
    name: '',
    sku: '',
    category: '',
    status: 'active',
    price: '',
    stock: '',
});

  const showModal = () => {
    setIsModalOpen(true);
  };

 const handleOk = async () => {
  const product = {
    ...formData,
    id: products.id,
    price: Number(formData.price),
    stock: Number(formData.stock),
    status: Number(formData.stock) > 0 ? "active" : "inactive",
  };

  await handleEditProduct(product);
  setIsModalOpen(false);
};

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
     <>
       <Button  onClick={showModal}>
            Sửa
        </Button>
      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
       
      >
        <div className="flex flex-col gap-4">
          <Input placeholder="Tên sản phẩm" className="input-add-product" onChange={(e) => setFormData({...formData, name: e.target.value})}  value={formData.name}/>
          <Input placeholder="SKU" className="input-add-product" onChange={(e) => setFormData({...formData, sku: e.target.value})} value={formData.sku} />
          <Select placeholder="Danh mục" className="input-add-product" options={Object.entries(categoryNames).map(([value,label])=>({value,label}))} onChange={(value) => setFormData({...formData, category: value})} value={formData.category} />
          <Input placeholder="Giá" type="number" className="input-add-product" onChange={(e) => setFormData({...formData, price: e.target.value})} value={formData.price} />
          <Input placeholder="Tồn kho" type="number" className="input-add-product" onChange={(e) => setFormData({...formData, stock: e.target.value})} value={formData.stock} />
        </div>
      </Modal>
    </>
  )
}
   

export default EditProduct