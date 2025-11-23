import React from "react";

function App() {
  const offerLink =
    "https://t.crjmpy.com/395657/7524?bo=2753,2754,2755,2756&aff_sub5=SF_006OG000004lmDN";

  return (
    <div style={{ textAlign: "center", padding: 0, margin: 0 }}>
      <iframe
        src="https://offers-daily.carrd.co/"
        style={{
          width: "100%",
          height: "90vh",
          border: "none",
        }}
        title="Carrd Landing Page"
      ></iframe>

      <button
        onClick={() => {
          window.open(offerLink, "_blank", "noopener,noreferrer");
        }}
        style={{
          padding: "16px 28px",
          backgroundColor: "#ff3366",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "20px",
          fontWeight: "bold",
          marginTop: "20px",
        }}
      >
        Continue
      </button>
    </div>
  );
}

export default App;
