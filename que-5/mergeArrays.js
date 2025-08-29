function mergeUniqueSortedArrays(arr1, arr2) {
  let i = 0, j = 0;
  let result = []

  while (i < arr1.length && j < arr2.length){
    if(arr1[i] < arr2[j]){
      pushToArray(result, arr1[i])
      i++
    } else if(arr1[i] > arr2[j]) {
      pushToArray(result, arr2[j])
      j++
    } else {
      pushToArray(result, arr1[i])
      i++
      j++
    }
  }

  while(i < arr1.length) {
    pushToArray(result, arr1[i])
    i++
  }

  while(j < arr2.length) {
    pushToArray(result, arr2[j])
    j++
  }

  return result
}

function pushToArray(result, value){
  if(result.length === 0 || result[result.length - 1] !== value) {
    result.push(value)
  }
}

console.log(mergeUniqueSortedArrays([1, 2, 3, 4, 5], [1, 2, 4, 6, 8]))