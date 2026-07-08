function findvowels(name: string) {

    let keyVowels = "AEIOUaeiou";
    let count = 0;
    let vowels: string[] = [];
    let set = new Set
    console.log(typeof set);

    for (let char of name) {
        if (keyVowels.includes(char)) {
            count++;
            vowels.push(char)
            set.add(char)
        }
    }
    return {
        count, vowels, set:Array.from(set)
    }
}
console.log(findvowels("dharaniisu"));
