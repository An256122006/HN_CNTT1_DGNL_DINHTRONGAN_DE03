import { categoryNames } from "../data/sample";
import EditProduct from "./EditProduct";
import DeleteProduct from "./DeleteProduct";
import { Tag } from "antd";
const ProductMobileCard = ({ product, onEdit, onDelete }) => (
  <article className="product-card">
    <div className="product-row">
      <strong>Tên</strong>
      <span className="product-name">{product.name}</span>
    </div>

    <div className="product-row">
      <strong>SKU</strong>
      <span>{product.sku}</span>
    </div>

    <div className="product-row">
      <strong>Danh mục</strong>
      <span>{categoryNames[product.category] ?? product.category}</span>
    </div>

    <div className="product-row">
      <strong>Giá</strong>
      <span>{Number(product.price).toLocaleString("vi-VN")} đ</span>
    </div>

    <div className="product-row">
      <strong>Tồn kho</strong>
      <span className={product.stock === 0 ? "out-of-stock" : ""}>
        {product.stock === 0 ? "Hết hàng" : product.stock}
      </span>
    </div>

    <div className="product-row">
      <strong>Trạng thái</strong>
      <span className={`status ${product.status}`}>
        {product.status === "active" ? <Tag style={{backgroundColor:"green" , color:"white"}}>Đang bán</Tag>:<Tag style={{backgroundColor:"red" , color:"white"}}>Ngừng bán</Tag>}
      </span>
    </div>

    <div className="product-row">
      <strong>Thao tác</strong>
      <span className="product-actions">
        <EditProduct
          products={product}
          handleEditProduct={onEdit}
        />
        <DeleteProduct handleDeleteProduct={()=>onDelete(product.id)}/>
      </span>
    </div>
  </article>
);
export default ProductMobileCard;