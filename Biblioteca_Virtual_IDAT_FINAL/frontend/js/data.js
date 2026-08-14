const BOOKS=[
{id:1,titulo:'Clean Code',autor:'Robert C. Martin',categoria:'Programación',isbn:'9780132350884',cover:'img/covers/cleanCode.jpg.webp'},
{id:2,titulo:'JavaScript: The Good Parts',autor:'Douglas Crockford',categoria:'Desarrollo Web',isbn:'9780596517748',cover:'img/covers/JavaScrip.jpg'},
{id:3,titulo:'Design Patterns',autor:'Erich Gamma',categoria:'Programación',isbn:'9780201633610',cover:'img/covers/DesignPatterns.jpg'},
{id:4,titulo:'Artificial Intelligence',autor:'Stuart Russell',categoria:'Inteligencia Artificial',isbn:'9780134610993',cover:'img/covers/ArtidicialIntelligence.Jpg.jpg'},
{id:5,titulo:'Database System Concepts',autor:'Silberschatz',categoria:'Bases de Datos',isbn:'9780073523323',cover:'img/covers/DataBase.jpg'}
];
function seed(){if(!localStorage.getItem('usuarios')) localStorage.setItem('usuarios',JSON.stringify([{id:1,nombre:'Administrador',apellido:'IDAT',correo:'admin@idat.edu.pe',usuario:'admin',password:'admin123',rol:'admin'}]));['reservas','favoritos','guardados','historial'].forEach(k=>{if(!localStorage.getItem(k))localStorage.setItem(k,'[]')})}seed();
function currentUser(){return JSON.parse(localStorage.getItem('usuarioLogueado')||'null')}
function userKey(u){return u?.usuario||''}
function avatarFor(u){if(u?.foto)return u.foto;const initials=((u?.nombre||'U')[0]+(u?.apellido||'')[0]).toUpperCase();const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><rect width='100%' height='100%' rx='80' fill='%2338bdf8'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='62' font-weight='700' fill='white'>${initials}</text></svg>`;return 'data:image/svg+xml;charset=UTF-8,'+svg}
function toast(msg){const el=document.getElementById('toast');if(!el){alert(msg);return}el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
