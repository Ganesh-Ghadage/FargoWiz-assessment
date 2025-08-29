function moveZeros(numArr) {
  let pos = 0;

  for (let i = 0; i < numArr.length; i++){
    if(numArr[i] !== 0){
      numArr[pos] = numArr[i];
      if(pos !== i) {
        numArr[i] = 0
      }
      pos++
    }
  }

  return numArr
}