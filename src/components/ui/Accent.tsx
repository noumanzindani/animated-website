/** A two-part headline from the dictionary: plain text, then the accent in brand colour. */
export function Accent({ parts: [plain, accent] }: { parts: readonly [string, string] | string[] }) {
  return (
    <>
      {plain} <em className="text-accent">{accent}</em>
    </>
  );
}
