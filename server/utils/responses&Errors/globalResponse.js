// Envelope consistente de respuesta (como en tu ejemplo)
export default function globalResponse(res, statusCode, data = null, message) {
  return res.status(statusCode).json({
    error: false,
    statusCode,
    message: message ?? undefined,
    data,
  });
}
