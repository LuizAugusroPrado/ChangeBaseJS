# ChangeBaseJS

Conversor bidirecional de bases numéricas (incluindo parte fracionária) escrito em **JavaScript puro**, baseado em **aproximação aditiva não-destrutiva** e **arquitetura de gargalos modulares**.

---

## 🎯 Objetivo e Filosofia

A maioria dos conversores de base utiliza métodos nativos ocultos da linguagem (como `.toString(base)` ou `parseInt(str, base)`) ou algoritmos destrutivos que alteram o número original a cada passo.

O **ChangeBaseJS** foi projetado com dois propósitos principais:
1. **Transparência Didática ("Caixa Branca"):** Utiliza apenas operações matemáticas básicas, laços simples e manipulação direta de caracteres — sem depender de funções prontas complexas — para mostrar exatamente o que ocorre internamente na mudança de base.
2. **Base para Aritmética Futura (Gargalos Modulares):** O código é dividido em micro-funções independentes que funcionam como pontos de controle (*gargalos*). Essa estrutura permite interceptar dígitos, expandir o sistema para bases maiores que 36 (como Base 60 ou Base 144) usando arrays de inteiros ou acoplar motores de precisão arbitrária no futuro.

---

## ⚙️ Como Funciona: Aproximação Aditiva vs. Método Tradicional

* **Método Tradicional (Destrutivo):** Multiplica a parte fracionária pela base e "corta" a parte inteira repetidamente, modificando o valor original e acumulando ruídos de ponto flutuante.
* **Método `Base10toNF` (Aproximação Aditiva):** Mantém o valor alvo (`value`) intacto e constrói uma soma acumulada (`resp`) de baixo para cima, testando pesos fracionários decrescentes ($1/b, 1/b^2, 1/b^3, \dots$) até preencher todas as casas — de forma análoga a pesar um objeto em uma balança usando pesos padrão em ordem decrescente.

---

## 🧩 Arquitetura dos Gargalos Modulares (`BaseN.js`)

O arquivo `BaseN.js` está dividido em **6 funções isoladas**:

| Função | Papel na Arquitetura | Tipo de Gargalo / Controle |
| :--- | :--- | :--- |
| `getCodeEnezimal(value, Ene)` | Converte um valor numérico (`0–35`) no símbolo correspondente (`0–9`, `A–Z`). | **Gargalo de Representação:** Permite trocar letras por arrays de dígitos para bases $> 36$. |
| `Base10toNI(value, Ene)` | Converte a **parte inteira** da Base 10 para a Base $N$ via recursão divisória (`%`). | **Gargalo de Escala Discreta:** Isola o processamento dos números inteiros. |
| `Base10toNF(value, Ene)` | Converte a **parte fracionária** da Base 10 para a Base $N$ por aproximação aditiva. | **Gargalo de Precisão:** Controla o limite de casas (`limite < 40`) e o estudo de dízimas. |
| `Base10toN(valor, base)` | Orquestra a separação entre parte inteira e fracionária (`split(".")`). | **Interface de Saída:** Une os dois domínios em uma string final formatada. |
| `getIntEnezimal(character, Ene)` | Decodifica o caractere (`0–9`, `A–Z`) de volta para seu valor inteiro. | **Gargalo de Leitura:** Ponto de entrada para decodificar símbolos customizados. |
| `EnezimalTo10_(valor, base)` | Converte qualquer número da Base $N$ de volta para a Base 10 via expansão polinomial. | **Validação Reversa:** Permite conferir a exatidão da conversão original. |

---

## 🚀 Exemplos de Uso

Importe o arquivo `BaseN.js` no seu projeto HTML ou Node.js:

```html
<script src="BaseN.js"></script>
<script>
  // Convertendo da Base 10 para a Base 12 (Duodecimal)
  console.log(Base10toN("18", 12));        // Saída: "16"
  console.log(Base10toN("0.25", 12));      // Saída: "0.3" (1/4 exato na base 12)
  console.log(Base10toN("0.1111111111111111", 12)); // Aproximação de 1/9 -> "0.14..."

  // Convertendo da Base 12 de volta para a Base 10
  console.log(EnezimalTo10_("16", 12));    // Saída: 18
  console.log(EnezimalTo10_("0.14", 12));  // Saída: 0.1111111111111111 (1/9 exato)
  console.log(EnezimalTo10_("0.A486", 12)); // Aproximação de √3/2 na base 12
</script>
```

---

## 📚 Contexto Matemático e Artigos

Este código serve como ferramenta computacional de apoio para pesquisas sobre simetrias numéricas, trigonometria na base duodecimal e séries infinitas publicadas no blog **[Sir Math Miracle](https://sirmathmiracle.blogspot.com/2026/12/base-numerica-duodecimal-trigonometria.html?m=1)**.

---

## 👤 Autor

**Luiz Augusto Prado**  
Pesquisador independente em Matemática e Computação.  
* GitHub: [@LuizAugusroPrado](https://github.com/LuizAugusroPrado)
* Blog: [Sir Math Miracle](https://sirmathmiracle.blogspot.com)





