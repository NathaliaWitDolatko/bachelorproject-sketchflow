import style from "./FilterTabs.module.css";

const tabs = [
  { id: "all", label: "All", icon: "order-batches" },
  { id: "new-request", label: "New requests", icon: "order-draft" },
  { id: "your-turn", label: "Your turn", icon: "paint-brush-round" },
  { id: "awaiting-client", label: "Awaiting client", icon: "clock" },
  { id: "finished", label: "Finished", icon: "check-circle" },
];

export function FilterTabs({ onSelect }) {
  return (
    <section className={style.tabsContainer}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={style.tab}
          onClick={() => {
            onSelect(tab.id);
          }}
        >
          <s-icon type={tab.icon}></s-icon>
          <p>{tab.label}</p>
        </button>
      ))}
    </section>
  );
}
