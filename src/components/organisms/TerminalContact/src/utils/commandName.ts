type CommandNameOptions = { text: string; knownNames: string[] };

export const commandName = ({ text, knownNames }: CommandNameOptions) => {
  const [name] = text.toLowerCase().split(/\s+/);
  return knownNames.includes(name) ? name : "unknown";
};
