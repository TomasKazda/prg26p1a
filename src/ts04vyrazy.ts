//Výrazy v typeScriptu (expressions) - jsou to části kódu, které mají nějakou hodnotu a mohou být vyhodnoceny. Výrazy se používají v přiřazení, volání funkcí, podmínkách, cyklech atd.

let resultBoolean: boolean = true; //boolean je typ, který může nabývat hodnot true nebo false
let resultNumber: number = 42;
let resultString: string = "Hello, world!";
let a: number = 5;
let b: number = 2;

//priorita operátorů (zleva doprava), relační naposledy
resultBoolean = 3 - a < b * b;

//některé operace nemají v TypeScript přímé "řešení"
try {
    resultBoolean = 3 - (a < b) * b; // TypeScript vyhodí chybu, protože nelze porovnávat číslo s booleanem    
} catch (error) {
    console.error("Chyba: nelze porovnávat číslo s booleanem");
}
//výsledek je 3 - (false * 2) = 3 - 0 = 3, protože false je převedeno na číslo 0

//v TypeScriptu existují explicitní konverze typů.
//true je převedeno na číslo 1, false na číslo 0
resultNumber = Number(a > b); //1
//převede řetězec na číslo, pokud je to možné, jinak vrátí NaN
resultNumber = Number("3 psi šli do světa"); 
//a - b = 3, což je true, protože je to nenulové číslo
resultBoolean = Boolean(a - b); 
//převede číslo na řetězec
resultString = String(a + b); 