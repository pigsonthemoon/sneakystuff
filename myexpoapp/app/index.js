import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [course, setCourse] = useState("");

  const submitForm = () => {
    alert(
      `Name: ${name}\nEmail: ${email}\nGender: ${gender}\nCourse: ${course}`,
    );
  };

  return (
    <View style={{ padding: 20, marginTop: 40 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Registration Form
      </Text>

      {/* Text Fields */}
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 8, marginVertical: 8 }}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}
      />

      {/* Radio Buttons */}
      <Text style={{ fontWeight: "bold" }}>Gender</Text>

      <TouchableOpacity onPress={() => setGender("Male")}>
        <Text>{gender === "Male" ? "Xx" : "X"} Male</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setGender("Female")}>
        <Text>{gender === "Female" ? "Xx" : "X"} Female</Text>
      </TouchableOpacity>

      {/* Dropdown */}
      <Text style={{ fontWeight: "bold", marginTop: 10 }}>Course</Text>

      <Picker selectedValue={course} onValueChange={setCourse}>
        <Picker.Item label="Select Course" value="" />
        <Picker.Item label="Computer Science" value="CS" />
        <Picker.Item label="Electronics" value="EC" />
        <Picker.Item label="Mechanical" value="ME" />
      </Picker>

      {/* Submit */}
      <TouchableOpacity
        onPress={submitForm}
        style={{
          backgroundColor: "blue",
          padding: 12,
          marginTop: 15,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white" }}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}
