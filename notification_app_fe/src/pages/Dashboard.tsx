import { useEffect, useState } from "react";
import { getNotifications } from "../api/notificationApi";
import NotificationCard from "../components/NotificationCard";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";

function Dashboard() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);

  const pageSize = 10;

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
  try {
    const data = await getNotifications();

    console.log("DATA:", data);

    if (Array.isArray(data)) {
      setNotifications(data);
    } else if (data?.notifications) {
      setNotifications(data.notifications);
    } else {
      setNotifications([]);
    }
  } catch (error) {
    console.error(error);
    setNotifications([]);
  }
};

  const filtered =
    filter === "All"
      ? notifications
      : notifications.filter(
          (n) => n.Type === filter
        );

  const totalPages =
    Math.ceil(filtered.length / pageSize) || 1;

  const paginated = filtered.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <div className="container">
      <h1 className="title">Campus Notifications</h1>

      <FilterBar
        selected={filter}
        onChange={(value) => {
          setFilter(value);
          setPage(1);
        }}
      />

      {paginated.map((item) => (
        <NotificationCard
          key={item.ID}
          item={item}
        />
      ))}

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}

export default Dashboard;