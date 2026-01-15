export function generateSlug(data: string) {
  const slug = data
    .toLowerCase()
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "-");
  const randomInt = Math.floor(Math.random() * 100) + 1;
  return `${slug}-${randomInt}`;
}
