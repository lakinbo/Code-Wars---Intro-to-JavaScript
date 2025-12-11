// Write a function which calculates the average of the numbers in a given array.
// Note: Empty arrays should return 0.

function findAverage(array) {
  let arraySum = 0;
  const arrayLength = array.length;
  
  if (arrayLength > 0){
      for (let counter = 0; counter < arrayLength; counter++){
      arraySum = arraySum + array[counter];
      }
    return (arraySum / arrayLength);
  }
  else {return arraySum;
  }

}


