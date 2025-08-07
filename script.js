function isVowel(char) { // untuk mengecek apakah char adalah huruf vokal
  return 'aeiou'.includes(char.toLowerCase()); // untuk mengecek apakah char adalah huruf vokal
}

function countVowels(str) { // untuk menghitung jumlah huruf vokal
  let count = 0; // untuk menyimpan jumlah huruf vokal
  for (let char of str) { // untuk mengiterasi setiap karakter dalam string
    if (isVowel(char)) count++; // jika char adalah huruf vokal, tambahkan 1 ke count
  }
  return count; // kembalikan jumlah huruf vokal
}

console.log(countVowels("abracadabra")); // mencetak jumlah huruf vokal pada string "abracadabra" -> 5

// latihan 1
function isPalindrome(kata) { // untuk mengecek apakah kata adalah palindrom
    kata = kata.toLowerCase().replace(/[^a-z0-9]/g, ''); // menghapus semua karakter selain huruf dan angka
    return kata === kata.split("").reverse().join("");  // jika kata dibalik sama dengan kata asli, maka kata adalah palindrom
}

console.log(isPalindrome("katak")); // true
console.log(isPalindrome("KASUR RUSAK")); // true
console.log(isPalindrome("rusak")); // false
console.log(isPalindrome("A man, a plan, a canal: Panama")); // true

// latihan 2
