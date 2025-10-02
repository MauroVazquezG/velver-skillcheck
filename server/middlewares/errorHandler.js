export default function errorHandler(err, _req, res, _next) {
  console.error("Error:", err); // <- agrega esto para ver la causa real

  if (err.code === "EMAIL_EXISTS") {
    return res
      .status(409)
      .json({ error: true, statusCode: 409, message: "Email already exists" });
  }

  if (err.statusCode) {
    return res.status(err.statusCode).json({
      error: true,
      statusCode: err.statusCode,
      message: err.message || "Error",
    });
  }

  return res
    .status(500)
    .json({ error: true, statusCode: 500, message: "Internal Server Error" });
}
