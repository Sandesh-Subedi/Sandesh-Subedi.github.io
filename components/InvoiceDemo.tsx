"use client";

import { useState } from "react";

interface Invoice {
  id: number;
  customer: string;
  store: string;
  total: number;
}

const POOL: Omit<Invoice, "id">[] = [
  { customer: "Okafor", store: "Lincoln", total: 1840 },
  { customer: "Bauer", store: "Omaha", total: 620 },
  { customer: "Silva", store: "Kearney", total: 2975 },
  { customer: "Andersen", store: "Omaha", total: 1310 },
  { customer: "Mehta", store: "Lincoln", total: 445 },
  { customer: "Torres", store: "Grand Island", total: 2260 },
  { customer: "Dvorak", store: "Kearney", total: 980 },
];

const ORDERS = {
  customer: { label: "Customer", compare: (a: Invoice, b: Invoice) => a.customer.localeCompare(b.customer) },
  total: { label: "Total", compare: (a: Invoice, b: Invoice) => b.total - a.total },
  store: {
    label: "Store",
    compare: (a: Invoice, b: Invoice) => a.store.localeCompare(b.store) || a.customer.localeCompare(b.customer),
  },
} as const;
type Order = keyof typeof ORDERS;

/** Walks the list and inserts before the first larger item. The list is never re-sorted. */
function insert(list: Invoice[], item: Invoice, order: Order): Invoice[] {
  const at = list.findIndex((other) => ORDERS[order].compare(item, other) < 0);
  return at < 0 ? [...list, item] : [...list.slice(0, at), item, ...list.slice(at)];
}
const build = (items: Invoice[], order: Order) => items.reduce<Invoice[]>((list, item) => insert(list, item, order), []);

export function InvoiceDemo() {
  const [order, setOrder] = useState<Order>("total");
  const [list, setList] = useState(() => build(POOL.slice(0, 4).map((p, id) => ({ ...p, id })), "total"));
  const [next, setNext] = useState(4);

  const add = () => {
    const item = { ...POOL[next % POOL.length]!, id: next };
    // Keep five rows: the oldest invoice makes room.
    const oldest = Math.min(...list.map((i) => i.id));
    setList(insert(list.length < 5 ? list : list.filter((i) => i.id !== oldest), item, order));
    setNext(next + 1);
  };

  return (
    <div className="invoices">
      <div className="invoice-bar">
        <div role="group" aria-label="Keep invoices ordered by">
          {(Object.keys(ORDERS) as Order[]).map((key) => (
            <button
              type="button"
              key={key}
              aria-pressed={key === order}
              onClick={() => {
                setOrder(key);
                setList(build(list, key));
              }}
            >
              {ORDERS[key].label}
            </button>
          ))}
        </div>
        <button type="button" className="button button-solid" onClick={add}>
          Add invoice
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">Customer</th>
            <th scope="col">Store</th>
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          {list.map((i) => (
            <tr key={i.id} data-new={i.id === next - 1 && next > 4 ? "" : undefined}>
              <td>{i.customer}</td>
              <td>{i.store}</td>
              <td>${i.total.toLocaleString("en-US")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
