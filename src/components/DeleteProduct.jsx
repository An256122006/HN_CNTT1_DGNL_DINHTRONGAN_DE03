import { useState } from "react";
import {Modal,Button} from "antd";
const DeleteProduct = ({ handleDeleteProduct }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const showModal = () => {
    setIsModalOpen(true);
  };

 const handleOk = async () => {
  await handleDeleteProduct();
  setIsModalOpen(false);
};

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
     <>
       <Button type="default" danger className="ml-2" onClick={showModal}>
            Xóa
          </Button>
      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
       
      >
        <div >
            ban co chac muon xoa san pham nay chu ?
        </div>
      </Modal>
    </>
  )
}
   

export default DeleteProduct