import React, { useMemo } from 'react';

const Task3 = ({ numbers = [1, 2, 3, 4, 5, 6] }) => {
  const evenNumbers = useMemo(() => {
    return numbers.filter(num => num % 2 === 0);
  }, [numbers]);

  return <div><h3>Четные:</h3> {evenNumbers.join(', ')}</div>;
};

export default Task3;