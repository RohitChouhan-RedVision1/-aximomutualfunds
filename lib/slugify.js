export function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')   // Replace non-alphanumeric with hyphens
        .replace(/^-+|-+$/g, '');      // Trim leading/trailing hyphens
}