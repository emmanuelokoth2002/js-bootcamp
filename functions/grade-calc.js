// student score, total possible score
// 15/20 -> You got C(75%)!
// A 90 - 100, B 80 - 89, C 70 - 79, D 60 - 69, F 0 - 59

let gradeCalculator = function (studentScore, totalPossibleScore) {
    let percentScore = (studentScore / totalPossibleScore) * 100
    let letterGrade = ''
    
    if (percentScore >= 90 && percentScore <= 100) {
        letterGrade = 'A'
    } else if (percentScore >= 80 && percentScore <= 90) {
        letterGrade = 'B'
    } else if (percentScore >= 70 && percentScore <= 80) {
        letterGrade = 'C'
    } else if (percentScore >= 60 && percentScore <= 70) {
        letterGrade = 'D'
    } else {
        letterGrade = 'F'
    }

    return `${studentScore}/${totalPossibleScore} -> You got ${letterGrade} (${percentScore}%)`
}

let grade = gradeCalculator(7, 20)
console.log(grade)