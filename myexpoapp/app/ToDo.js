import { useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTaskList([...taskList, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTaskList(taskList.filter((_, i) => i !== index));
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        marginTop: 40,
      }}
    >
      {/* Title */}
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 20,
          textAlign: "center",
        }}
      >
        To-Do List
      </Text>

      {/* Input */}
      <TextInput
        placeholder="Enter a task"
        value={task}
        onChangeText={setTask}
        style={{
          borderWidth: 1,
          borderColor: "#aaa",
          padding: 10,
          borderRadius: 5,
          marginBottom: 10,
        }}
      />

      {/* Add Button */}
      <TouchableOpacity
        onPress={addTask}
        style={{
          backgroundColor: "#4CAF50",
          padding: 12,
          borderRadius: 5,
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 16,
          }}
        >
          Add Task
        </Text>
      </TouchableOpacity>

      {/* Task List */}
      <FlatList
        data={taskList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              padding: 12,
              borderBottomWidth: 1,
              borderColor: "#ddd",
            }}
          >
            <Text style={{ fontSize: 16 }}>{item}</Text>

            <TouchableOpacity onPress={() => deleteTask(index)}>
              <Text style={{ fontSize: 18 }}>❌</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
