// Ukázka použití operátorů v TypeScriptu

let a: number = 10;
let b: number = 5;

// Aritmetické operátory
console.log(a + b); // Sčítání
console.log(a - b); // Odčítání
console.log(a * b); // Násobení
console.log(a / b); // Dělení
console.log(a % b); // Zbytek po dělení (modulo) - použává se pro rozdělení do skupin

// Přiřazovací operátory
a += b; // a = a + b
console.log(a);
a += b * 2 - 1; // a = a + (b * 2 - 1)
console.log(a);
a -= b; // a = a - b
console.log(a);
a *= b; // a = a * b
console.log(a);
a /= b; // a = a / b
console.log(a);
a %= b; // a = a % b
console.log(a);
//prosté přiřazení
a = b; // a je nastaveno na hodnotu b
console.log(a);

// Inkrementace a dekrementace (nebudeme používat ;-))
a++; // a = a + 1
console.log(a);
++a; // a = a + 1
console.log(a);
a--; // a = a - 1
console.log(a);
--a; // a = a - 1
console.log(a);

//stejný efekt s post-inkrementací
while (a++ < 2)
    console.log(a);
while (a < 2) {
    a += 1;
    console.log(a);
}

//stejný efekt s pre-inkrementací
while (++a < 2)
    console.log(a);
while (a < 3) {
    a += 1;
    console.log(a);
}

// Porovnávací (relační) operátory (pracuje s hodnotami typu number nebo string nebo boolean)
console.log(a === b); // Rovnost (hodnotová i typová)
console.log(a !== b); // Nerovnost (hodnotová i typová)
console.log(a > b); // Větší než
console.log(a < b); // Menší než
console.log(a >= b); // Větší nebo rovno
console.log(a <= b); // Menší nebo rovno

// Logické operátory (pracuje pouze s bool = true/false)
let c: boolean = true;
let d: boolean = false;
console.log(c && d); // Logické AND
console.log(c || d); // Logické OR
console.log(!c); // Logické NOT