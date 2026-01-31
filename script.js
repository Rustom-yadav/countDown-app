function countdown(n) {
     
  if (n < 1 ) {
    return [];
  } 
  const recurrsion = countdown(n-1);
  console.log(recurrsion);
  return [n, ...recurrsion,];
   
}

console.log(countdown(5));