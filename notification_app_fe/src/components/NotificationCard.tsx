type Props = {
  item: any;
};

function NotificationCard({ item }: Props) {
  return (
    <div
      style={{
        border: "1px solid #555",
        borderRadius: "10px",
        padding: "20px",
        marginBottom: "20px",
        textAlign: "center",
      }}
    >
      <h2>{item.Type}</h2>

      <p>{item.Message}</p>

      <small>{item.Timestamp}</small>
    </div>
  );
}

export default NotificationCard;