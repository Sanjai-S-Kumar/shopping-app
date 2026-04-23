import { Card, Button, Badge } from "react-bootstrap";
import { FaHeart, FaRegHeart, FaEdit, FaTrash } from "react-icons/fa";

function ProductCard({ product, onLikeToggle, onEdit, onDelete }) {
  return (
    <Card className="h-100 shadow-sm border-0 product-card position-relative overflow-hidden">
      <div className="position-absolute top-0 end-0 p-2 z-1">
        <Button 
          variant="light" 
          className="rounded-circle p-2 shadow-sm bg-white d-flex align-items-center justify-content-center"
          onClick={() => onLikeToggle(product.id)}
          style={{ width: '40px', height: '40px' }}
        >
          {product.isLiked ? <FaHeart className="text-danger fs-5" /> : <FaRegHeart className="text-secondary fs-5" />}
        </Button>
      </div>
      
      <div style={{ height: "200px", backgroundColor: "#f8f9fa", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {product.imageUrl ? (
          <Card.Img variant="top" src={product.imageUrl} style={{ maxHeight: "100%", objectFit: "contain", mixBlendMode: "multiply" }} className="p-3" />
        ) : (
          <span className="text-muted">No Image Available</span>
        )}
      </div>

      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Badge bg="info" className="mb-2 text-dark">{product.category || "Uncategorized"}</Badge>
          <h5 className="mb-0 fw-bold text-success">${Number(product.price).toFixed(2)}</h5>
        </div>
        
        <Card.Title className="fw-bold mb-1 text-truncate" title={product.name}>{product.name}</Card.Title>
        <Card.Text className="text-muted small flex-grow-1" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.description || "No description provided."}
        </Card.Text>

        <div className="d-flex gap-2 mt-3 pt-3 border-top">
          <Button variant="outline-primary" size="sm" className="flex-grow-1 fw-semibold d-flex align-items-center justify-content-center gap-2" onClick={() => onEdit(product)}>
            <FaEdit /> Edit
          </Button>
          <Button variant="outline-danger" size="sm" className="fw-semibold d-flex align-items-center justify-content-center gap-2" onClick={() => onDelete(product.id)}>
            <FaTrash />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
