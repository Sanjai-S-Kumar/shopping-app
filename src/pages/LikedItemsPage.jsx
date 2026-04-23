import { Container, Row, Col } from "react-bootstrap";
import ProductCard from "../components/ProductCard";
import { FaHeartBroken } from "react-icons/fa";

function LikedItemsPage({ products, onLikeToggle, onEdit, onDelete }) {
  const likedProducts = products.filter(p => p.isLiked);

  return (
    <Container className="py-4">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Liked Items</h2>
        <p className="text-muted mb-0">Products you've saved for later</p>
      </div>

      {likedProducts.length === 0 ? (
        <div className="text-center py-5 bg-light rounded-3 d-flex flex-column align-items-center">
            <FaHeartBroken size={48} className="text-muted mb-3" />
            <h4 className="text-muted">No liked items yet.</h4>
            <p className="text-muted">Go to the shop and click the heart icon on products you like.</p>
        </div>
      ) : (
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {likedProducts.map((product) => (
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

export default LikedItemsPage;
