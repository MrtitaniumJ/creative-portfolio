/**
 * Safely stringifies an object for use in a <script> tag.
 * Escapes <, >, \u2028, and \u2029 to prevent XSS and script injection.
 */
export function safeJsonStringify(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
