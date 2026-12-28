 

 const App = () => {

  const users = [
  { id: 1, name: "Sumit", role: "Frontend Developer" },
  { id: 2, name: "Rahul", role: "Backend Developer" },
  { id: 3, name: "Amit", role: "Java Developer" },
  { id: 4, name: "Pranav", role: "Full Stack Developer" },
  { id: 5, name: "Sneha", role: "UI Designer" }
  ]

   return (
      <div className="flex flex-wrap justify-center gap-5 p-10 bg-gray-100 ">

      {users.map((user) => (
        <div key={user.id} className="bg-white w-60 p-5 rounded-lg shadow-lg text-center">

          <img
            src="https://images.unsplash.com/photo-1771244702701-6c9edac63255?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Profile"
            className="w-full rounded-lg"
          />

          <h2 className="text-xl font-bold mt-3">
            {user.name}
          </h2>

          <p className="text-gray-500 mt-2">
            {user.role}
          </p>

          <button className="bg-blue-600 text-white px-5 py-2 rounded mt-4">
            Read More
          </button>

        </div>
      ))}
    </div>
   )
 }
 
 export default App