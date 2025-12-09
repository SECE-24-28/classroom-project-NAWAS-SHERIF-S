import React from "react";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const navigate = useNavigate();

  const components = [
    { name: "Hello World", path: "/hello-world" },
    { name: "Flex Box", path: "/flex-box" },
    { name: "Flex Wrap", path: "/flex-wrap" },
    { name: "Leaders Tomorrow", path: "/leaders-tomorrow" },
    { name: "Symbol of Excellence", path: "/symbol-of-excellence" },
    { name: "Positioning", path: "/positioning" },
    { name: "Position Example", path: "/position-example" },
    { name: "Trusted By", path: "/trusted-by" },
    { name: "Our Promises", path: "/our-promises" },
    { name: "Props Practice", path: "/props-practice" },
    { name: "Props Practice 2", path: "/props-practice-2" },
    { name: "Use State", path: "/use-state" },
    { name: "Use State Form", path: "/use-state-form" },
    { name: "Addition Operation", path: "/addition-operation" },
    { name: "Welcome", path: "/welcome" },
    { name: "API Example", path: "/api-example" },
  ];

  return (
    <div style={{ padding: "20px", background: "#f5f5f5", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>React Components</h1>
      <button
        onClick={() => navigate(-1)}
        style={{
          display: "block",
          margin: "0 auto 20px",
          padding: "10px 20px",
          background: "#333",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        ← Back
      </button>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
        {components.map((comp) => (
          <button
            key={comp.path}
            onClick={() => navigate(comp.path)}
            style={{
              padding: "15px 30px",
              fontSize: "16px",
              background: "#667eea",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {comp.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Navigation;
