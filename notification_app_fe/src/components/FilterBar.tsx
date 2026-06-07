type Props = {
  selected: string;
  onChange: (value: string) => void;
};

function FilterBar({ selected, onChange }: Props) {
  return (
    <select
      value={selected}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "10px",
        marginBottom: "20px",
        width: "200px",
      }}
    >
      <option value="All">All</option>
      <option value="Placement">Placement</option>
      <option value="Event">Event</option>
      <option value="Result">Result</option>
    </select>
  );
}

export default FilterBar;