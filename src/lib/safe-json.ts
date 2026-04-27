/**
 * Safely stringify JSON for use in dangerouslySetInnerHTML within a <script> tag.
 * It escapes characters that could be used to prematurely close the script tag or cause other XSS issues.
 */
export function safeJsonStringify(data: any): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
