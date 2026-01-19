import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
} from "firebase/auth";
import { auth } from "./firebaseConfig";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  /* Register */
  const registerUser = async () => {
    try {
      const userCred = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      setUser(userCred.user);
      alert("User Registered");
    } catch (error) {
      alert(error.message);
    }
  };

  /* Login */
  const loginUser = async () => {
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      setUser(userCred.user);
      alert("Login Successful");
    } catch (error) {
      alert(error.message);
    }
  };

  /* Logout */
  const logoutUser = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <View style={{ padding: 20, marginTop: 40 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Firebase Auth</Text>

      {!user ? (
        <>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={{ borderWidth: 1, marginVertical: 10 }}
          />

          <TextInput
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={{ borderWidth: 1, marginBottom: 10 }}
          />

          <TouchableOpacity
            onPress={registerUser}
            style={{ backgroundColor: "green", padding: 10, marginBottom: 10 }}
          >
            <Text style={{ color: "white" }}>Register</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={loginUser}
            style={{ backgroundColor: "blue", padding: 10 }}
          >
            <Text style={{ color: "white" }}>Login</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text>Welcome: {user.email}</Text>

          <TouchableOpacity
            onPress={logoutUser}
            style={{ backgroundColor: "red", padding: 10, marginTop: 15 }}
          >
            <Text style={{ color: "white" }}>Logout</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}
