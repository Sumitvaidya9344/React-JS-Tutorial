import Card from "./Component/Card"

const App = () => {
   
const users = [
    {
        name: "Sumit Vaidya",
        role: "Frontend Developer",
        image: "https://images.unsplash.com/photo-1620296324427-60ebcf2ab7de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        name: "Rahul Patil",
        role: "Backend Developer",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        name: "Pranav Sharma",
        role: "Full Stack Developer",
        image: "https://images.unsplash.com/photo-1603005901058-02e1cfc65270?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        name: "Amit Kumar",
        role: "Java Developer",
        image: "https://images.unsplash.com/photo-1723179343134-634c9eadde39?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
        name: "Sneha Joshi",
        role: "UI/UX Designer",
        image: "https://images.unsplash.com/photo-1617441356293-de82acf3552f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    }
];
  return (
    <div className="parent">
      {users.map(function(user, index) {
        return <Card key={index} user={user.name} info={user.role} button="Read More" image={user.image}/>})
      }
    </div>
      )}


export default App