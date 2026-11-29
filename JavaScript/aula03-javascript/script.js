// Seleção dos elementos da página
const nome = document.querySelector('#nome');
const nota1 = document.querySelector('#nota1');
const nota2 = document.querySelector('#nota2');
const nota3 = document.querySelector('#nota3');
const botao = document.querySelector('#calcular');
const resultado = document.querySelector('#resultado');

// Cálculo da média
function calcularMedia(a, b, c) {
  return (a + b + c) / 3;
}

// Classificação da situação
function classificar(media) {
  if (media >= 7) return 'Aprovado';
  if (media >= 5) return 'Recuperação';
  return 'Reprovado';
}

// Evento de clique: lê, valida, calcula e mostra
botao.addEventListener('click', () => {
  // Leitura dos valores
  const estudante = nome.value.trim();
  const n1 = Number(nota1.value);
  const n2 = Number(nota2.value);
  const n3 = Number(nota3.value);

  // Validação: campos vazios
  if (!estudante || nota1.value === '' || nota2.value === '' || nota3.value === '') {
    resultado.textContent = 'Preencha todos os campos.';
    return;
  }

  // Validação: notas entre 0 e 10
  const valores = [n1, n2, n3];
  const invalida = valores.some(nota =>
    Number.isNaN(nota) || nota < 0 || nota > 10
  );
  if (invalida) {
    resultado.textContent = 'Use notas entre 0 e 10.';
    return;
  }

  // Cálculo e exibição
  const media = calcularMedia(n1, n2, n3);
  const situacao = classificar(media);

  resultado.textContent =
    `${estudante}: média ${media.toFixed(1)}. Situação: ${situacao}.`;
});
