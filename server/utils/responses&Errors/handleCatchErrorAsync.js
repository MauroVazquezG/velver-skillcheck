// Envuelve controladores async para no escribir try/catch en cada uno.
export default function handleCatchErrorAsync(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
