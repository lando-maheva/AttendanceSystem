import jwt from "jsonwebtoken";

export function jwtTokens(user) {
  const payload = {
    user_id: user.user_id,
    email: user.email,
    role: user.role,
    admin_id: user.admin_id || null,
    employee_id: user.employee_id || null
  };

  const accessToken = jwt.sign(
    payload,
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    payload,
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: "7d" }
  );

  return { accessToken, refreshToken };
}
