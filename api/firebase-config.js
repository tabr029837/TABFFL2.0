export default function handler(req, res) {
  const apiKey = process.env.FIREBASE_API_KEY || "AIzaSyA6AwumjRGcwMPqig87z_ZM2UovoIgVIcI";

  if (!apiKey) {
    return res.status(500).json({
      error: "Missing FIREBASE_API_KEY environment variable.",
    });
  }

  return res.status(200).json({ apiKey });
}
