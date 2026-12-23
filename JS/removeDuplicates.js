function removeDuplicates() {
    const arr = [1, 2, 2, 3, 4, 4, 5];

    for(i=0; i<arr.length; i++){
        if(arr[i] === arr[i + 1]){
            arr.splice(i, 1);
            i--;
        }
    }
    return arr;
}
removeDuplicates();
