function analyzeScores(scores) {

    let count = 0
    let sum = 0
    let average = undefined
    let min = undefined
    let max = undefined
    let passed = 0
    let failed = 0

    if(!Array.isArray(scores)) {
        throw new Error("La valeur fournie doit être un tableau")
    }
    if (scores.length) {

        if (scores.some(e => !Number.isFinite(e))) {
            throw new Error("Les notes doivent être des nombres finis.")
        }

        if (scores.some(e => e < 0 || e > 20)) {
            throw new Error("Les notes doivent être entre 0 et 20")
        }

        count = scores.length
        sum = Math.round(scores.reduce((acc, current) => acc + current, 0) * 100) / 100
        average = Math.round((sum / count) * 100) / 100
        min = Math.round(Math.min(...scores) * 100) / 100
        max = Math.round(Math.max(...scores) * 100) / 100

        for (const score of scores) {
            if(score >= 10) {
                passed += 1
            } else {
                failed += 1
            }
        }
    }

    return {count, sum, average, min, max, passed, failed}
    
}

console.log(analyzeScores([12, 15, 8, 10, 5]))
console.log(analyzeScores([14]))
console.log(analyzeScores([]))
console.log(analyzeScores([12, 12, 12, 12]))
console.log(analyzeScores([12.3, 14.6, 8.16,]))
try {
    console.log(analyzeScores([12, 10, 21]))
} catch(e) {
    console.log(e.message)
}
try {
    console.log(analyzeScores(["12"]))
} catch(e) {
    console.log(e.message)
}

try {
    console.log(analyzeScores("12"))
} catch(e) {
    console.log(e.message)
}

try {
    console.log(analyzeScores(null))
} catch(e) {
    console.log(e.message)
}