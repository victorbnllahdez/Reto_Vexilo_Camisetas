function errorHandler(error, _req, res, _next) {
  if (error.code === "P2025") {
    res.status(404).json({ message: "Resource not found." });
    return;
  }

  if (error.code === "P2002") {
    res.status(409).json({ message: "A resource with those unique fields already exists." });
    return;
  }

  if (error.name === "PrismaClientValidationError") {
    res.status(400).json({ message: "Invalid request data." });
    return;
  }

  console.error(error);
  res.status(error.status || 500).json({ message: error.message || "Internal server error." });
}

module.exports = { errorHandler };
