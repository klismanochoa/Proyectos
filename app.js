
        
        function filtrarLibros() {
            const terminoBusqueda = document.getElementById('campoBusqueda').value.toLowerCase();
            const libros = document.querySelectorAll('.libro');
            const mensajeSinResultados = document.getElementById('mensajeSinResultados');
            const contadorLibros = document.getElementById('contadorLibros');
            let librosVisibles = 0;
            
            libros.forEach(libro => {
                const titulo = libro.querySelector('.titulo-libro').textContent.toLowerCase();
                const autor = libro.querySelector('.autor-libro').textContent.toLowerCase();
                
                if (titulo.includes(terminoBusqueda) || autor.includes(terminoBusqueda)) {
                    libro.style.display = 'block';
                    librosVisibles++;
                } else {
                    libro.style.display = 'none';
                }
            });
            
           
            if (librosVisibles === 0 && terminoBusqueda !== '') {
                mensajeSinResultados.style.display = 'block';
            } else {
                mensajeSinResultados.style.display = 'none';
            }
            
            
            contadorLibros.textContent = `Mostrando ${librosVisibles} ${librosVisibles === 1 ? 'libro' : 'libros'}`;
        }
        
        document.getElementById('campoBusqueda').addEventListener('input', filtrarLibros);
        
        document.addEventListener('DOMContentLoaded', () => {
            const totalLibros = document.querySelectorAll('.libro').length;
            document.getElementById('contadorLibros').textContent = `Mostrando ${totalLibros} libros`;
        });



