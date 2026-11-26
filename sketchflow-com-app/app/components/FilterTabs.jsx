import style from "./FilterTabs.module.css";

export function FilterTabs(){
  return (
    <section className={style.tabsContainer}>
      <button className={style.tab}>
        <s-icon type="order-batches"></s-icon>
        <p>All</p>
      </button>
      <button className={style.tab}>
        <s-icon type="order-batches"></s-icon>
        <p>All</p>
      </button>
      <button className={style.tab}>
        <s-icon type="order-batches"></s-icon>
        <p>All</p>
      </button>
      <button className={style.tab}>
        <s-icon type="order-batches"></s-icon>
        <p>All</p>
      </button>
      <button className={style.tab}>
        <s-icon type="order-batches"></s-icon>
        <p>All</p>
      </button>
    </section>
  );
}