//1. INJECT CSS LANGSUNG DARI JAVASCRIPT

const css = `
*{margin:0;padding:0;box-sizing:border-box}
body{
    font-family:'Segoe UI',sans-serif;
    background:linear-gradient(135deg,#1e3c72,#2a5298);
    color:#fff;min-height:100vh;padding:20px;
}
.container{
    max-width:1100px;margin:auto;text-align:center;
}
h1{margin-bottom:10px;font-size:2.5rem}
p{margin-bottom:20px;font-size:1.1rem}

.periodic-table{
    display:grid;
    grid-template-columns:repeat(18,55px);
    grid-gap:3px;
    justify-content:center;
    margin:30px auto;
}

.cell{
    width:55px;height:60px;
    border:1px solid #444;border-radius:6px;
    display:flex;justify-content:center;align-items:center;
}

.empty{background:transparent;border:none}

.element{
    cursor:pointer;color:#000;font-weight:bold;
    width:100%;height:100%;
    display:flex;flex-direction:column;
    justify-content:center;align-items:center;
    border-radius:6px;
}
.element:hover{
    transform:scale(1.1);
    z-index:10;
    box-shadow:0 4px 8px rgba(0,0,0,.3);
}

.atomic-number{font-size:9px;opacity:.7}
.symbol{font-size:16px;margin:2px 0}

.alkali{background:#ff9999}
.alkaline{background:#ffcc99}
.transition{background:#ffff99}
.post-transition{background:#ccffcc}
.metalloid{background:#cc99cc}
.nonmetal{background:#99ccff}
.halogen{background:#ffff99}
.noble-gas{background:#ffccff}

.info-panel{
    background:rgba(255,255,255,.1);
    backdrop-filter:blur(10px);
    padding:20px;border-radius:12px;
    margin:20px auto;max-width:400px;
    border:1px solid rgba(255,255,255,.2);
    min-height:120px;text-align:left;
}
`;

const style = document.createElement("style");
style.innerHTML = css;
document.head.appendChild(style);

//2. BUAT STRUKTUR HTML LEWAT JAVASCRIPT

document.getElementById("app").innerHTML = `
<div class="container">
    <h1>Tabel Periodik Interaktif</h1>
    <p>Klik unsur untuk melihat detailnya.</p>

    <div id="periodic" class="periodic-table"></div>

    <div class="info-panel">
        <h2>Info Unsur</h2>
        <p id="infoText">Klik salah satu unsur untuk melihat infonya.</p>
    </div>
</div>
`;

const periodic = document.getElementById("periodic");
const infoText = document.getElementById("infoText");

//3. DATA 118 UNSUR

const elements = [
    {z:1,s:"H",n:"Hidrogen",cat:"nonmetal",x:1,y:1},
    {z:2,s:"He",n:"Helium",cat:"noble-gas",x:18,y:1},

    {z:3,s:"Li",n:"Litium",cat:"alkali",x:1,y:2},
    {z:4,s:"Be",n:"Berilium",cat:"alkaline",x:2,y:2},
    {z:5,s:"B",n:"Boron",cat:"metalloid",x:13,y:2},
    {z:6,s:"C",n:"Karbon",cat:"nonmetal",x:14,y:2},
    {z:7,s:"N",n:"Nitrogen",cat:"nonmetal",x:15,y:2},
    {z:8,s:"O",n:"Oksigen",cat:"nonmetal",x:16,y:2},
    {z:9,s:"F",n:"Fluorin",cat:"halogen",x:17,y:2},
    {z:10,s:"Ne",n:"Neon",cat:"noble-gas",x:18,y:2},

    {z:11,s:"Na",n:"Natrium",cat:"alkali",x:1,y:3},
    {z:12,s:"Mg",n:"Magnesium",cat:"alkaline",x:2,y:3},
    {z:13,s:"Al",n:"Aluminium",cat:"post-transition",x:13,y:3},
    {z:14,s:"Si",n:"Silikon",cat:"metalloid",x:14,y:3},
    {z:15,s:"P",n:"Fosfor",cat:"nonmetal",x:15,y:3},
    {z:16,s:"S",n:"Belerang",cat:"nonmetal",x:16,y:3},
    {z:17,s:"Cl",n:"Klor",cat:"halogen",x:17,y:3},
    {z:18,s:"Ar",n:"Argon",cat:"noble-gas",x:18,y:3},

    {z:19,s:"K",n:"Kalium",cat:"alkali",x:1,y:4},
    {z:20,s:"Ca",n:"Kalsium",cat:"alkaline",x:2,y:4},

    {z:21,s:"Sc",n:"Skandium",cat:"transition",x:3,y:4},
    {z:22,s:"Ti",n:"Titanium",cat:"transition",x:4,y:4},
    {z:23,s:"V",n:"Vanadium",cat:"transition",x:5,y:4},
    {z:24,s:"Cr",n:"Kromium",cat:"transition",x:6,y:4},
    {z:25,s:"Mn",n:"Mangan",cat:"transition",x:7,y:4},
    {z:26,s:"Fe",n:"Besi",cat:"transition",x:8,y:4},
    {z:27,s:"Co",n:"Kobalt",cat:"transition",x:9,y:4},
    {z:28,s:"Ni",n:"Nikel",cat:"transition",x:10,y:4},
    {z:29,s:"Cu",n:"Tembaga",cat:"transition",x:11,y:4},
    {z:30,s:"Zn",n:"Seng",cat:"post-transition",x:12,y:4},

    {z:31,s:"Ga",n:"Galium",cat:"post-transition",x:13,y:4},
    {z:32,s:"Ge",n:"Germanium",cat:"metalloid",x:14,y:4},
    {z:33,s:"As",n:"Arsen",cat:"metalloid",x:15,y:4},
    {z:34,s:"Se",n:"Selenium",cat:"nonmetal",x:16,y:4},
    {z:35,s:"Br",n:"Brom",cat:"halogen",x:17,y:4},
    {z:36,s:"Kr",n:"Krypton",cat:"noble-gas",x:18,y:4},

    {z:37,s:"Rb",n:"Rubidium",cat:"alkali",x:1,y:5},
    {z:38,s:"Sr",n:"Stronsium",cat:"alkaline",x:2,y:5},
    {z:39,s:"Y",n:"Yttrium",cat:"transition",x:3,y:5},
    {z:40,s:"Zr",n:"Zirkonium",cat:"transition",x:4,y:5},
    {z:41,s:"Nb",n:"Niobium",cat:"transition",x:5,y:5},
    {z:42,s:"Mo",n:"Molibdenum",cat:"transition",x:6,y:5},
    {z:43,s:"Tc",n:"Teknesium",cat:"transition",x:7,y:5},
    {z:44,s:"Ru",n:"Rutenium",cat:"transition",x:8,y:5},
    {z:45,s:"Rh",n:"Rodium",cat:"transition",x:9,y:5},
    {z:46,s:"Pd",n:"Paladium",cat:"transition",x:10,y:5},
    {z:47,s:"Ag",n:"Perak",cat:"transition",x:11,y:5},
    {z:48,s:"Cd",n:"Kadmium",cat:"post-transition",x:12,y:5},
    {z:49,s:"In",n:"Indium",cat:"post-transition",x:13,y:5},
    {z:50,s:"Sn",n:"Timah",cat:"post-transition",x:14,y:5},
    {z:51,s:"Sb",n:"Antimon",cat:"metalloid",x:15,y:5},
    {z:52,s:"Te",n:"Telurium",cat:"metalloid",x:16,y:5},
    {z:53,s:"I",n:"Iodin",cat:"halogen",x:17,y:5},
    {z:54,s:"Xe",n:"Xenon",cat:"noble-gas",x:18,y:5},

    {z:55,s:"Cs",n:"Sesium",cat:"alkali",x:1,y:6},
    {z:56,s:"Ba",n:"Barium",cat:"alkaline",x:2,y:6},

    //LANtANIDA
    {z:57,s:"La",n:"Lantanum",cat:"transition",x:4,y:8},
    {z:58,s:"Ce",n:"Serium",cat:"transition",x:5,y:8},
    {z:59,s:"Pr",n:"Praseodimium",cat:"transition",x:6,y:8},
    {z:60,s:"Nd",n:"Neodimium",cat:"transition",x:7,y:8},
    {z:61,s:"Pm",n:"Prometium",cat:"transition",x:8,y:8},
    {z:62,s:"Sm",n:"Samarium",cat:"transition",x:9,y:8},
    {z:63,s:"Eu",n:"Europium",cat:"transition",x:10,y:8},
    {z:64,s:"Gd",n:"Gadolinium",cat:"transition",x:11,y:8},
    {z:65,s:"Tb",n:"Terbium",cat:"transition",x:12,y:8},
    {z:66,s:"Dy",n:"Disprosium",cat:"transition",x:13,y:8},
    {z:67,s:"Ho",n:"Holmium",cat:"transition",x:14,y:8},
    {z:68,s:"Er",n:"Erbium",cat:"transition",x:15,y:8},
    {z:69,s:"Tm",n:"Tulium",cat:"transition",x:16,y:8},
    {z:70,s:"Yb",n:"Ytterbium",cat:"transition",x:17,y:8},
    {z:71,s:"Lu",n:"Lutetium",cat:"transition",x:18,y:8},

    //lanjutan baris 6
    {z:72,s:"Hf",n:"Hafnium",cat:"transition",x:4,y:6}, 
    {z:73,s:"Ta",n:"Tantalum",cat:"transition",x:5,y:6},
    {z:74,s:"W",n:"Tungsten",cat:"transition",x:6,y:6},
    {z:75,s:"Re",n:"Renium",cat:"transition",x:7,y:6},
    {z:76,s:"Os",n:"Osmium",cat:"transition",x:8,y:6},
    {z:77,s:"Ir",n:"Iridium",cat:"transition",x:9,y:6},
    {z:78,s:"Pt",n:"Platina",cat:"transition",x:10,y:6},
    {z:79,s:"Au",n:"Emas",cat:"transition",x:11,y:6},
    {z:80,s:"Hg",n:"Merkuri",cat:"post-transition",x:12,y:6},
    {z:81,s:"Tl",n:"Talium",cat:"post-transition",x:13,y:6},
    {z:82,s:"Pb",n:"Timbal",cat:"post-transition",x:14,y:6},
    {z:83,s:"Bi",n:"Bismut",cat:"post-transition",x:15,y:6},
    {z:84,s:"Po",n:"Polonium",cat:"metalloid",x:16,y:6},
    {z:85,s:"At",n:"Astatin",cat:"halogen",x:17,y:6},
    {z:86,s:"Rn",n:"Radon",cat:"noble-gas",x:18,y:6},

    //baris 7
    {z:87,s:"Fr",n:"Fransium",cat:"alkali",x:1,y:7},
    {z:88,s:"Ra",n:"Radium",cat:"alkaline",x:2,y:7},

    //Aktinida
    {z:89,s:"Ac",n:"Aktinium",cat:"transition",x:4,y:9},
    {z:90,s:"Th",n:"Torium",cat:"transition",x:5,y:9},
    {z:91,s:"Pa",n:"Protaktinium",cat:"transition",x:6,y:9},
    {z:92,s:"U",n:"Uranium",cat:"transition",x:7,y:9},
    {z:93,s:"Np",n:"Neptunium",cat:"transition",x:8,y:9},
    {z:94,s:"Pu",n:"Plutonium",cat:"transition",x:9,y:9},
    {z:95,s:"Am",n:"Amerisium",cat:"transition",x:10,y:9},
    {z:96,s:"Cm",n:"Kurium",cat:"transition",x:11,y:9},
    {z:97,s:"Bk",n:"Berkelium",cat:"transition",x:12,y:9},
    {z:98,s:"Cf",n:"Kalifornium",cat:"transition",x:13,y:9},
    {z:99,s:"Es",n:"Einsteinium",cat:"transition",x:14,y:9},
    {z:100,s:"Fm",n:"Fermium",cat:"transition",x:15,y:9},
    {z:101,s:"Md",n:"Mendelevium",cat:"transition",x:16,y:9},
    {z:102,s:"No",n:"Nobelium",cat:"transition",x:17,y:9},
    {z:103,s:"Lr",n:"Lawrensium",cat:"transition",x:18,y:9},

    {z:104,s:"Rf",n:"Rutherfordium",cat:"transition",x:4,y:7},
    {z:105,s:"Db",n:"Dubnium",cat:"transition",x:5,y:7},
    {z:106,s:"Sg",n:"Seaborgium",cat:"transition",x:6,y:7},
    {z:107,s:"Bh",n:"Bohrium",cat:"transition",x:7,y:7},
    {z:108,s:"Hs",n:"Hassium",cat:"transition",x:8,y:7},
    {z:109,s:"Mt",n:"Meitnerium",cat:"transition",x:9,y:7},
    {z:110,s:"Ds",n:"Darmstadtium",cat:"transition",x:10,y:7},
    {z:111,s:"Rg",n:"Roentgenium",cat:"transition",x:11,y:7},
    {z:112,s:"Cn",n:"Copernicium",cat:"transition",x:12,y:7},
    {z:113,s:"Nh",n:"Nihonium",cat:"post-transition",x:13,y:7},
    {z:114,s:"Fl",n:"Flerovium",cat:"post-transition",x:14,y:7},
    {z:115,s:"Mc",n:"Moscovium",cat:"post-transition",x:15,y:7},
    {z:116,s:"Lv",n:"Livermorium",cat:"post-transition",x:16,y:7},
    {z:117,s:"Ts",n:"Tennessine",cat:"halogen",x:17,y:7},
    {z:118,s:"Og",n:"Oganesson",cat:"noble-gas",x:18,y:7}
];

//4. RENDER TABEL PERIODIK

function renderTable() {
    const totalRows = 9;
    const totalCols = 18;

    const map = {};
    elements.forEach(e => map[`${e.x}-${e.y}`] = e);

    for (let y = 1; y <= totalRows; y++) {
        for (let x = 1; x <= totalCols; x++) {

            const cell = document.createElement("div");
            cell.className = "cell";

            const e = map[`${x}-${y}`];

            if (!e) {
                cell.classList.add("empty");
                periodic.appendChild(cell);
                continue;
            }

            const el = document.createElement("div");
            el.className = `element ${e.cat}`;
            el.innerHTML = `
                <div class="atomic-number">${e.z}</div>
                <div class="symbol">${e.s}</div>
            `;

            el.onclick = () => {
                infoText.innerHTML = `
                    <strong>${e.s} — ${e.n}</strong><br>
                    Nomor atom: ${e.z}<br>
                    Kategori: ${e.cat}
                `;
            };

            cell.appendChild(el);
            periodic.appendChild(cell);
        }
    }
}

renderTable();