const App = () => {
  localStorage.clear();
  sessionStorage.clear();

  localStorage.setItem("user", "Sumit");
  localStorage.setItem("age", 20);

  const user = localStorage.getItem("user");
  console.log(user);

  localStorage.removeItem("age");

  const user1 = {
    name: "Sumit",
    age: 20,
    city: "pune",
  };

  localStorage.setItem("user1", JSON.stringify(user1));

  const user1Data = localStorage.getItem("user1");
  console.log(JSON.parse(user1Data));

  return <div>App</div>;
};

export default App;
