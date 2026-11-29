# Registro de testes

Calculadora de Média: Desenvolvimento de Interface (ADS)

| # | Caso | Entrada (nome, n1, n2, n3) | Esperado | Obtido |
|---|------|----------------------------|----------|--------|
| 1 | Campos vazios | (tudo vazio) | Preencha todos os campos. | Preencha todos os campos. |
| 2 | Nota inválida (fora de 0 a 10) | Ana, 1, 11, 10 | Use notas entre 0 e 10. | Use notas entre 0 e 10. |
| 3 | Média exatamente 5 | Ana, 5, 5, 5 | Ana: média 5.0. Situação: Recuperação. | Ana: média 5.0. Situação: Recuperação. |
| 4 | Média exatamente 7 | Ana, 7, 7, 7 | Ana: média 7.0. Situação: Aprovado. | Ana: média 7.0. Situação: Aprovado. |
| 5 | Média baixa | Ana, 2, 3, 4 | Ana: média 3.0. Situação: Reprovado. | Ana: média 3.0. Situação: Reprovado. |

## Conclusão

Os 5 testes retornaram o resultado esperado.
