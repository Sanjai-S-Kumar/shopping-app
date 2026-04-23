import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "../components/ProductCard";

function ShopPage({ products, onLikeToggle, onEdit, onDelete }) {
  return (
    <Container className="py-4">
      <div className="mb-4 d-flex justify-content-between align-items-end">
        <div>
          <h2 className="fw-bold mb-1">Our Products</h2>
          <p className="text-muted mb-0">Browse our latest collection</p>
        </div>
      </div>
      
      {products.length === 0 ? (
        <div className="text-center py-5 bg-light rounded-3">
          <h4 className="text-muted">No products found.</h4>
          <p className="text-muted">Click the "+ Add Product" button above to get started.</p>
        </div>
      ) : (
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {products.map((product) => (
            <Col key={product.id}>
              <ProductCard
                product={product}
                onLikeToggle={onLikeToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default ShopPage;
