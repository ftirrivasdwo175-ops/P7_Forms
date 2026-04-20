import React from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useFormik } from "formik";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FormInput } from "../components/FormInput";
import { LoginSchema } from "../utils/validationSchemas";

export default function LoginScreen({ navigation }) {
  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: LoginSchema,
    onSubmit: async (values) => {
      try {
        const data = await AsyncStorage.getItem("USER_DATA");

        if (!data) {
          Alert.alert("Error", "Belum ada akun");
          return;
        }

        const user = JSON.parse(data);

        if (values.email === user.email && values.password === user.password) {
          Alert.alert("Sukses", "Login berhasil");
          navigation.navigate("Home");
        } else {
          Alert.alert("Error", "Email atau password salah");
        }
      } catch {
        Alert.alert("Error", "Terjadi kesalahan");
      }
    },
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Login</Text>

        <FormInput
          label="Email"
          value={formik.values.email}
          onChangeText={formik.handleChange("email")}
          onBlur={formik.handleBlur("email")}
          error={formik.errors.email}
          touched={formik.touched.email}
        />
        <FormInput
          label="Password"
          secureTextEntry
          value={formik.values.password}
          onChangeText={formik.handleChange("password")}
          onBlur={formik.handleBlur("password")}
          error={formik.errors.password}
          touched={formik.touched.password}
        />

        <TouchableOpacity style={styles.btn} onPress={formik.handleSubmit}>
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={{ marginTop: 10 }}>Belum punya akun? Daftar</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f2f4f7",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#222",
  },

  btn: {
    backgroundColor: "#4CAF50",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    elevation: 2,
  },

  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});