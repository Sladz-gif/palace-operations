import { menuItems, formatCurrency } from "@/data/mockData";
import { useRole } from "@/context/RoleContext";
import ActionPanel from "@/components/ActionPanel";

const Menu = () => {
  const { role } = useRole();
  const categories = [...new Set(menuItems.map((i) => i.category))];

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium">Menu</h1>
          <p className="text-sm text-muted-foreground">Items and availability</p>
        </div>
        <ActionPanel context="Menu" />
        {role === "manager" && (
          <button className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Add Item
          </button>
        )}
      </div>

      <div className="mt-5 space-y-5">
        {categories.map((cat) => (
          <div key={cat}>
            <h2 className="mb-2 text-sm font-medium text-foreground">{cat}</h2>
            <div className="overflow-x-auto rounded-md border border-border">
              <table className="min-w-[520px] w-full text-sm">
                <thead>
                  <tr className="bg-table-header text-left">
                    <th className="px-3 py-2 text-xs font-medium text-muted-foreground">Item</th>
                    <th className="px-3 py-2 text-xs font-medium text-muted-foreground text-right">Price</th>
                    <th className="px-3 py-2 text-xs font-medium text-muted-foreground text-center">Status</th>
                    {(role === "manager" || role === "chef") && (
                      <th className="px-3 py-2 text-xs font-medium text-muted-foreground text-center">Action</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {menuItems
                    .filter((i) => i.category === cat)
                    .map((item) => (
                      <tr key={item.id} className="border-t border-border hover:bg-table-row-hover">
                        <td className="px-3 py-2">{item.name}</td>
                        <td className="px-3 py-2 text-right">{formatCurrency(item.price)}</td>
                        <td className="px-3 py-2 text-center">
                          <span className={`inline-block rounded px-1.5 py-0.5 text-xs ${item.available ? "bg-badge-active text-badge-active-foreground" : "bg-badge-inactive text-badge-inactive-foreground"}`}>
                            {item.available ? "Available" : "Unavailable"}
                          </span>
                        </td>
                        {(role === "manager" || role === "chef") && (
                          <td className="px-3 py-2 text-center">
                            <button className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                              {item.available ? "Mark Unavailable" : "Mark Available"}
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
