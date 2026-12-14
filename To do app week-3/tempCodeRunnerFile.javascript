function isAnagram(str1, str2) {
    // Remove spaces & convert to lowercase
    str1 = str1.replace(/\s/g, "").toLowerCase();
    str2 = str2.replace(/\s/g, "").toLowerCase();

    // If lengths are different, they cannot be anagrams
    if (str1.length !== str2.length) return false;

    // Sort the characters and compare
    return str1.split("").sort().join("") === str2.split("").sort().join("");
}

// Example Usage
console.log(isAnagram("listen", "silent"));  // true
console.log(isAnagram("hello", "world"));    // false
console.log(isAnagram("Dormitory", "Dirty room")); // true