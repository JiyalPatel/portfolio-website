export function SkillList({ title, items }) {
  return (
    <div className="flex flex-col gap-gutter-md">
      <h2 className="font-title text-title-md text-on-surface pb-gutter-sm border-b border-outline-variant">
        {title}
      </h2>
      <ul className="flex flex-col gap-gutter-sm font-label text-label-lg text-on-surface-variant">
        {items.map((item) => (
          <li key={item.name} className="flex items-center justify-between py-1">
            <span className="text-on-surface">{item.name}</span>
            <span className="text-label-sm text-on-surface-variant">
              {item.level}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
