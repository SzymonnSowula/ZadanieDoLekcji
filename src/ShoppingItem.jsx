const ShoppingItem = ({ item, onToggle, onDelete, onEditQuantity }) => {
  const { id, name, quantity, bought } = item;

  const handleIncrease = () => {
    onEditQuantity(id, quantity + 1);
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      onEditQuantity(id, quantity - 1);
    }
  };

  return (
    <div>
      <input
        type="checkbox"
        checked={bought}
        onChange={() => onToggle(id)}
      />
      <span style={{ textDecoration: bought ? 'line-through' : 'none' }}>
        {name} - ilość: {quantity}
      </span>
      <button onClick={handleIncrease}>+</button>
      <button onClick={handleDecrease}>-</button>
      <button onClick={() => onDelete(id)}>Usuń</button>
    </div>
  );
};

export default ShoppingItem;
