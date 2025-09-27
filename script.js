document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointment-form');
    const appointmentsList = document.getElementById('appointments-list');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Impede o envio do formulário

        const patientName = document.getElementById('patient-name').value;
        const doctorSpecialty = document.getElementById('doctor-specialty').value;
        const appointmentDate = document.getElementById('appointment-date').value;
        const appointmentTime = document.getElementById('appointment-time').value;

        if (patientName && doctorSpecialty && appointmentDate && appointmentTime) {
            addAppointment(patientName, doctorSpecialty, appointmentDate, appointmentTime);
            form.reset(); // Limpa o formulário após o agendamento
        }
    });

    function addAppointment(name, specialty, date, time) {
        const appointmentCard = document.createElement('div');
        appointmentCard.classList.add('appointment-card');
        appointmentCard.innerHTML = `
            <p><strong>Paciente:</strong> ${name}</p>
            <p><strong>Especialidade:</strong> ${specialty}</p>
            <p><strong>Data:</strong> ${date}</p>
            <p><strong>Horário:</strong> ${time}</p>
            <button class="delete-btn">Apagar</button>
        `;
        appointmentsList.appendChild(appointmentCard);

        // Adiciona um ouvinte de eventos ao novo botão de apagar
        const deleteButton = appointmentCard.querySelector('.delete-btn');
        deleteButton.addEventListener('click', () => {
            appointmentCard.remove();
        });
    }
});