export function generateSlug(data: string) {
  const slug = data
    .toLowerCase()
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "-");
  const randomInt = Math.floor(Math.random() * 100) + 1;
  return `${slug}-${randomInt}`;
}

export const getPublicPhotoURL = (path: "photo", filename: string) => {
  const HOST = process.env.EDEN_HOST;
  const PORT = process.env.EDEN_PORT;

  return `http://${HOST}:${PORT}/images/religions/photos/${path}/${filename}`;
}

export const getPublicAvatarURL = (path: "avatar", filename: string) => {
  const HOST = process.env.EDEN_HOST;
  const PORT = process.env.EDEN_PORT;

  return `http://${HOST}:${PORT}/images/users/avatars/${path}/${filename}`;
}