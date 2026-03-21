import React, {useState, useEffect} from "react";

export default function APIFetchApp() {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null)
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/comments")
        .then((response) => {
          if (!response.ok) {
             throw new Error("Failed to fetch data");
          }
          return response.json();
        })
        .then((result) => {
            setData(result);
            setIsLoading(false);
        })
        .catch((err) => {
            setError(err.message);
            setIsLoading(false);
        });

                
    }, []);
    if (isLoading) {
        return <h2 style={myStyle.loading}>isLoading....</h2>
    }
    if (error) {
        return <h2 style={myStyle.error}> error: {error}</h2>
    }

    return (
        <div style={myStyle.container}>
            
      <h1>API fetching app</h1>

      {data.slice(0, 10).map((item) => (
        <div style={myStyle.card} key={item.id}>
            <h3>{item.title} </h3>
            <p> {item.body} </p>
            
        </div>
      )

      )}

        </div>
    );
}
const myStyle = {
    container: {
        padding: "20px",

    },
    loading: {
        textAlign: "center",
        color: "blue",
    },
    error: {
        textAlign: "center",
        color: "red",
    },
    card: {
        border: "1px solid #ccc",
        borderRadius: "20px",
        padding: "15px",
        backgroundColor: "#f9f9f9",
        marginBottom: "15px",
    },
};