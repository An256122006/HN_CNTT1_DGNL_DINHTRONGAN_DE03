import { useState, useCallback,useEffect } from "react";
import api from "../api/axiosClient";
import { Table ,Pagination, Input} from "antd";
import { useSearchParams } from "react-router-dom";
import EditProduct from "./EditProduct";
import AddProduct from "./AddProduct";
import DeleteProduct from "./DeleteProduct";
import ProductMobileCard from "./ProductMobileCart";
const limit = 10;
const ProductTable = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(1);
  const [keyword, setKeyword] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  useEffect(() => {
    const pageParam = searchParams.get("page");
    const keywordParam = searchParams.get("q");
    if (pageParam) {
        setPage(Number(pageParam));
    }
    if (keywordParam) {
        setKeyword(keywordParam);
    }
    }, [searchParams]);
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get("/products", {
        params: {
          page,
          limit,
          q: keyword,
        },
      });
      setProducts(res.data.data);
      setTotal(res.data.total);
    } catch (err) {
      setError(
        err.response?.data?.message ??
          err.message ??
          "Không thể tải danh sách sản phẩm.",
      );
    } finally {
      setLoading(false);
    }
  }, [page, keyword]);
  useEffect(() => {
    console.log(error);
    loadProducts();
  }, [loadProducts]);
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);
   const handleEditProduct = async (updatedProduct) => {
    try {
      await api.put(`/products/${updatedProduct.id}`, updatedProduct);
      loadProducts();
    } catch (err) {
      setError(
        err.response?.data?.message ??
          err.message ??
          "Không thể cập nhật sản phẩm.",
      );
    } finally {
      setLoading(false);
    }
  };
  const handleAddProduct= async (newProduct)=>{
    try{
      await api.post(`/products`,newProduct);
      loadProducts();
    }catch(err){
      setError(err.response?.data?.message ??
          err.message ??
          "Không thể them sản phẩm.",)
    }finally{
      setLoading(false)
    }
  }
const handleDeleteProduct = async (productId) => {
    try {
      await api.delete(`/products/${productId}`);
      loadProducts();
    } catch (err) {
      setError(
        err.response?.data?.message ?? err.message ?? "Không thể xóa sản phẩm.",
      );
    } finally {
      setLoading(false);
    }
  };
  const columns = [
    { title: "Tên sản phẩm", dataIndex: "name", key: "name" },
    { title: "SKU", dataIndex: "sku", key: "sku" },
    { title: "Danh mục", dataIndex: "category", key: "category" },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",
      render: (text) => <span>{text.toLocaleString("vi-VN")} đ</span>,
    },
    { title: "Tồn kho", dataIndex: "stock", key: "stock" },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (text) => (
        <span className={text === "active" ? "text-green-600" : "text-red-600"}>
          {text}
        </span>
      ),
    },
    {
      title: "Hành động",
      key: "action",
      render: (_, record) => (
        <>
          <EditProduct products={record} handleEditProduct={handleEditProduct}/>
          <DeleteProduct handleDeleteProduct={()=>handleDeleteProduct(record.id)}/>
        </>
      ),
    },
  ];
  return (
    <>
      <header style={{ padding: "4px", backgroundColor: "red" }}>
        <h1 style={{color:"white",fontSize:25}}>TechZone Admin</h1>
      </header>
      <div style={{ display:"flex",
        alignItems:"center",
        justifyContent:"space-between"
      }}>
        <h1 className="text-2xl font-bold mb-4">Sản phẩm</h1>
        <AddProduct handleAddProduct={handleAddProduct}></AddProduct>
      </div>
      <main>
        <div style={{color:"red"}}>{error}</div>
        <div style={{
              display:"flex",
              alignItems:"center",
              justifyContent:"end",
              marginBottom:"5px"
            }}>
        <Input
            placeholder="Tìm theo tên hoặc SKU"
            allowClear
            style={{
              width:"40%",}}
            value={keyword}
            onChange={(e) => {
              const value = e.target.value;
              setKeyword(value);
              setPage(1);

              const nextParams = new URLSearchParams(searchParams);
              if (value.trim()) {
                nextParams.set("q", value.trim());
              } else {
                nextParams.delete("q");
              }
              nextParams.delete("page");
              setSearchParams(nextParams);
            }}
          />
          </div>
        <div className="desktop-table">
            <Table
          columns={columns}
          dataSource={products}
          loading={loading}
          rowKey="id"
          pagination={{
                current: page,
                pageSize: limit,
                total: total,
                onChange: (page) => {
                  setPage(page);
                  const nextParams = new URLSearchParams(searchParams);
                  nextParams.set("page", page);
                  setSearchParams(nextParams);
                },
              }}
        />
        </div>
        <div className="mobile-products">
          {products.map((product) => (
            <ProductMobileCard
              key={product.id}
              product={product}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
            />
          ))}

          <Pagination
            current={page}
            pageSize={limit}
            total={total}
            onChange={setPage}
            showSizeChanger={false}
          />
        </div>
      </main>
    </>
  );
};

export default ProductTable;
