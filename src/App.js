import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "./components/Sidebar";
import Preview from "./components/Preview";
import SectionEditor from "./components/SectionEditor";

function App() {
  const [sections, setSections] = useState([]);
  const [selectedSection, setSelectedSection] = useState(null);

  const addSection = (type) => {
    const newSection = {
      id: Date.now(),
      type,
      content:
        type === "text"
          ? "Your text here"
          : type === "heading"
          ? "Your heading"
          : type === "button"
          ? "Click Me"
          : type === "footer"
          ? "Footer"
          : "https://via.placeholder.com/300x100",
      style: {
        backgroundColor: "#ffffff",
        color: "#000000",
        padding: 10,
        borderRadius: 0,
        fontSize: 16,
        fontFamily: "Arial",
        textAlign: "left",
        buttonColor: "#0d6efd",
        buttonTextColor: "#fff",
        buttonPadding: 10,
      },
    };
    setSections([...sections, newSection]);
  };

  const updateSection = (id, updatedData) => {
    setSections((prevSections) =>
      prevSections.map((sec) =>
        sec.id === id
          ? {
              ...sec,
              content: updatedData.content ?? sec.content,
              style: { ...sec.style, ...(updatedData.style || {}) },
            }
          : sec
      )
    );
    if (selectedSection?.id === id) {
      setSelectedSection((prev) => ({
        ...prev,
        content: updatedData.content ?? prev.content,
        style: { ...prev.style, ...(updatedData.style || {}) },
      }));
    }
  };

  const deleteSection = (id) => {
    setSections(sections.filter((sec) => sec.id !== id));
    if (selectedSection?.id === id) setSelectedSection(null);
  };

  const updateSectionsOrder = (newSections) => {
    setSections(newSections);
  };

  const exportToHTML = () => {
    let html = "";
    sections.forEach((sec) => {
      const styleStr = Object.entries(sec.style)
        .map(([k, v]) => {
          if (typeof v === "number") v = v + "px";
          return `${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}:${v}`;
        })
        .join(";");
      switch (sec.type) {
        case "heading":
          html += `<h3 style="${styleStr}">${sec.content}</h3>\n`;
          break;
        case "text":
          html += `<p style="${styleStr}">${sec.content}</p>\n`;
          break;
        case "image":
          html += `<img src="${sec.content}" style="${styleStr}" />\n`;
          break;
        case "button":
          html += `<button style="background-color:${sec.style.buttonColor}; color:${sec.style.buttonTextColor}; padding:${sec.style.buttonPadding}px; border-radius:${sec.style.borderRadius}px; font-size:${sec.style.fontSize}px; border:none;">${sec.content}</button>\n`;
          break;
        case "footer":
          html += `<small style="${styleStr}">${sec.content}</small>\n`;
          break;
      }
    });
    const blob = new Blob([html], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "email-template.html";
    link.click();
  };

  return (
    <div className="container-fluid app-container">
      <div className="row">
        <div className="col-2 sidebar p-3">
          <Sidebar onAdd={addSection} />
          <button className="btn btn-success mt-3 w-100" onClick={exportToHTML}>
            Export to HTML
          </button>
        </div>
        <div className="col-7 preview-area p-3">
          <Preview
            sections={sections}
            onSelect={setSelectedSection}
            selectedId={selectedSection?.id}
            onDelete={deleteSection}
            onUpdateSections={updateSectionsOrder}
          />
        </div>
        <div className="col-3 editor p-3">
          <SectionEditor section={selectedSection} onUpdate={updateSection} />
        </div>
      </div>
    </div>
  );
}

export default App;
