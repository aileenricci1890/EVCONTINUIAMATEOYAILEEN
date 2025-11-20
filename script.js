// Esperar a que el documento esté listo
$(document).ready(function() {
    
    // ==========================================
    // MENÚ HAMBURGUESA - NAVEGACIÓN RESPONSIVA
    // ==========================================
    $('#hamburger').click(function() {
        $(this).toggleClass('active');
        $('#navLinks').toggleClass('active');
        
        // Animar las barras del hamburguesa
        $(this).find('span').eq(0).toggleClass('rotate-45');
        $(this).find('span').eq(1).toggleClass('opacity-0');
        $(this).find('span').eq(2).toggleClass('rotate-minus-45');
    });

    // Cerrar menú al hacer clic en un enlace
    $('.nav-links a').click(function() {
        $('#navLinks').removeClass('active');
        $('#hamburger').removeClass('active');
    });

    
    // ==========================================
    // BOTÓN EXPLORAR EN HERO
    // ==========================================
    $('#exploreBtn').click(function() {
        $('html, body').animate({
            scrollTop: $('.features').offset().top - 80
        }, 1000);
    });

    
    // ==========================================
    // GALERÍA DE IMÁGENES INTERACTIVA CON JQUERY
    // ==========================================
    
    // Abrir modal al hacer clic en imagen
    $('.gallery-item').click(function() {
        var imgSrc = $(this).find('img').attr('src');
        var imgAlt = $(this).find('img').attr('alt');
        
        // Cambiar tamaño de imagen para modal (imagen más grande)
        var largeImgSrc = imgSrc.replace('w=400&h=400', 'w=1200&h=1200');
        
        $('#modalImg').attr('src', largeImgSrc);
        $('#caption').text(imgAlt);
        $('#galleryModal').fadeIn(300);
        
        // Prevenir scroll del body cuando modal está abierto
        $('body').css('overflow', 'hidden');
    });

    // Cerrar modal al hacer clic en la X
    $('.modal-close').click(function() {
        $('#galleryModal').fadeOut(300);
        $('body').css('overflow', 'auto');
    });

    // Cerrar modal al hacer clic fuera de la imagen
    $('#galleryModal').click(function(e) {
        if (e.target.id === 'galleryModal') {
            $(this).fadeOut(300);
            $('body').css('overflow', 'auto');
        }
    });

    // Cerrar modal con tecla ESC
    $(document).keyup(function(e) {
        if (e.key === "Escape") {
            $('#galleryModal').fadeOut(300);
            $('body').css('overflow', 'auto');
        }
    });

    
    // ==========================================
    // ANIMACIÓN DE SCROLL PARA ELEMENTOS
    // ==========================================
    $(window).scroll(function() {
        var scroll = $(window).scrollTop();
        
        // Efecto parallax en hero
        $('.hero-content').css({
            'transform': 'translateY(' + (scroll * 0.5) + 'px)',
            'opacity': 1 - (scroll / 500)
        });

        // Animación de cards al hacer scroll
        $('.feature-card, .ingredient-card, .enjoy-card').each(function() {
            var elementTop = $(this).offset().top;
            var windowBottom = $(window).scrollTop() + $(window).height();
            
            if (windowBottom > elementTop + 100) {
                $(this).addClass('fade-in-visible');
            }
        });
    });

    
    // ==========================================
    // FAQ ACCORDION (EXPANDIR/COLAPSAR)
    // ==========================================
    $('.faq-question').click(function() {
        var faqItem = $(this).parent();
        
        // Cerrar otros FAQs abiertos
        $('.faq-item').not(faqItem).removeClass('active');
        
        // Toggle del FAQ actual
        faqItem.toggleClass('active');
        
        // Animación suave
        if (faqItem.hasClass('active')) {
            faqItem.find('.faq-answer').slideDown(300);
        } else {
            faqItem.find('.faq-answer').slideUp(300);
        }
    });

    
    // ==========================================
    // VALIDACIÓN DEL FORMULARIO CON JQUERY
    // ==========================================
    
    $('#contactForm').on('submit', function(e) {
        e.preventDefault(); // Prevenir envío normal del formulario
        
        // Limpiar mensajes de error previos
        $('.error-message').text('');
        $('input, select, textarea').removeClass('error');
        
        // Variable para controlar si el formulario es válido
        var isValid = true;
        
        // ===== VALIDAR NOMBRE =====
        var name = $('#name').val().trim();
        if (name === '') {
            $('#nameError').text('El nombre es obligatorio');
            $('#name').addClass('error');
            isValid = false;
        } else if (name.length < 3) {
            $('#nameError').text('El nombre debe tener al menos 3 caracteres');
            $('#name').addClass('error');
            isValid = false;
        } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(name)) {
            $('#nameError').text('El nombre solo puede contener letras');
            $('#name').addClass('error');
            isValid = false;
        }
        
        // ===== VALIDAR EMAIL =====
        var email = $('#email').val().trim();
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email === '') {
            $('#emailError').text('El email es obligatorio');
            $('#email').addClass('error');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            $('#emailError').text('Por favor ingresa un email válido (ejemplo@correo.com)');
            $('#email').addClass('error');
            isValid = false;
        }
        
        // ===== VALIDAR TELÉFONO (OPCIONAL PERO CON FORMATO) =====
        var phone = $('#phone').val().trim();
        if (phone !== '') {
            var phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                $('#phoneError').text('El teléfono solo puede contener números, espacios, +, -, ( )');
                $('#phone').addClass('error');
                isValid = false;
            } else if (phone.replace(/[\s\-\+\(\)]/g, '').length < 7) {
                $('#phoneError').text('El teléfono debe tener al menos 7 dígitos');
                $('#phone').addClass('error');
                isValid = false;
            }
        }
        
        // ===== VALIDAR ASUNTO =====
        var subject = $('#subject').val();
        if (subject === '') {
            $('#subjectError').text('Por favor selecciona un asunto');
            $('#subject').addClass('error');
            isValid = false;
        }
        
        // ===== VALIDAR MENSAJE =====
        var message = $('#message').val().trim();
        if (message === '') {
            $('#messageError').text('El mensaje es obligatorio');
            $('#message').addClass('error');
            isValid = false;
        } else if (message.length < 10) {
            $('#messageError').text('El mensaje debe tener al menos 10 caracteres');
            $('#message').addClass('error');
            isValid = false;
        } else if (message.length > 1000) {
            $('#messageError').text('El mensaje no puede exceder 1000 caracteres');
            $('#message').addClass('error');
            isValid = false;
        }
        
        // ===== VALIDAR CHECKBOX DE EDAD =====
        if (!$('#age').is(':checked')) {
            $('#ageError').text('Debes confirmar que eres mayor de 18 años');
            isValid = false;
        }
        
        // ===== SI TODO ES VÁLIDO =====
        if (isValid) {
            // Mostrar loading en botón
            var submitButton = $('.submit-button');
            var originalText = submitButton.text();
            submitButton.text('Enviando...').prop('disabled', true);
            
            // Simular envío (en producción aquí iría AJAX)
            setTimeout(function() {
                // Ocultar formulario con animación
                $('#contactForm').fadeOut(400, function() {
                    // Mostrar mensaje de éxito
                    $('#successMessage').fadeIn(400);
                });
                
                // Resetear formulario
                $('#contactForm')[0].reset();
                submitButton.text(originalText).prop('disabled', false);
                
                // Scroll al mensaje de éxito
                $('html, body').animate({
                    scrollTop: $('.contact-form-wrapper').offset().top - 100
                }, 500);
                
                // Opcional: Volver a mostrar formulario después de 5 segundos
                setTimeout(function() {
                    $('#successMessage').fadeOut(400, function() {
                        $('#contactForm').fadeIn(400);
                    });
                }, 5000);
                
            }, 1500); // Simula tiempo de envío al servidor
        } else {
            // Si hay errores, hacer scroll al primer error
            var firstError = $('.error-message:not(:empty)').first();
            if (firstError.length) {
                $('html, body').animate({
                    scrollTop: firstError.closest('.form-group').offset().top - 100
                }, 500);
            }
        }
    });
    
    
    // ==========================================
    // VALIDACIÓN EN TIEMPO REAL (MIENTRAS ESCRIBE)
    // ==========================================
    
    // Validar nombre en tiempo real
    $('#name').on('input', function() {
        var name = $(this).val().trim();
        if (name.length >= 3 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(name)) {
            $(this).removeClass('error');
            $('#nameError').text('');
        }
    });
    
    // Validar email en tiempo real
    $('#email').on('input', function() {
        var email = $(this).val().trim();
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(email)) {
            $(this).removeClass('error');
            $('#emailError').text('');
        }
    });
    
    // Validar teléfono en tiempo real
    $('#phone').on('input', function() {
        var phone = $(this).val().trim();
        if (phone !== '') {
            var phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (phoneRegex.test(phone)) {
                $(this).removeClass('error');
                $('#phoneError').text('');
            }
        }
    });
    
    // Validar asunto
    $('#subject').on('change', function() {
        if ($(this).val() !== '') {
            $(this).removeClass('error');
            $('#subjectError').text('');
        }
    });
    
    // Validar mensaje en tiempo real
    $('#message').on('input', function() {
        var message = $(this).val().trim();
        if (message.length >= 10 && message.length <= 1000) {
            $(this).removeClass('error');
            $('#messageError').text('');
        }
        
        // Contador de caracteres (opcional)
        var remaining = 1000 - message.length;
        if (remaining < 100) {
            $('#messageError').text(remaining + ' caracteres restantes').css('color', '#888');
        }
    });
    
    // Validar checkbox de edad
    $('#age').on('change', function() {
        if ($(this).is(':checked')) {
            $('#ageError').text('');
        }
    });
    
    
    // ==========================================
    // EFECTOS HOVER EN PSEUDO-CLASES
    // ==========================================
    
    // Efecto en inputs al hacer focus
    $('input, select, textarea').focus(function() {
        $(this).parent().addClass('focused');
    }).blur(function() {
        $(this).parent().removeClass('focused');
    });
    
    
    // ==========================================
    // ANIMACIONES DE ENTRADA PARA CARDS
    // ==========================================
    
    $('.feature-card, .ingredient-card, .enjoy-card, .distributor-card').each(function(index) {
        $(this).css({
            'animation-delay': (index * 0.1) + 's'
        });
    });
    
    
    // ==========================================
    // BOTONES DE DISTRIBUIDORES
    // ==========================================
    
    $('.distributor-button').click(function() {
        var region = $(this).closest('.distributor-card').find('h3').text();
        alert('Buscando distribuidores en ' + region + '\n\nEsta funcionalidad se conectaría a una base de datos de distribuidores.');
    });
    
    
    // ==========================================
    // SMOOTH SCROLL PARA TODOS LOS ENLACES
    // ==========================================
    
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this.hash);
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });
    
    
    // ==========================================
    // MOSTRAR/OCULTAR NAVBAR AL HACER SCROLL
    // ==========================================
    
    var lastScrollTop = 0;
    var navbar = $('.navbar');
    
    $(window).scroll(function() {
        var currentScroll = $(this).scrollTop();
        
        if (currentScroll > lastScrollTop && currentScroll > 100) {
            // Scrolling down
            navbar.css('transform', 'translateY(-100%)');
        } else {
            // Scrolling up
            navbar.css('transform', 'translateY(0)');
        }
        
        lastScrollTop = currentScroll;
    });
    
    
    // ==========================================
    // ANIMACIÓN DE CONTADOR (OPCIONAL)
    // ==========================================
    
    function animateCounter(element, target, duration) {
        $({count: 0}).animate({count: target}, {
            duration: duration,
            easing: 'swing',
            step: function() {
                $(element).text(Math.floor(this.count));
            },
            complete: function() {
                $(element).text(target);
            }
        });
    }
    
    
    // ==========================================
    // PRELOADER (OPCIONAL)
    // ==========================================
    
    $(window).on('load', function() {
        $('.preloader').fadeOut(500);
    });
    
    
    // ==========================================
    // DETECCIÓN DE EDAD EN ADVERTENCIA
    // ==========================================
    
    // Verificar si ya confirmó edad (usando localStorage)
    if (!localStorage.getItem('ageVerified')) {
        // Aquí podrías mostrar un modal de verificación de edad
        // Por ahora solo mostramos console
        console.log('Recordatorio: Este sitio es para mayores de 18 años');
    }
    
    
    // ==========================================
    // CONSOLE LOG INFORMATIVO
    // ==========================================
    
    console.log('%c¡Bienvenido a Jägermeister!', 'color: #ff6b00; font-size: 24px; font-weight: bold;');
    console.log('%cSitio desarrollado con HTML5, CSS3 y jQuery', 'color: #888; font-size: 14px;');
    console.log('%cBebe Responsablemente 🍺', 'color: #ff6b00; font-size: 16px;');

}); // Fin de document.ready


// ==========================================
// FUNCIONES ADICIONALES FUERA DE DOCUMENT.READY
// ==========================================

// Función para validar formato de email (reutilizable)
function isValidEmail(email) {
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Función para validar teléfono (reutilizable)
function isValidPhone(phone) {
    var regex = /^[\d\s\-\+\(\)]+$/;
    return regex.test(phone) && phone.replace(/[\s\-\+\(\)]/g, '').length >= 7;
}

// Función para sanitizar inputs (prevenir XSS)
function sanitizeInput(input) {
    var div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}