import { useState } from 'react';
import ShoppingItem from './ShoppingItem';

const ShoppingList = () => {
  const [items, setItems] = useState([
    { id: 1, name: "Mleko", quantity: 2, bought: false },
    { id: 2, name: "Chleb", quantity: 1, bought: true },
    { id: 3, name: "Masło", quantity: 3, bought: false },
    { id: 4, name: "Jajka", quantity: 10, bought: false }
  ]);

  const toggleItem = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, bought: !item.bought } : item
    ));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const editQuantity = (id, newQuantity) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  return (
    <div>
      <h2>Lista zakupów</h2>
      {items.map(item => (
        <ShoppingItem
          key={item.id}
          item={item}
          onToggle={toggleItem}
          onDelete={deleteItem}
          onEditQuantity={editQuantity}
        />
      ))}
    </div>
  );
};

export default ShoppingList;
