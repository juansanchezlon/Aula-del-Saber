// JavaScript para manejar la navegación entre pantallas y simular la API

// Contenedor de datos de cursos (necesario para la búsqueda y detalle)
const allCourses = [
    { 
        id: "htmlcss", 
        title: "Curso: HTML y CSS", 
        description: "Dominio básico para la creación de interfaces web.", 
        image: "img/Html.jpg", 
        keywords: ["html", "css", "web", "frontend"] 
    },
    { 
        id: "JavaScript", 
        title: "Curso: JavaScript Avanzado", 
        description: "Interactividad y desarrollo de aplicaciones web dinámicas.", 
        image: "img/Javas.jpg", 
        keywords: ["javascript", "js", "avanzado", "web"] 
    },
    { 
        id: "Python", 
        title: "Curso: Phyton para Principiantes", 
        description: "Aprende a programar en Phyton de una manera basica y sencilla.", 
        image: "img/Phyton.jpg", 
        keywords: ["python", "phyton", "programación", "principiantes"] 
    },
    { 
        id: "java", 
        title: "Curso: Java", 
        description: "Diseñado para dominar con facilidad la POO.", 
        image: "img/java.jpg", 
        keywords: ["java", "poo", "orientada a objetos"] 
    }
];

const cursosDisponibles = allCourses.map(c => c.title);
let contenidoOriginalMisCursos = ''; // Variable para almacenar el HTML original

document.addEventListener('DOMContentLoaded', () => {
    // 1. Guardar el contenido original de "Mis Cursos"
    const misCursosSection = document.getElementById('mis-cursos');
    if (misCursosSection) {
        contenidoOriginalMisCursos = misCursosSection.innerHTML;
    }
    
    // 2. Manejo de navegación
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const screenId = link.getAttribute('data-screen');
            showScreen(screenId);
        });
    });

    // 3. Manejo de sugerencias de búsqueda
    document.getElementById("search-input").addEventListener("input", function() {
        const texto = this.value.toLowerCase();
        const sugerenciasDiv = document.getElementById("suggestions");
        sugerenciasDiv.innerHTML = "";
    
        if (texto === "") return;
    
        const filtrados = cursosDisponibles.filter(curso =>
            curso.toLowerCase().includes(texto)
        );
    
        filtrados.forEach(curso => {
            const item = document.createElement("div");
            item.classList.add("suggestion-item");
            item.textContent = curso;
    
            item.addEventListener("click", () => {
                document.getElementById("search-input").value = curso;
                sugerenciasDiv.innerHTML = "";
                buscarCurso(); // Llama a buscarCurso cuando se selecciona una sugerencia
            });
    
            sugerenciasDiv.appendChild(item);
        });
    });
});

function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

/**
 * Función que genera el HTML para una tarjeta de curso individual.
 */
function generateCourseCardHTML(course) {
    return `
        <div class="card course-item" data-course-id="${course.id}">
            <img src="${course.image}" alt="Logo de ${course.title}" width="100">
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <button class="btn-practice" onclick="ComenzarCurso('${course.id}')">Comenzar</button>
        </div>
    `;
}

/**
 * Lógica de búsqueda: Muestra solo el curso encontrado en la sección de búsqueda.
 */
function buscarCurso() {
    const searchTerm = document.getElementById("search-input").value.toLowerCase().trim();
    const resultadosContainer = document.getElementById("resultados-busqueda");
    resultadosContainer.innerHTML = ''; // Limpia resultados anteriores

    if (searchTerm.length === 0) {
        resultadosContainer.innerHTML = '<p class="card" style="grid-column: 1 / -1; text-align: center;">Por favor, introduce un término de búsqueda.</p>';
        return;
    }

    // Busca el curso por título o por palabras clave
    const foundCourse = allCourses.find(course => 
        course.title.toLowerCase().includes(searchTerm) || 
        course.keywords.some(keyword => keyword.includes(searchTerm))
    );

    if (foundCourse) {
        // Si se encuentra, genera el HTML de la tarjeta y la inserta
        const courseHTML = generateCourseCardHTML(foundCourse);
        resultadosContainer.innerHTML = courseHTML;
    } else {
        // Si no se encuentra, muestra un mensaje
        resultadosContainer.innerHTML = '<p class="card" style="grid-column: 1 / -1; text-align: center;">Curso no encontrado. Intenta con "HTML", "Python" o "Java".</p>';
    }
    
    // Opcional: Asegura que la pantalla de búsqueda esté activa
    showScreen('buscar'); 
    return false; // Evita que el formulario se envíe (si no se hizo con event.preventDefault())
}


/**
 * 1. Muestra el contenido detallado de un curso dentro de la sección "Mis Cursos".
 */
function ComenzarCurso(cursoId) {
    const misCursosSection = document.getElementById('mis-cursos');
    const contenidoDetallado = generarContenidoCurso(cursoId);
    
    misCursosSection.innerHTML = `
        <button class="btn-volver" onclick="volverAMisCursos()">← Volver a Mis Cursos</button>
        ${contenidoDetallado}
    `;
    
    showScreen('mis-cursos'); 
}


/**
 * 2. Función para generar el HTML detallado del curso.
 */
function generarContenidoCurso(cursoId) {
    // APLICAR ARREGLO AQUÍ: Normalizar el ID a minúsculas para asegurar la coincidencia.
    const idNormalizado = cursoId.toLowerCase(); 
    
    let titulo = '';
    let contenido = '';
    
    switch (idNormalizado) { // Usar el ID normalizado
        case 'htmlcss':
            titulo = 'Curso: HTML y CSS - Diseño Web Fundamental';
            contenido = `
                <div class="card bg-white p-6 rounded-xl shadow-lg mb-6 border-t-4 border-blue-500">
                    <h2 class="text-3xl font-bold text-gray-800 mb-4">Módulos y Lecciones</h2>
                    <p class="text-gray-600 leading-relaxed">Este curso te llevará del concepto básico de etiquetas y selectores hasta la maquetación responsiva, permitiéndote construir la base de cualquier sitio web profesional.</p>
                </div>

                <div class="card bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 class="text-2xl font-semibold text-blue-600 mb-4">¿Cómo se utilizan HTML y CSS?</h3>
                    <p class="text-gray-700 mb-3">
                        <strong>HTML</strong> y <strong>CSS</strong> se utilizan juntos para crear páginas web: HTML se usa para crear la <strong>estructura y el contenido</strong> (como textos, enlaces y tablas), mientras que CSS se usa para dar <strong>estilo</strong> a esos elementos y controlar su apariencia visual (como colores, fuentes y diseños).
                    </p>
                    <p class="text-sm italic text-gray-500 mt-2">
                        <strong>Concepto Clave:</strong> Para usarlos, se crea un archivo HTML con la estructura y luego se enlaza a un archivo CSS (o se inserta directamente en el HTML) para aplicarle el diseño.
                    </p>
                </div>

                <div class="card bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 class="text-2xl font-semibold text-gray-800 mb-6">Estructura y Estilo:</h3>
                    <img src="img/Html_Leccion.jpg" alt="Html_Leccion" style="width: 250px; height: auto; float: Right; margin: 0 10px 10px 0; border-radius: 10%">
                    <div class="mb-8 border-b pb-8">
                        <h4 class="text-xl font-bold text-indigo-700 border-b pb-2 mb-4">1. HTML: Estructura y Contenido </h4>
                        <ul class="list-disc ml-6 space-y-2 text-gray-700 mb-4">
                            <li><strong>Función:</strong> Define el contenido de una página web. Piensa en él como los cimientos y la estructura de una casa.</li>
                            <li><strong>Uso:</strong> Se utilizan etiquetas para marcar y organizar el contenido.</li>
                        </ul>
                        <div class="mt-6 overflow-x-auto">
                            <table class="min-w-full text-sm text-left border-collapse rounded-lg overflow-hidden shadow-inner">
                                <thead>
                                    <tr class="bg-indigo-600 text-white uppercase text-xs"> 
                                        <th class="p-3 border-b-2 border-indigo-700">Etiqueta</th>
                                        <th class="p-3 border-b-2 border-indigo-700">Función</th>
                                        <th class="p-3 border-b-2 border-indigo-700 hidden sm:table-cell">Ejemplo de Uso</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-100">
                                    <tr class="bg-white hover:bg-indigo-50"> 
                                        <td class="p-3 font-mono text-gray-800">&lt;!DOCTYPE html&gt;</td>
                                        <td class="p-3 text-gray-600">Define el tipo de documento.</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell"></td>
                                    </tr>
                                    <tr class="bg-white hover:bg-indigo-50">
                                        <td class="p-3 font-mono text-gray-800">&lt;html&gt;</td>
                                        <td class="p-3 text-gray-600">Elemento raíz de la página.</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell"></td>
                                    </tr>
                                    <tr class="bg-white hover:bg-indigo-50">
                                        <td class="p-3 font-mono text-gray-800">&lt;body&gt;</td>
                                        <td class="p-3 text-gray-600">Contenido visible de la página.</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell"></td>
                                    </tr>
                                    <tr class="bg-white hover:bg-indigo-50">
                                        <td class="p-3 font-mono text-gray-800">&lt;h1&gt; a &lt;h6&gt;</td>
                                        <td class="p-3 text-gray-600">Encabezados (títulos).</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell">&lt;h1&gt;Título Principal&lt;/h1&gt;</td>
                                    </tr>
                                    <tr class="bg-white hover:bg-indigo-50">
                                        <td class="p-3 font-mono text-gray-800">&lt;p&gt;</td>
                                        <td class="p-3 text-gray-600">Párrafo de texto.</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell">&lt;p&gt;Este es un párrafo.&lt;/p&gt;</td>
                                    </tr>
                                    <tr class="bg-white hover:bg-indigo-50">
                                        <td class="p-3 font-mono text-gray-800">&lt;a&gt;</td>
                                        <td class="p-3 text-gray-600">Enlace o hipervínculo.</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell">&lt;a href="otra-pagina.html"&gt;Ir&lt;/a&gt;</td>
                                    </tr>
                                    <tr class="bg-white hover:bg-indigo-50">
                                        <td class="p-3 font-mono text-gray-800">&lt;img&gt;</td>
                                        <td class="p-3 text-gray-600">Inserta una imagen.</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell">&lt;img src="imagen.jpg"&gt;</td>
                                    </tr>
                                    <tr class="bg-white hover:bg-indigo-50">
                                        <td class="p-3 font-mono text-gray-800">&lt;div&gt;</td>
                                        <td class="p-3 text-gray-600">Contenedor genérico.</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell"></td>
                                    </tr>
                                    <tr class="bg-white hover:bg-indigo-50">
                                        <td class="p-3 font-mono text-gray-800">&lt;ul&gt; y &lt;li&gt;</td>
                                        <td class="p-3 text-gray-600">Lista desordenada.</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell">&lt;ul&gt;&lt;li&gt;Elemento&lt;/li&gt;&lt;/ul&gt;</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    
                    <div class="mb-4 mt-8">
                        <h4 class="text-xl font-bold text-pink-700 border-b pb-2 mb-4">2. CSS: Conceptos Avanzados y Fundamentales </h4>
                        
                        <p class="text-gray-700 mb-6">
                            CSS es mucho más que solo colores y fuentes. Es el motor que controla el <strong>diseño</strong>, la <strong>posición</strong> y la <strong>respuesta</strong> de tu web.
                        </p>
                        
                        <h5 class="text-lg font-semibold text-pink-600 mb-3">2.1. Selectores CSS: Apuntando a Elementos Específicos</h5>
                        <div class="mt-4 overflow-x-auto mb-8">
                            <table class="min-w-full text-sm text-left border-collapse rounded-lg overflow-hidden shadow-inner">
                                <thead>
                                    <tr class="bg-pink-600 text-white uppercase text-xs"> 
                                        <th class="p-3 border-b-2 border-pink-700">Tipo de Selector</th>
                                        <th class="p-3 border-b-2 border-pink-700">Descripción</th>
                                        <th class="p-3 border-b-2 border-pink-700 hidden sm:table-cell">Ejemplo de Sintaxis CSS</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-100">
                                    <tr class="bg-white hover:bg-pink-50"> 
                                        <td class="p-3 font-semibold text-gray-800">Elemento</td>
                                        <td class="p-3 text-gray-600">Selecciona todas las etiquetas de ese tipo (ej: todos los párrafos).</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell">p { /* estilos */ }</td>
                                    </tr>
                                    <tr class="bg-white hover:bg-pink-50">
                                        <td class="p-3 font-semibold text-gray-800">Clase</td>
                                        <td class="p-3 text-gray-600">Selecciona elementos que tienen un atributo <code class="text-xs">class</code> específico. (Más usado).</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell">.card { /* estilos */ }</td>
                                    </tr>
                                    <tr class="bg-white hover:bg-pink-50">
                                        <td class="p-3 font-semibold text-gray-800">ID</td>
                                        <td class="p-3 text-gray-600">Selecciona un único elemento con un atributo <code class="text-xs">id</code> específico. (Único por página)</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell">#logo { /* estilos */ }</td>
                                    </tr>
                                    <tr class="bg-white hover:bg-pink-50">
                                        <td class="p-3 font-semibold text-gray-800">Descendiente</td>
                                        <td class="p-3 text-gray-600">Selecciona un elemento dentro de otro (ej: un párrafo dentro de un div).</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell">div p { /* estilos */ }</td>
                                    </tr>
                                    <tr class="bg-white hover:bg-pink-50">
                                        <td class="p-3 font-semibold text-gray-800">Atributo</td>
                                        <td class="p-3 text-gray-600">Selecciona elementos basados en la existencia o valor de un atributo.</td>
                                        <td class="p-3 font-mono text-gray-600 hidden sm:table-cell">input[type="submit"] { / estilos / }</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p class="text-xs italic text-gray-500 mt-2">
                                Nota: En el código de este curso, se utiliza un framework (Tailwind CSS) que aplica estilos a través de <code class="text-xs">clases</code> de utilidad predefinidas.
                            </p>
                        </div>
                    </div>
                </div>
            `;
            break;

        case 'java':
            // ----------------------------------------------------
            // CURSO: JAVA
            // ----------------------------------------------------
            titulo = 'Curso: Java - Programación Orientada a Objetos y Enterprise';
            contenido = `
                <div class="bg-white p-6 rounded-xl shadow-lg mb-6 border-t-4 border-red-600">
                    <h2 class="text-3xl font-bold text-gray-800 mb-4">Información Esencial de Java</h2>
                    <p class="text-gray-600 leading-relaxed">Dominando los pilares de la Programación Orientada a Objetos: clases, objetos, herencia, polimorfismo, y el funcionamiento de la JVM.</p>
                </div>
                
                <div class="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 class="text-2xl font-semibold text-red-600 mb-4">¿Qué es y para qué se usa?</h3>
                    <p class="text-gray-700 mb-3">
                    
                        <strong>Java</strong> es un lenguaje de programación de **alto nivel, orientado a objetos** y una plataforma informática desarrollada originalmente por Sun Microsystems (adquirida por Oracle). Se caracteriza por su velocidad, seguridad y confiabilidad.
                    </p>
                    <h4 class="text-xl font-bold text-red-700 mt-4 mb-2">🔑 El Principio Central: WORA (Write Once, Run Anywhere)</h4>
                    <img src="img/Wora.jpg" alt="Wora" style="width: 150px; height: auto; float: left; margin: 0 20px 20px 0; border-radius: 10% ;"
                    <p class="text-gray-700 mb-4">
                        Esta filosofía clave se logra gracias a la **Máquina Virtual de Java (JVM)**. Cuando compilas un programa, este se convierte en **bytecode**, que puede ser ejecutado por cualquier sistema operativo que tenga instalada la JVM (Windows, Linux, macOS), sin necesidad de recompilar el código fuente.
                    </p>
                    
                    <h4 class="text-xl font-bold text-red-700 mt-4 mb-3">🛠️ Características Clave</h4>
                    
                    <ul class="list-disc ml-6 space-y-2 text-gray-700">
                        <li><strong>Orientado a Objetos (POO):</strong> Todo se maneja mediante clases y objetos, facilitando la modularidad y la reutilización de código.</li>
                        <li><strong>Tipado Estático:</strong> Las variables deben ser declaradas con un tipo específico (<code class="text-xs">int</code>, <code class="text-xs">String</code>, etc.) para detectar errores en compilación.</li>
                        <li><strong>Robusto y Seguro:</strong> Implementa un estricto control de tipos y un sistema de manejo de excepciones.</li>
                        <li><strong>Multihilo:</strong> Permite ejecutar múltiples tareas de manera concurrente, esencial para aplicaciones de alto rendimiento.</li>
                    </ul>
                </div>

                <div class="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 class="text-2xl font-semibold text-red-600 mb-4">🚀 Usos Comunes de Java</h3>
                    <img src="img/Java_2.jpg" alt="Java_2" style="width: 350px; height: auto; float: Right; margin: 0 20px 20px 0; border-radius: 10% ;"
                    <ul class="list-disc ml-6 space-y-2 text-gray-700">
                        <li><strong>Aplicaciones Empresariales (Enterprise):</strong> Es el pilar de muchos sistemas grandes y complejos (sistemas bancarios, trading) con frameworks como **Spring**.</li>
                        <li><strong>Desarrollo Móvil:</strong> Fundamental para el desarrollo **nativo de Android**.</li>
                        <li><strong>Big Data:</strong> Utilizado en el ecosistema de Big Data para motores de procesamiento de datos en tiempo real (**Hadoop**).</li>
                        <li><strong>Computación en la Nube:</strong> Ideal para aplicaciones descentralizadas y portables.</li>
                        <li><strong>Software de Escritorio:</strong> Se utiliza para crear aplicaciones de escritorio.</li>
                    </ul>
                </div>

                <div class="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 class="text-2xl font-semibold text-red-600 mb-4">📚 Ejemplos de Código Java</h3>
    
                    <h4 class="text-xl font-bold text-red-700 mt-4 mb-2">Ejemplo 1: Programa Básico "Hola Mundo"</h4>
                    <pre class="bg-gray-800 text-white p-4 rounded-md text-sm mb-4 overflow-x-auto"><code>
public class HolaJava {
    public static void main(String[] args) {
        String mensaje = "Hola, soy Java. ¡Bienvenido!";
        System.out.println(mensaje);
    }
}
                    </code></pre>
                    <p class="text-gray-600 italic text-sm mb-6">Este es el programa más simple. Muestra la estructura básica de una clase en Java y cómo se usa el método <code class="text-xs">main</code> como punto de entrada.</p>

                    <h4 class="text-xl font-bold text-red-700 mt-4 mb-2">Ejemplo 2: Programación Orientada a Objetos (POO)</h4>
                     <img src="img/Java_1.jpg" alt="Java_1" style="width: 450px; height: auto; float: Left; margin: 0 20px 20px 0; border-radius: 10% ;"
                    <p class="text-gray-600 mb-2">Este ejemplo ilustra los conceptos de **Clase**, **Objeto** y **Método** al crear un objeto llamado <code class="text-xs">miPerro</code> a partir de la clase <code class="text-xs">Perro</code>.</p>
                    
                    <h5 class="text-lg font-semibold text-red-600 mt-4 mb-2">2.1. Definición de la Clase (<code class="text-xs">Perro.java</code>)</h5>
                    <pre class="bg-gray-800 text-white p-4 rounded-md text-sm mb-4 overflow-x-auto"><code>
public class Perro {
    String nombre;
    String raza;

    public Perro(String nombreInicial, String razaInicial) {
        this.nombre = nombreInicial;
        this.raza = razaInicial;
    }

    public void ladrar() {
        System.out.println(this.nombre + " dice: ¡Guau guau!");
    }
    
    public String obtenerDescripcion() {
        return "Soy un perro llamado " + nombre + " y mi raza es " + raza + ".";
    }
}
                    </code></pre>

                    <h5 class="text-lg font-semibold text-red-600 mt-4 mb-2">2.2. Uso y Creación del Objeto (<code class="text-xs">Main.java</code>)</h5>
                    <pre class="bg-gray-800 text-white p-4 rounded-md text-sm mb-6 overflow-x-auto"><code>
public class Main {
    public static void main(String[] args) {
        Perro miPerro = new Perro("Fido", "Labrador");
        System.out.println("El perro es: " + miPerro.nombre); 
        miPerro.ladrar();
        System.out.println(miPerro.obtenerDescripcion());
        
        Perro otroPerro = new Perro("Max", "Pastor Alemán");
        otroPerro.ladrar(); 
    }
}
                    </code></pre>
                </div>
                
            `;
            break;

        case 'python': 
            // ----------------------------------------------------
            // CURSO: PYTHON
            // ----------------------------------------------------
            titulo = 'Curso: Python - Fundamentos y Automatización';
            contenido = `
                <div class="bg-white p-6 rounded-xl shadow-lg mb-6 border-t-4 border-teal-500">
                    <h2 class="text-3xl font-bold text-gray-800 mb-4">Información Esencial de Python</h2>
                    <p class="text-gray-600 leading-relaxed">
                        <strong>Python</strong> es un lenguaje de programación de alto nivel, interpretado y de propósito general. Fue creado por Guido van Rossum y se lanzó por primera vez en 1991.
                    </p>
                </div>
                
                <div class="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 class="text-2xl font-semibold text-teal-600 mb-4">🌟 Características Clave</h3>
                    <img src="img/Phyton_1.jpg" alt="Phyton_1" style="width: 200px; height: auto; float: left; margin: 0 20px 20px 0; border-radius: 10% ;"
                    <ul class="list-disc ml-6 space-y-3 text-gray-700 mb-6">
                        <li><strong>Legibilidad y Simplicidad:</strong> Su diseño enfatiza la legibilidad del código. Utiliza una sintaxis muy clara, parecida al inglés, lo que lo hace ideal para principiantes.</li>
                        <li><strong>Lenguaje Interpretado:</strong> El código se ejecuta directamente sin necesidad de ser compilado, lo que facilita la depuración y el desarrollo rápido.</li>
                        <li><strong>Tipado Dinámico:</strong> No es necesario declarar el tipo de una variable antes de usarla. El tipo se determina en tiempo de ejecución. 
                            <span class="block text-sm italic text-gray-500 mt-1">Ejemplo: <code class="text-xs">edad = 30</code> (Python sabe que es un entero).</span>
                        </li>
                        <li><strong>Orientación a Objetos (POO):</strong> Soporta completamente el paradigma de programación orientada a objetos.</li>
                        <li><strong>Concepto Clave:</strong> La <strong class="text-red-500">indentación</strong> (espacios en blanco) es obligatoria y define los bloques de código.</li>
                    </ul>
                </div>

                <div class="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 class="text-2xl font-semibold text-teal-600 mb-4">🛠️ ¿Para Qué se Utiliza Python?</h3>
                    <img src="img/Phyton_2.jpg" alt="Phyton_"2" style="width: 380px; height: auto; float: right; margin: 0 20px 20px 0; border-radius: 10% ;"
                    <p class="text-gray-700 mb-4">La versatilidad de Python le permite ser usado en casi cualquier campo tecnológico:</p>
                    
                    <h4 class="text-xl font-bold text-teal-700 mt-4 mb-2">1. Desarrollo Web (Backend)</h4>
                    <ul class="list-disc ml-6 space-y-2 text-gray-700">
                        <li><strong>Django:</strong> Un framework robusto y completo.</li>
                        <li><strong>Flask:</strong> Un micro-framework ligero y minimalista, ideal para proyectos más pequeños o APIs.</li>
                    </ul>

                    <h4 class="text-xl font-bold text-teal-700 mt-4 mb-2">2. Ciencia de Datos y Machine Learning (ML)</h4>
                    <p class="text-gray-700 mb-2">Es la columna vertebral del mundo de la ciencia de datos debido a su rica colección de bibliotecas:</p>
                    <ul class="list-disc ml-6 space-y-2 text-gray-700">
                        <li><strong>Pandas:</strong> Para manipulación y análisis de datos estructurados.</li>
                        <li><strong>NumPy:</strong> Para cálculos numéricos y manejo de matrices grandes.</li>
                        <li><strong>TensorFlow y PyTorch:</strong> Para desarrollo de modelos de Inteligencia Artificial (IA).</li>
                    </ul>

                    <h4 class="text-xl font-bold text-teal-700 mt-4 mb-2">3. Automatización de Tareas (Scripting)</h4>
                    <p class="text-gray-700">Python es excelente para escribir scripts que automatizan tareas repetitivas (Procesar archivos, Raspado web, Gestión de sistemas).</p>
                </div>
                
                <div class="bg-white p-6 rounded-xl shadow-lg mb-6">
                    <h3 class="text-2xl font-semibold text-teal-600 mb-4">📚 Ejemplos de Código Python</h3>
                    <img src="img/Phyton_3.jpg" alt="Phyton_"3" style="width: 380px; height: auto; float: left; margin: 0 20px 20px 0; border-radius: 10% ;"
                    <h4 class="text-xl font-bold text-teal-700 mt-4 mb-2">Ejemplo 1: Sintaxis Básica y Tipado Dinámico</h4>
                    <pre class="bg-gray-800 text-white p-4 rounded-md text-sm mb-4 overflow-x-auto"><code>
# Asignación de variables sin declarar el tipo
nombre = "Alice" 
edad = 25 

# Bloque de código con indentación obligatoria
if edad >= 18:
    print(f"{nombre} es mayor de edad.") # f-string para formateo
else:
    print(f"{nombre} es menor de edad.")
                    </code></pre>

                    <h4 class="text-xl font-bold text-teal-700 mt-4 mb-2">Ejemplo 2: Listas y Bucles (Colecciones)</h4>
                    <pre class="bg-gray-800 text-white p-4 rounded-md text-sm mb-6 overflow-x-auto"><code>
# Lista (similar a un array)
frutas = ["manzana", "banana", "cereza"]

print("Mis frutas favoritas:")

# Bucle for simple
for fruta in frutas:
    print(f"- {fruta.capitalize()}")

# Output:
# Mis frutas favoritas:
# - Manzana
# - Banana
# - Cereza
                    </code></pre>
                </div>

            `;
            break;
            
        case 'javascript': 
        case 'javascript avanzado': 
            titulo = 'Curso: JavaScript Avanzado';
            contenido = `
                <div class="card curso-detalle">
                    <img src="img/Javas.jpg" alt="Logo de JavaScript" style="width: 100px; height: auto; float: right; margin: 0 0 15px 15px; border-radius: 10px;">
                    
                    <h2>🚀 Introducción a JavaScript (JS)</h2>
                    <p>JavaScript (JS) es el motor de la web. Permite crear **interactividad compleja**, manipular la estructura de la página (DOM) y comunicarse con servidores. Es un lenguaje esencial para cualquier desarrollador **Frontend** o **Full Stack**.</p>
                    
                    <h3 style="color: var(--primary-color);">1. Variables y Ámbito (Scope)</h3>
                    <p>En JS moderno se utiliza <code>let</code> para variables que pueden reasignarse y <code>const</code> para valores constantes. Ambos ofrecen **ámbito de bloque** (block scope), mucho más seguro que el antiguo <code>var</code>.</p>
                    
                    <h4 class="text-teal-700 mt-4 mb-2">Ejemplo 1: Declaraciones</h4>
                    <img src="img/De_Java.webp" alt="Icono de Variables JavaScript" style="width: 300px; height: auto; float: left; margin: 0 10px 10px 0; border-radius: 10%">
                    <pre class="bg-gray-800 text-white p-4 rounded-md text-sm mb-6 overflow-x-auto"><code>
// Valor constante que no puede cambiar
const MAX_INTENTOS = 3;

// Valor que puede reasignarse
let nombreUsuario = "invitado";
if (MAX_INTENTOS > 0) {
    nombreUsuario = "administrador"; // Reasignación permitida con let
}

// MAX_INTENTOS = 4; // Esto causaría un error (TypeError)
console.log(nombreUsuario); // Salida: administrador
                    </code></pre>

                    <h3 style="color: var(--primary-color);">2. Manipulación del DOM</h3>
                    <img src="img/Dom.webp" alt="Icono de Manipulación del DOM" style="width: 200px; height: auto; float: right; margin: 0 10px 10px 0; border-radius: 10%">
                    <p>El **DOM (Document Object Model)** es la representación en memoria de tu página HTML. JavaScript lo utiliza para leer, crear, modificar o eliminar elementos dinámicamente. Es la clave de la interactividad.</p>

                    <h4 class="text-teal-700 mt-4 mb-2">Ejemplo 2: Cambiar Contenido y Estilo</h4>
                    <pre class="bg-gray-800 text-white p-4 rounded-md text-sm mb-6 overflow-x-auto"><code>
// 1. Obtener un elemento HTML
const boton = document.getElementById('miBoton');

// 2. Agregar un "escuchador" de eventos
boton.addEventListener('click', () => {
    // 3. Modificar el texto y agregar una clase CSS
    document.getElementById('inicio').textContent = "¡Cambiado por Click!";
    boton.classList.add("btn-secondary");
});
                    </code></pre>
                    
                    <h3 style="color: var(--primary-color);">3. Asincronía y Promesas (Promises)</h3>
                    <img src="img/Fetch.jpg" alt="Fetch" style="width: 200px; height: auto; float: left; margin: 0 10px 10px 0; border-radius: 10%">
                    <p>JavaScript es **Single-threaded**, lo que significa que solo hace una cosa a la vez. La **Asincronía** es un mecanismo para manejar tareas que tardan (como llamadas a APIs o carga de archivos) sin congelar la interfaz. Las **Promesas** y <code>async/await</code> son las herramientas modernas para esto.</p>
                    <h4 class="text-teal-700 mt-4 mb-2">Ejemplo 3: Uso de Fetch y Async/Await</h4>
                    <pre class="bg-gray-800 text-white p-4 rounded-md text-sm mb-6 overflow-x-auto"><code>
// Usando async y await para simplificar el manejo de Promesas
async function obtenerDatos() {
    try {
        // 'await' pausa la función hasta que la promesa de 'fetch' se resuelva
        const respuesta = await fetch('https://api.ejemplo.com/datos'); 
        
        // 'await' pausa hasta que el JSON se resuelva
        const datos = await respuesta.json(); 
        
        console.log("Datos cargados:", datos);
    } catch (error) {
        console.error("Hubo un error al obtener los datos:", error);
    }
}

obtenerDatos();
                    </code></pre>
                </div>
            `;
            break;

        default:
            titulo = 'Curso Desconocido';
            contenido = '<div class="card curso-detalle"><p>El contenido de este curso no está disponible.</p></div>';
    }

    
    return `
        <h1>${titulo}</h1>
        ${contenido}
    `;
}
/**
 * 3. Función para restaurar la vista original de "Mis Cursos".
 */
function volverAMisCursos() {
    const misCursosSection = document.getElementById('mis-cursos');
    // Restaurar el contenido que guardamos al inicio
    misCursosSection.innerHTML = contenidoOriginalMisCursos; 
    showScreen('mis-cursos');
}

