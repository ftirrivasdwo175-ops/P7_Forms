import * as Yup from "yup";

export const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Email tidak valid").required("Wajib diisi"),
  password: Yup.string().min(6, "Minimal 6 karakter").required("Wajib diisi"),
});

export const RegisterSchema = Yup.object().shape({
  name: Yup.string().required("Nama wajib diisi"),
  email: Yup.string().email("Email tidak valid").required("Email wajib"),
  phone: Yup.string().required("Nomor wajib"),
  password: Yup.string()
    .min(6, "Minimal 6 karakter")
    .required("Password wajib"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Password tidak sama")
    .required("Konfirmasi wajib"),
});
