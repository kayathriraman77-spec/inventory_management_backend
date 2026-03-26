import jwt from "jsonwebtoken";

const JWT_SECRET = "inventorysecretkey";

const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    JWT_SECRET,
    { expiresIn: "1d" }
  );
};

export default generateToken;
