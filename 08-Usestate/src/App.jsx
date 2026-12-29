
import { useState } from 'react';

const App = () => {

    // 1. Number State
    const [count, setCount] = useState(0);

    // 2. String State
    const [name, setName] = useState("Sumit");

    // 3. Boolean State
    const [show, setShow] = useState(true);

    // 4. Object State
    const [user, setUser] = useState({
        name: "Sumit",
        age: 20
    });

    // 5. Array State
    const [skills, setSkills] = useState(["Java", "React"]);

    // 6. Input State
    const [input, setInput] = useState("");

    return (
        <div>

            <h1>React useState</h1>

            {/* Number */}
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)}>-</button>
            <button onClick={() => setCount(0)}>Reset</button>

            <hr />

            {/* String */}
            <h2>Name: {name}</h2>
            <button onClick={() => setName("Rahul")}>Change Name</button>

            <hr />

            {/* Boolean */}
            <h2>{show ? "Hello Sumit" : "Welcome!"}</h2>
            <button onClick={() => setShow(!show)}>Toggle</button>

            <hr />

            {/* Object */}
            <h2>{user.name} - {user.age}</h2>
            <button onClick={() => setUser({...user, age: user.age + 1})}>
                Increase Age
            </button>

            <hr />

            {/* Array */}
            <h2>Skills</h2>
            {skills.map((skill, index) => (
                <p key={index}>{skill}</p>
            ))}

            <button onClick={() => setSkills([...skills, "JavaScript"])}>
                Add Skill
            </button>

            <hr />

            {/* Input */}
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter your name"
            />

            <h3>Your Input: {input}</h3>

        </div>
    );
};

export default App;
