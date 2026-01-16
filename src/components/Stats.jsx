export default function Stats({ items }) {
  if (!items.length) {
    return (
      <p className="stats">
        <em>Start adding items to packing list ✈️🎒</em>
      </p>
    );
  }
  const numItems = items.length;
  const packedItems = items.filter((item) => item.packed).length;
  const percentage = Math.round((packedItems / numItems) * 100);
  return (
    <footer className="stats">
      <em>
        {percentage == 100
          ? "You got everything packed ! Ready to fly ✈️"
          : ` 🎒 you have ${numItems} items on your list, and you have packed
        ${packedItems} (${percentage}%)`}
      </em>
    </footer>
  );
}
