# Palindrome Breakdown 🧩

Latihan 1 dari tantangan logika JavaScript: **Cek apakah suatu kata atau kalimat adalah palindrome**.

> Palindrome = dibaca sama dari depan & belakang.  
> Contoh: `katak`, `kasur rusak`, bahkan `"A man, a plan, a canal: Panama"`

## 🧠 Yang Dipelajari

- Gunakan `.split("")`, `.reverse()`, `.join("")` untuk membalik string
- Pakai `.toLowerCase()` agar pengecekan tidak sensitif terhadap huruf kapital
- Bersihin input dengan `.replace(/[^a-z0-9]/g, '')` supaya spasi dan simbol gak ganggu

## 🔍 Contoh Kode

```js
function isPalindrome(kata) {
  kata = kata.toLowerCase().replace(/[^a-z0-9]/g, '');
  return kata === kata.split('').reverse().join('');
}

console.log(isPalindrome("katak")); // true
console.log(isPalindrome("Kasur Rusak")); // true
console.log(isPalindrome("rusak")); // false
```

---

📌 Penjelasan
- split('') = ubah string jadi array karakter
- reverse() = balik urutan array
- join('') = gabung lagi jadi string
- toLowerCase() = biar huruf kapital gak ngaruh
- replace(/[^a-z0-9]/g, '') = hapus karakter aneh (simbol, spasi, dll)

>Dibuat sebagai bagian dari latihan logika harian.
>Ditulis dengan gaya santai biar belajar gak tegang 😎