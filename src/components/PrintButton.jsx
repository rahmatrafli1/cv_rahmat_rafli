import React from "react";
import "../assets/css/PrintButton.css";

const PrintButton = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="print-button-container no-print">
      <button onClick={handlePrint} className="print-button">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9V2h12v7"></path>
          <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"></path>
          <rect x="6" y="14" width="12" height="8"></rect>
        </svg>
        Cetak CV
      </button>
    </div>
  );
};

export default PrintButton;
