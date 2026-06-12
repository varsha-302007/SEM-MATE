import { useState } from "react";
import Tesseract from "tesseract.js";

function App() {
  const [text, setText] = useState("");

  const handleFile = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const result = await Tesseract.recognize(
      file,
      "eng"
    );

    setText(result.data.text);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-6">

      <h1 className="text-5xl font-bold mb-8">
        🎓 Semester Companion
      </h1>

      <div className="grid md:grid-cols-2 gap-4 mb-6">

        <div className="bg-white p-5 rounded-2xl shadow-lg">
          <h2 className="font-bold text-xl mb-3">
            📚 Today's Classes
          </h2>

          <p>9:00 AM - DSA</p>
          <p>10:00 AM - DBMS</p>
          <p>11:00 AM - Maths</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-lg">
          <h2 className="font-bold text-xl mb-3">
            📝 Assignments
          </h2>

          <p>DBMS Assignment</p>
          <p className="text-red-500">
            Due Tomorrow
          </p>
        </div>

      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg mb-6">
        <h2 className="font-bold text-xl mb-4">
          📤 Upload Timetable
        </h2>

        <input
          type="file"
          onChange={handleFile}
        />
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="font-bold text-xl mb-4">
          📄 Extracted Timetable Text
        </h2>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows="12"
          className="w-full border rounded-lg p-3"
        />
      </div>

    </div>
  );
}

export default App;