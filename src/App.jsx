import { useState } from "react";
import { X } from "lucide-react";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Submitted", title, description);
    const newTasks = [...task, { title, description }];
    setTask(newTasks);
    setTitle("");
    setDescription("");
    console.log(newTasks);
  };

  const deleteHandler = (i) => {
    const taskCopy = [...task];
    taskCopy.splice(i, 1);
    setTask(taskCopy);
  };

  return (
    <div className="bg-black h-screen text-white flex flex-col lg:flex-row justify-between gap-5">
      <form
        className="p-15 flex flex-col w-full lg:w-1/3"
        onSubmit={submitHandler}
      >
        <input
          className=" rounded border font-medium border-white m-5 w-full p-4"
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        ></input>
        <textarea
          className=" h-30 rounded border font-medium border-white m-5 w-full p-4"
          placeholder="write details"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
          }}
        ></textarea>
        <button className="m-5 mr-0 p-4 rounded font-medium w-full active:scale-95 bg-white text-black">
          Add Note
        </button>
      </form>

      <div className="flex flex-col h-screen text-2xl pl-2 pt-5 overflow-auto border-l w-full lg:w-2/3">
        <h1 className="flex justify-around text-3xl font-extrabold underline">
          Recent Notes{" "}
        </h1>

        <div className="flex flex-wrap justify-around mt-3">
          {task.map((t, i) => {
            return (
              <div
                key={i}
                className="relative text-black w-40 h-52 rounded-2xl p-3 m-3 bg-[url('https://pics.clipartpng.com/White_Sticky_Note_PNG_Clipart-2375.png')] bg-cover bg-center"
              >
                <h3
                  className="absolute text-red-400 top-3 right-0 cursor-pointer active:scale-120"
                  onClick={() => {
                    deleteHandler(i);
                  }}
                >
                  <X />
                </h3>
                <h2 className=" font-bold pt-6">{t.title}</h2>
                <p className=" text-base text-gray-600">{t.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
