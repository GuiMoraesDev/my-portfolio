export const pixelPaths = (rows: string[]) => {
  const paths: Record<string, string> = {};

  rows.forEach((row, y) => {
    for (const { 0: run, index: x } of row.matchAll(/([^.])\1*/g)) {
      const width = run.length + 0.02;
      paths[run[0]] =
        `${paths[run[0]] ?? ""}M${x} ${y}h${width}v1.02h-${width}z`;
    }
  });

  return Object.entries(paths);
};
