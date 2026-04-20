import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export function FormInput({ label, error, touched, style, ...props }) {
  const hasError = touched && error;

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        style={[styles.input, hasError ? styles.inputError : null, style]}
        placeholderTextColor="#999"
        {...props}
      />

      {hasError && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 18 },

  label: {
    fontSize: 13,
    color: "#555",
    marginBottom: 6,
    marginLeft: 4,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 14,
    backgroundColor: "#f9f9f9",
    fontSize: 14,
  },

  inputError: {
    borderColor: "#ff4d4f",
    backgroundColor: "#fff1f0",
  },

  errorText: {
    color: "#ff4d4f",
    fontSize: 11,
    marginTop: 5,
    marginLeft: 4,
  },
});
