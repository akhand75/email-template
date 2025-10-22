import React from "react";
import { Button } from "react-bootstrap";

function Sidebar({ onAdd }) {
  return (
    <div>
      <h5 className="mb-3">Blocks</h5>
      <Button variant="primary" className="w-100 mb-2" onClick={() => onAdd("heading")}>Add Heading</Button>
      <Button variant="secondary" className="w-100 mb-2" onClick={() => onAdd("text")}>Add Text</Button>
      <Button variant="success" className="w-100 mb-2" onClick={() => onAdd("image")}>Add Image</Button>
      <Button variant="warning" className="w-100 mb-2" onClick={() => onAdd("button")}>Add Button</Button>
      <Button variant="dark" className="w-100 mb-2" onClick={() => onAdd("footer")}>Add Footer</Button>
    </div>
  );
}

export default Sidebar;
