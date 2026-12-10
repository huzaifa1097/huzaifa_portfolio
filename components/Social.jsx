export const socials = [
  { name: "GitHub", path: "https://github.com/huzaifa1097" },
  { name: "LinkedIn", path: "https://www.linkedin.com/in/abu-huzaifa-ahmad-68175222a/" },
  { name: "X", path: "https://x.com/HuzaifaAhmad0" },
  { name: "Discord", path: "https://discord.com/users/lowkeyhuzaifa" },
];

const Social = ({ containerStyles = "flex gap-6" }) => (
  <ul className={containerStyles}>
    {socials.map((item) => (
      <li key={item.name}>
        <a
          href={item.path}
          target="_blank"
          rel="noopener noreferrer"
          className="link-draw font-mono text-xs uppercase tracking-[0.15em] text-muted hover:text-paper"
        >
          {item.name} ↗
        </a>
      </li>
    ))}
  </ul>
);

export default Social;
