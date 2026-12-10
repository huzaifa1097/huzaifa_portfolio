const stats = [
  { num: 4, text: "Production projects" },
  { num: 10, text: "Core technologies" },
  { num: 3, text: "AI / agent frameworks" },
  { num: 3, text: "Cloud platforms deployed to" },
];

const Stats = () => (
  <dl className="grid grid-cols-2 border-t border-rule md:grid-cols-4">
    {stats.map((item, i) => (
      <div
        key={item.text}
        className={`hero-fade flex flex-col-reverse gap-1 py-6 ${i % 2 ? "pl-6" : "pr-6"} md:px-0 ${i ? "md:border-l md:border-rule md:pl-6" : ""}`}
      >
        <dt className="text-sm text-muted">{item.text}</dt>
        <dd className="font-serif text-5xl leading-none">
          {item.num}
          <span className="text-accent">+</span>
        </dd>
      </div>
    ))}
  </dl>
);

export default Stats;
