// Contoh cara menggunakan assets di React Component

// Cara 1: Import langsung sebagai URL
import reactLogo from "../assets/react.svg";

// Cara 2: Import sebagai React Component (untuk SVG)
import { ReactComponent as ReactIcon } from "../assets/react.svg";

function ExampleAssetUsage() {
  return (
    <div>
      <h2>Cara Menggunakan Assets di React:</h2>

      {/* Cara 1: Menggunakan import biasa */}
      <div>
        <h3>1. Import sebagai URL:</h3>
        <img src={reactLogo} alt="React Logo" width="100" height="100" />
      </div>

      {/* Cara 2: Menggunakan SVG sebagai component (jika plugin tersedia) */}
      {/* <div>
        <h3>2. Import sebagai Component:</h3>
        <ReactIcon width="100" height="100" />
      </div> */}

      {/* Cara 3: Path langsung (tidak direkomendasikan) */}
      <div>
        <h3>3. Path langsung:</h3>
        <img
          src="/src/assets/react.svg"
          alt="React Logo"
          width="100"
          height="100"
        />
      </div>
    </div>
  );
}

export default ExampleAssetUsage;
