const reserveButtons = document.querySelectorAll('.reserve-btn');

reserveButtons.forEach(button => {

    button.addEventListener('click', () => {

        alert('Reserva iniciada correctamente. Un asesor del Real Madrid Tour se pondrá en contacto contigo.');

    });

});


const reservationForm = document.getElementById('reservationForm');

if(reservationForm){

    reservationForm.addEventListener('submit', (e)=>{

        e.preventDefault();

        alert('¡Tu experiencia Champions fue reservada exitosamente!');

        reservationForm.reset();

    });

}