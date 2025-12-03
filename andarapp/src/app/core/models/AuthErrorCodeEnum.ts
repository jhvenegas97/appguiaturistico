export enum AuthErrorCode {
  MissingPassword = "auth/missing-password",
  InvalidCredential = "auth/invalid-credential",
  UserNotFound = "auth/user-not-found",
  WrongPassword = "auth/wrong-password",
  InvalidEmail = "auth/invalid-email"
}

export const AuthErrorMessages: Record<AuthErrorCode, string> = {
  [AuthErrorCode.MissingPassword]: "La contraseña es obligatoria",
  [AuthErrorCode.InvalidCredential]: "Credenciales inválidas",
  [AuthErrorCode.UserNotFound]: "El usuario no existe",
  [AuthErrorCode.WrongPassword]: "La contraseña es incorrecta",
  [AuthErrorCode.InvalidEmail]: "El correo electrónico no es válido"
};