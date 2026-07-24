export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();

  formData.append("image", file);

  const response = await fetch("http://localhost:5000/api/upload", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.message);
  }

  return data.url;
}