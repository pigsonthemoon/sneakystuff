import { useEffect, useState } from "react";
import {
    FlatList,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    updateDoc,
} from "firebase/firestore";
import { db } from "./firebaseConfig";

export default function App() {
  const [name, setName] = useState("");
  const [data, setData] = useState([]);

  const usersRef = collection(db, "users");

  /* CREATE */
  const addUser = async () => {
    if (name === "") return;
    await addDoc(usersRef, { name });
    setName("");
    fetchUsers();
  };

  /* READ */
  const fetchUsers = async () => {
    const snapshot = await getDocs(usersRef);
    const list = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setData(list);
  };

  /* UPDATE */
  const updateUser = async (id) => {
    const userDoc = doc(db, "users", id);
    await updateDoc(userDoc, { name: "Updated Name" });
    fetchUsers();
  };

  /* DELETE */
  const deleteUser = async (id) => {
    const userDoc = doc(db, "users", id);
    await deleteDoc(userDoc);
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <View style={{ padding: 20, marginTop: 40 }}>
      <Text>Firestore CRUD</Text>

      <TextInput
        placeholder="Enter name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      <TouchableOpacity
        onPress={addUser}
        style={{ backgroundColor: "green", padding: 10 }}
      >
        <Text style={{ color: "white" }}>Add</Text>
      </TouchableOpacity>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ marginTop: 15 }}>
            <Text>{item.name}</Text>

            <TouchableOpacity onPress={() => updateUser(item.id)}>
              <Text>Update</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => deleteUser(item.id)}>
              <Text>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
