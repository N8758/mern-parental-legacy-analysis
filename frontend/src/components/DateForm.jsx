import axios from "axios";
import { useState } from "react";

function DateForm({
  setGeneratedData,
}) {
  const [birthDate, setBirthDate] =
    useState("");

  const generate = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/generate",
      {
        birthDate,
      }
    );

    setGeneratedData(
      res.data.generatedData
    );
  };

  return (
    <div className="card">
      <h2>Generate Data</h2>

      <input
        type="date"
        value={birthDate}
        onChange={(e) =>
          setBirthDate(e.target.value)
        }
      />

      <button onClick={generate}>
        Generate
      </button>
    </div>
  );
}

export default DateForm;