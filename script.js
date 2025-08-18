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

// latihan Chaos Palindrome
// function p(a){let b=a.toLowerCase().replace(/[^a-z0-9]/g,"");let c=b.split("").reverse().join("");return b==c}console.log(p("Kasur ini rusak"));console.log(p("Hello World"));console.log(p("12321"));

// refactor Chaos Palindrome
function palindromeChaos(input){ // untuk ngecek apakah input adalah palindrome
  let normalized=input
    .toLowerCase() // mengubah semua huruf menjadi huruf kecil
    .replace(/[^\p{L}\p{N}]/gu, ""); // menghapus semua angka dan simbol

  let reversed = [...normalized].reverse().join(""); // membalik string
  
  return normalized === reversed; // jika string dibalik sama dengan string asli, maka string adalah palindrome
}
  
console.log(palindromeChaos("Kasur ini rusak")); // true
console.log(palindromeChaos("Hello World")); // false
console.log(palindromeChaos("12321")); // true

console.log(x); // ini akan menampilkan undefined karena x diangkat (hoisting) ke atas, tetapi nilainya belum dideklarasikan
var x = 5; 

{
  let y = 10;
  console.log(y);
}
// console.log(y); // ini akan error karena y tidak dideklarasikan di luar blok

sayHello();
function sayHello() {
  console.log("Hello World!"); // ini akan dieksekusi karena sayHello sudah dideklarasikan sebelum dipanggil
}

sayBye();
var sayBye = function() {
  console.log("Bye!"); // ini tidak akan dieksekusi karena sayBye belum dideklarasikan, karena var tidak mengangkat fungsi dan hanya mengangkat deklarasi variabel
};