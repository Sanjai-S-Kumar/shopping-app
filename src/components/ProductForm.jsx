import { useState, useEffect } from "react";
import { Modal, Form, Button } from "react-bootstrap";
import { v4 as uuidv4 } from "uuid";

function ProductForm({ show, handleClose, onSave, editingProduct }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    imageUrl: "",
    description: "",
  });

  useEffect(() => {
    if (editingProduct) {
      setFormData(editingProduct);
    } else {
      setFormData({
        name: "",
        price: "",
        category: "",
        imageUrl: "",
        description: "",
      });
    }
  }, [editingProduct, show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    const newProduct = {
      ...formData,
      id: editingProduct ? editingProduct.id : uuidv4(),
      price: parseFloat(formData.price),
      isLiked: editingProduct ? editingProduct.isLiked : false,
    };

    onSave(newProduct);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton className="bg-light">
        <Modal.Title className="fw-bold">{editingProduct ? "Edit Product" : "Add New Product"}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Product Name <span className="text-danger">*</span></Form.Label>
            <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="e.g. Wireless Headphones" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Price ($) <span className="text-danger">*</span></Form.Label>
            <Form.Control type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} required placeholder="e.g. 99.99" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Category</Form.Label>
            <Form.Control type="text" name="category" value={formData.category} onChange={handleChange} placeholder="e.g. Electronics" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Image URL</Form.Label>
            <Form.Control type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://example.com/image.jpg" />
            {formData.imageUrl && (
                <div className="mt-2 text-center p-2 bg-light border rounded">
                    <img src={formData.imageUrl} alt="Preview" style={{ maxHeight: '100px', maxWidth: '100%', objectFit: 'contain' }} />
                </div>
            )}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Description</Form.Label>
            <Form.Control as="textarea" rows={3} name="description" value={formData.description} onChange={handleChange} placeholder="Brief product details..." />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer className="bg-light">
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" className="px-4">
            {editingProduct ? "Save Changes" : "Add Product"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default ProductForm;
