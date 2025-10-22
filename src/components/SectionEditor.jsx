import React from "react";

function SectionEditor({ section, onUpdate }) {
  if (!section) return <p>Select a section to edit</p>;

  const handleContentChange = (e) => {
    onUpdate(section.id, { content: e.target.value });
  };

  const handleStyleChange = (e) => {
    const { name, value } = e.target;
    let val = value;
    if (["padding", "borderRadius", "fontSize", "buttonPadding"].includes(name)) {
      val = parseInt(value) || 0;
    }
    onUpdate(section.id, { style: { [name]: val } });
  };

  return (
    <div>
      <h5>Edit Section</h5>
      <label>Content:</label>
      <textarea className="form-control mb-2" value={section.content} onChange={handleContentChange} />

      <label>Background Color:</label>
      <input type="color" name="backgroundColor" className="form-control mb-2" value={section.style.backgroundColor} onChange={handleStyleChange} />

      <label>Text Color:</label>
      <input type="color" name="color" className="form-control mb-2" value={section.style.color} onChange={handleStyleChange} />

      <label>Font Size (px):</label>
      <input type="number" name="fontSize" className="form-control mb-2" value={section.style.fontSize} onChange={handleStyleChange} />

      <label>Font Family:</label>
      <select name="fontFamily" className="form-control mb-2" value={section.style.fontFamily} onChange={handleStyleChange}>
        <option value="Arial">Arial</option>
        <option value="Verdana">Verdana</option>
        <option value="Times New Roman">Times New Roman</option>
        <option value="Courier New">Courier New</option>
        <option value="Georgia">Georgia</option>
      </select>

      <label>Text Alignment:</label>
      <select name="textAlign" className="form-control mb-2" value={section.style.textAlign} onChange={handleStyleChange}>
        <option value="left">Left</option>
        <option value="center">Center</option>
        <option value="right">Right</option>
      </select>

      <label>Padding (px):</label>
      <input type="number" name="padding" className="form-control mb-2" value={section.style.padding} onChange={handleStyleChange} />

      <label>Border Radius (px):</label>
      <input type="number" name="borderRadius" className="form-control mb-2" value={section.style.borderRadius} onChange={handleStyleChange} />

      {section.type === "button" && (
        <>
          <label>Button Color:</label>
          <input type="color" name="buttonColor" className="form-control mb-2" value={section.style.buttonColor} onChange={handleStyleChange} />
          <label>Button Text Color:</label>
          <input type="color" name="buttonTextColor" className="form-control mb-2" value={section.style.buttonTextColor} onChange={handleStyleChange} />
          <label>Button Padding (px):</label>
          <input type="number" name="buttonPadding" className="form-control mb-2" value={section.style.buttonPadding} onChange={handleStyleChange} />
        </>
      )}

      {section.type === "image" && (
        <>
          <label>Image URL:</label>
          <input type="text" name="content" className="form-control mb-2" value={section.content} onChange={handleContentChange} />
        </>
      )}
    </div>
  );
}

export default SectionEditor;
