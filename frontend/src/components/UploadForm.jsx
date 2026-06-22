import axios from "axios";
import { useState } from "react";

function UploadForm() {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    await axios.post(
      "http://localhost:5000/api/upload",
      formData
    );

    alert("File Uploaded");
  };

  return (
    <div className="card">
      <h2>Upload Excel</h2>

      <input
        type="file"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <button onClick={handleUpload}>
        Upload
      </button>
    </div>
  );
}

export default UploadForm;