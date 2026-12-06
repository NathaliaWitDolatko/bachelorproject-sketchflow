import style from "./FilterTabs.module.css";

const tabs = [
  { id: "to-do", label: "To do", icon: "paint-brush-round" },
  { id: "new-request", label: "New requests", icon: "order-draft" },
  { id: "awaiting-client", label: "Awaiting client", icon: "clock" },
  { id: "finished", label: "Finished", icon: "check-circle" },
  { id: "all", label: "All", icon: "order-batches" },
];

export function FilterTabs({ onSelect, selected }) {
  return (
    <section className={style.tabsContainer}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={
            tab.id === selected ? `${style.tab} ${style.active}` : style.tab
          }
          aria-pressed={tab.id === selected}
          onClick={() => onSelect(tab.id)}
        >
          <s-icon
            type={tab.icon}
            color={tab.id === selected ? "base" : "subdued"}
          ></s-icon>
          <p>{tab.label}</p>
        </button>
      ))}
    </section>
  );
}
