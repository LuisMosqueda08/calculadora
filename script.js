let operacion = '';

const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === 'C') {
            operacion = '';
            display.value = '';
        } else if (value === '=') {
            try {
                display.value = eval(operacion); // Evaluar la operación y mostrar el resultado
                operacion = display.value;
            } catch (error) {
                display.value = 'Error';
                operacion = '';
            }
        } else {
            operacion += value;
            display.value = operacion;
        }
    });
});