import axios from "axios";
import { useState } from "react";

function App() {
  const [currency, setCurrency] = useState("USD");
  const [rate, setRate] = useState(null);

  const fetchRate = async () => {
    const res = await axios.get(`${process.env.REACT_APP_API_URL}/rate/${currency}`);
    setRate(res.data);
  };

  return (
    <div>
      <h1>Exchange Rate Checker</h1>

      <input value={currency} onChange={(e) => setCurrency(e.target.value)} />

      <button onClick={fetchRate}>Get Rate</button>

      {rate && (
        <pre>{JSON.stringify(rate, null, 2)}</pre>
      )}
    </div>
  );
}

export default App;
