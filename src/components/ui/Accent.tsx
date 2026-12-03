/**
 * A headline from the dictionary as explicit parts: every part but the last
 * is plain, the last is the accent in brand colour. Two parts read as
 * "plain accent"; with `lines`, each part sits on its own line.
 */
export function Accent({ parts, lines = false }: { parts: readonly string[]; lines?: boolean }) {
  const plain = parts.slice(0, -1);
  const accent = parts[parts.length - 1];
  if (lines)
    return (
      <>
        {plain.map((p) => (
          <span key={p} className="block">
            {p}
          </span>
        ))}{" "}
        <em className="block text-accent">{accent}</em>
      </>
    );
  return (
    <>
      {plain.join(" ")} <em className="text-accent">{accent}</em>
    </>
  );
}
