
import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text
} from "react-native";

export default function Login() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={{ padding: 20 }}>

      <TextInput
        placeholder="Ingresa tu contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!showPassword}
        style={{
          borderWidth: 1,
          borderColor: "#777",
          borderRadius: 12,
          padding: 15,
          marginBottom: 10
        }}
      />

      <TouchableOpacity
        onPress={() => setShowPassword(!showPassword)}
      >
        <Text>
          {showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
        </Text>
      </TouchableOpacity>

    </View>
  );
}
