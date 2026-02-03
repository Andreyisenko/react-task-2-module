const Counter = ({ todos = [] }) => {
  const activeCount = todos.filter((item) => !item.done).length;
  const doneCount = todos.filter((item) => item.done).length;

  return (
    <div>
      <h2>На виконанні {activeCount} задач</h2>
      <p>Виконано {doneCount} задач</p>
      {!activeCount && <p>🎉 Усі задачі виконано!</p>}
    </div>
  );
};

export default Counter;
