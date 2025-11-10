// Esperamos a que todo el contenido de la página se cargue 
document.addEventListener('DOMContentLoaded', function() { 
        // 1. Obtenemos una referencia al formulario 
    const formContacto = document.getElementById('formulario-contacto');     
    const btnEnviar = document.getElementById('enviar-btn'); 
 
    // 2. Definimos la función que se ejecutará al enviar el formulario     
    formContacto.addEventListener('submit', function(event) { 
         
        // La instrucción clave: Evita que el formulario se envíe de la manera tradicional         
        // (y que la página se recargue), permitiéndonos manejarlo con JS. 
        event.preventDefault();  
 
        // 3. Simulación de Envío 
        // Deshabilitamos el botón para evitar envíos múltiples         
        btnEnviar.disabled = true; 
        btnEnviar.textContent = 'Enviando...'; 
 
        // 4. Mostramos un mensaje de éxito después de un breve retraso (simulando una operación de red)         
        setTimeout(() => {             
            alert('¡Gracias por contactarnos! Nos alegra saber que estas buscando un lugar acogedor en Moon Latte Niks. ¡Pronto nos pondremos en contacto contigo! ✩₊˚.⋆☾⋆⁺₊★₊˚.⋆✩'); 
             
            // 5. Restablecemos el formulario y el botón             
            formContacto.reset(); // Usa el método nativo reset() para borrar los campos             
            btnEnviar.disabled = false;             
            btnEnviar.textContent = 'Enviar Mensaje'; 
         
        }, 1000); // 1.5 segundos de espera 
    }); 
 
    // NOTA: El botón "Borrar Campos" usa el tipo  <button type="reset">      
    // y no necesita código JavaScript adicional para funcionar. 
}); 
 