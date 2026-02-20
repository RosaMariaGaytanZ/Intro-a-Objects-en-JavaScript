
class Libro  {
    constructor(titulo, autor, anio, estado){
        this.titulo = titulo;
        this.autor = autor;
        this.anio = anio;
        this.estado = estado;
    }

    describirLibro() {
        return `Libro titulado ${this.titulo}, escrito por ${this.autor}, en el año ${this.anio}, el estado es: ${this.estado}`}
    
}

const Libro01 = new Libro ('El Hobbit', 'J.R.R Tolkien', 1937, 'disponible') 
const Libro02 = new Libro ('El señor de los anillos: comunidad del anillo', 'J.R.R Tolkien', 1954, 'prestado') 

console.log(Libro01)
console.log(Libro01.describirLibro())
console.log(Libro02.describirLibro())

const Libros = {
    titulo: 'El hobbit',
    autor: 'J.R.R Tolkien',
    anio: 1937,
    estado: 'disponible' ,

    capitulos:['Una tertulia inesperada', 'Carnero asado', 'Un breve descanso', 'Sobre la colina y bajo la colina', 'Acertijos en las tinieblas'],

    describirLibro() {
        console.log( `Libro titulado ${this.titulo}, escrito por ${this.autor}, en el año ${this.anio}, el estado es: ${this.estado}`)
    },

    mostrarCapitulos(){
        this.capitulos.forEach((capitulos,i) => {
            console.log(`${i+1}-${capitulos}`)
        });
    },

    AgregarCapitulo(Capitulo){
        this.capitulos.push(Capitulo);
        console.log(`capitulo agregado: ${Capitulo}` )
    },   

    EliminarCapitulo(capitulo){
        this.capitulos = this.capitulos.filter(cap => cap !== capitulo);
        console.log(`intentanto eliminar: ${capitulo}...`);
    }
}

Libros.describirLibro(Libros)
Libros.mostrarCapitulos(Libros)
Libros.AgregarCapitulo('De la sartén al fuego')
Libros.mostrarCapitulos(Libros)
console.log('-----------')
Libros.EliminarCapitulo('Un breve descanso')
Libros.mostrarCapitulos(Libros)