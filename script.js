document.addEventListener('DOMContentLoaded', () => {
    const btnCalcular = document.getElementById('btn-calcular');
    const inputArea = document.getElementById('area');
    const containerResultado = document.getElementById('resultado');
    const spanLitros = document.getElementById('litros-economizados');

    btnCalcular.addEventListener('click', () => {
        const area = parseFloat(inputArea.value);

        // Validação simples para garantir que o usuário digitou um número válido
        if (isNaN(area) || area <= 0) {
            alert('Por favor, insira um valor válido para a área cultivada.');
            return;
        }

        // Cálculo hipotético: Economia média de 12 litros de água por m² ao mês
        const economiaPorMetroQuadrado = 12;
        const totalEconomizado = area * economiaPorMetroQuadrado;

        // Exibe o resultado na tela
        spanLitros.textContent = totalEconomizado.toLocaleString('pt-BR');
        containerResultado.classList.remove('hidden');
    });
});