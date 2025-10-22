import React from "react";

function SectionBlock({ section, onClick, isSelected, onDelete }) {
  const style = {
    cursor: "pointer",
    padding: section.style.padding + "px",
    borderRadius: section.style.borderRadius + "px",
    backgroundColor: section.style.backgroundColor,
    color: section.style.color,
    fontSize: section.style.fontSize + "px",
    fontFamily: section.style.fontFamily || "Arial",
    textAlign: section.style.textAlign || "left",
    border: isSelected ? "2px solid #0d6efd" : "1px solid #ccc",
    marginBottom: "10px",
    position: "relative",
  };

  return (
    <div style={style} onClick={onClick}>
      {section.type === "heading" && <h4>{section.content}</h4>}
      {section.type === "text" && <p>{section.content}</p>}
      {section.type === "image" && (
        <img
          src={section.content}
          alt="img"
          style={{ width: "100%", borderRadius: section.style.borderRadius + "px" }}
        />
      )}
      {section.type === "button" && (
        <button
          className="btn"
          style={{
            backgroundColor: section.style.buttonColor,
            color: section.style.buttonTextColor,
            padding: section.style.buttonPadding + "px",
            borderRadius: section.style.borderRadius + "px",
            fontSize: section.style.fontSize + "px",
            border: "none",
          }}
        >
          {section.content}
        </button>
      )}
      {section.type === "footer" && <small>{section.content}</small>}

      <button
        style={{
          position: "absolute",
          top: 5,
          right: 5,
          border: "none",
          background: "red",
          color: "white",
          borderRadius: "50%",
          width: 20,
          height: 20,
          fontSize: 12,
          cursor: "pointer",
        }}
        onClick={(e) => {
          e.stopPropagation();
          onDelete(section.id);
        }}
      >
        ×
      </button>
    </div>
  );
}

export default SectionBlock;
