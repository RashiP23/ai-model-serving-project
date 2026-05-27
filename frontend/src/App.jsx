import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  // SENTIMENT ANALYSIS
  const analyzeSentiment = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/sentiment",
        {
          text: text
        }
      );

      setResult(response.data[0].label);

    } catch (error) {

      console.log(error);

    }
  };

  // TEXT SUMMARIZATION
  const summarizeText = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/summarize",
        {
          text: text
        }
      );

      setResult(response.data[0].summary_text);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="container">

      <h1>AI Model Serving Platform</h1>

      <textarea
        placeholder="Enter text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="button-group">

        <button onClick={analyzeSentiment}>
          Analyze Sentiment
        </button>

        <button onClick={summarizeText}>
          Summarize Text
        </button>

      </div>

      <div className="result">
        {result}
      </div>

    </div>

  );
}

export default App;