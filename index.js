const TodoApp = () => {
  const [inputValue, setInputValue] = React.useState("");
  const [allTasks, setAllTasks] = React.useState("");
  const [editIndex, setEditIndex] = React.useState("-1");
  const [editValue, setEditValue] = React.useState("");

  const handleAdd = () => {
    if (inputValue.trim() !== "") {
      setAllTasks(allTasks + inputValue.trim() + ":0|");
      setInputValue("");
    }
  };

  const handleToggle = (indexToToggle) => {
    const arr = allTasks.split("|");
    let newStr = "";
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== "") {
        const parts = arr[i].split(":");
        if (i === indexToToggle) {
          const newStatus = parts[1] === "0" ? "1" : "0";
          newStr += parts[0] + ":" + newStatus + "|";
        } else {
          newStr += arr[i] + "|";
        }
      }
    }
    setAllTasks(newStr);
  };

  const handleDelete = (indexToDelete) => {
    const arr = allTasks.split("|");
    let newStr = "";
    for (let i = 0; i < arr.length; i++) {
      if (i !== indexToDelete && arr[i] !== "") {
        newStr += arr[i] + "|";
      }
    }
    setAllTasks(newStr);
  };

  const startEdit = (index, currentTextWithStatus) => {
    const textOnly = currentTextWithStatus.split(":")[0];
    setEditIndex(index.toString());
    setEditValue(textOnly);
  };

  const saveEdit = () => {
    const arr = allTasks.split("|");
    let newStr = "";
    const idx = parseInt(editIndex);
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== "") {
        if (i === idx) {
          const status = arr[i].split(":")[1];
          newStr += editValue + ":" + status + "|";
        } else {
          newStr += arr[i] + "|";
        }
      }
    }
    setAllTasks(newStr);
    setEditIndex("-1");
  };

  const renderTasks = () => {
    const taskElements = [];
    const arr = allTasks.split("|");
    const currentEditIdx = parseInt(editIndex);

    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === "") continue;
      const taskParts = arr[i].split(":");
      const taskText = taskParts[0];
      const isCompleted = taskParts[1] === "1";

      if (i === currentEditIdx) {
        taskElements.push(
          <div key={i} className="flex mb-3">
            <input
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className="bg-transparent border border-[#8758ff] outline-none text-white px-4 py-2 w-full"
            />
            <button
              onClick={saveEdit}
              className="bg-green-500 text-white px-4 py-2 font-bold"
            >
              Save
            </button>
          </div>
        );
      } else {
        taskElements.push(
          <div
            key={i}
            className="bg-[#8758ff] text-white p-4 rounded-md flex justify-between items-center mb-3 transition-all"
          >
            <span
              onClick={() => handleToggle(i)}
              className={`text-lg cursor-pointer flex-1 ${
                isCompleted ? "line-through text-gray-400 opacity-60" : ""
              }`}
            >
              {taskText}
            </span>
            <div className="flex space-x-3 ml-4">
              <button
                onClick={() => startEdit(i, arr[i])}
                className="hover:text-gray-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
              <button
                onClick={() => handleDelete(i)}
                className="hover:text-red-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        );
      }
    }
    return taskElements;
  };

  return (
    <div className="min-h-screen bg-[#1A1A40] flex justify-center items-start pt-20 font-sans select-none">
      <div className="bg-[#1c1c4d] p-8 rounded-lg w-[500px] shadow-2xl">
        <h1 className="text-white text-3xl font-bold mb-8 text-center">
          Get Things Done !
        </h1>
        <div className="flex mb-10">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What is the task today?"
            className="bg-transparent border border-[#8758ff] outline-none text-white px-4 py-2 w-full"
          />
          <button
            onClick={handleAdd}
            className="bg-[#8758ff] text-white px-6 py-2 font-semibold hover:bg-[#7040e6]"
          >
            Add Task
          </button>
        </div>
        <div>{renderTasks()}</div>
      </div>
    </div>
  );
};

const emelem = <TodoApp />;

const root = document.querySelector("#root");
const container = ReactDOM.createRoot(root);
container.render(emelem);
