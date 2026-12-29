import axios from "axios";
import { useState } from "react";

const App = () => {
  const [data1, setData1] = useState([]);

  const getData = async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
    );
    console.log("response", response);
    let data = await response.json();
    console.log("data", data);
  };

  const getAxiosData = async () => {
    const response = await axios.get("https://picsum.photos/v2/list");

    setData1(response.data);
  };

  return (
    <div>
      <button
        onClick={() => {
          getData();
        }}
      >
        Get Data
      </button>
      <button
        onClick={() => {
          getAxiosData();
        }}
      >
        Get Axios Data
      </button>

      <div>
        {data1.map(function (elem, idx) {
          return (
            <img
              key={idx}
              src={elem.download_url}
              alt="img"
              width="100px"
              height="100px"
            />
          );
        })}
      </div>
    </div>
  );
};

export default App;
