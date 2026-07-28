let score = [2, 2, 3, 4, 5, 3, 2];
let unique = [];
let uniqueCount = 0;

for (let i = 0; i < score.length; i++) {
    let isDuplicate = false;

    for (let j = 0; j < uniqueCount; j++) {
        if (unique[j] === score[i]) {
            isDuplicate = true;
            break;
        }
    }

    if (!isDuplicate) {
        unique[uniqueCount] = score[i];
        uniqueCount++;
    }
}

console.log("Unique values:", unique);