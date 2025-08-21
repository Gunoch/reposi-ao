// Catálogo de exemplos básicos de JavaScript
// Cada exemplo contém: id, titulo, topico, codigo (string) e uma função run(output)

const EXAMPLES = [
  {
    id: 'hello',
    titulo: 'Olá, Mundo!',
    topico: 'Saída e Console',
    codigo: `// Exemplo 1: Olá, Mundo!
console.log('Olá, Mundo!');

document.getElementById('output').innerHTML += '<div class="out-line">Olá, Mundo! (DOM)</div>';
`,
    run(output) {
      console.log('Olá, Mundo!');
      write(output, 'Olá, Mundo! (DOM)');
    }
  },
  {
    id: 'variaveis',
    titulo: 'Variáveis e Tipos',
    topico: 'let, const, typeof',
    codigo: `// let e const
let idade = 20;
const PI = 3.14159; // constante

// typeof mostra o tipo
console.log(typeof idade); // 'number'
console.log(typeof PI);    // 'number'
console.log(typeof 'texto'); // 'string'
`,
    run(output) {
      let idade = 20;
      const PI = 3.14159;
      write(output, `idade = ${idade} (tipo: ${typeof idade})`);
      write(output, `PI = ${PI} (tipo: ${typeof PI})`);
      write(output, `'texto' (tipo: ${typeof 'texto'})`);
    }
  },
  {
    id: 'operadores',
    titulo: 'Operadores',
    topico: '+, -, *, /, %, **',
    codigo: `const a = 10, b = 3;
console.log(a + b, a - b, a * b, a / b);
console.log(a % b); // resto
console.log(a ** b); // exponenciação
`,
    run(output) {
      const a = 10, b = 3;
      write(output, `a + b = ${a + b}`);
      write(output, `a - b = ${a - b}`);
      write(output, `a * b = ${a * b}`);
      write(output, `a / b = ${a / b}`);
      write(output, `a % b = ${a % b}`);
      write(output, `a ** b = ${a ** b}`);
    }
  },
  {
    id: 'strings',
    titulo: 'Strings',
    topico: 'concat, template string, métodos',
    codigo: `const nome = 'Ana';
const sobrenome = 'Silva';
console.log(nome + ' ' + sobrenome);
console.log(` + "`Olá, ${nome}!`" + `);
console.log('Ana'.toUpperCase());
console.log('  espaços  '.trim());
`,
    run(output) {
      const nome = 'Ana';
      const sobrenome = 'Silva';
      write(output, nome + ' ' + sobrenome);
      write(output, `Olá, ${nome}!`);
      write(output, 'Ana'.toUpperCase());
      write(output, '  espaços  '.trim());
    }
  },
  {
    id: 'condicionais',
    titulo: 'Condicionais',
    topico: 'if/else, operador ternário',
    codigo: `const idade = 18;
if (idade >= 18) {
  console.log('Maior de idade');
} else {
  console.log('Menor de idade');
}

const msg = idade >= 18 ? 'Pode entrar' : 'Acesso negado';
console.log(msg);
`,
    run(output) {
      const idade = 18;
      if (idade >= 18) write(output, 'Maior de idade'); else write(output, 'Menor de idade');
      const msg = idade >= 18 ? 'Pode entrar' : 'Acesso negado';
      write(output, msg);
    }
  },
  {
    id: 'loops',
    titulo: 'Laços de repetição',
    topico: 'for, while, for..of',
    codigo: `for (let i = 1; i <= 3; i++) {
  console.log('for', i);
}

let n = 3;
while (n > 0) {
  console.log('while', n);
  n--;
}

for (const letra of ['a','b','c']) {
  console.log('for..of', letra);
}
`,
    run(output) {
      for (let i = 1; i <= 3; i++) write(output, `for ${i}`);
      let n = 3; while (n > 0) { write(output, `while ${n}`); n--; }
      for (const letra of ['a','b','c']) write(output, `for..of ${letra}`);
    }
  },
  {
    id: 'funcoes',
    titulo: 'Funções',
    topico: 'declaração, expressão, arrow',
    codigo: `function soma(a, b) { return a + b; }
const mult = function(a, b) { return a * b; };
const sub = (a, b) => a - b;

console.log(soma(2,3), mult(2,3), sub(5,2));
`,
    run(output) {
      function soma(a,b){ return a+b; }
      const mult = function(a,b){ return a*b; };
      const sub = (a,b) => a-b;
      write(output, `soma(2,3) = ${soma(2,3)}`);
      write(output, `mult(2,3) = ${mult(2,3)}`);
      write(output, `sub(5,2) = ${sub(5,2)}`);
    }
  },
  {
    id: 'arrays',
    titulo: 'Arrays',
    topico: 'push, map, filter, reduce',
    codigo: `const nums = [1,2,3,4,5];
nums.push(6);
console.log(nums);
console.log(nums.map(n => n * 2));
console.log(nums.filter(n => n % 2 === 0));
console.log(nums.reduce((acc, n) => acc + n, 0));
`,
    run(output) {
      const nums = [1,2,3,4,5];
      nums.push(6);
      write(output, JSON.stringify(nums));
      write(output, JSON.stringify(nums.map(n=>n*2)));
      write(output, JSON.stringify(nums.filter(n=>n%2===0)));
      write(output, String(nums.reduce((acc,n)=>acc+n,0)));
    }
  },
  {
    id: 'objetos',
    titulo: 'Objetos',
    topico: 'criação e acesso',
    codigo: `const pessoa = { nome: 'Ana', idade: 22 };
console.log(pessoa.nome);
console.log(pessoa['idade']);

pessoa.curso = 'JS';
console.log(Object.keys(pessoa));
`,
    run(output) {
      const pessoa = { nome: 'Ana', idade: 22 };
      write(output, `nome: ${pessoa.nome}`);
      write(output, `idade: ${pessoa['idade']}`);
      pessoa.curso = 'JS';
      write(output, `chaves: ${Object.keys(pessoa).join(', ')}`);
    }
  },
  {
    id: 'dom',
    titulo: 'DOM Básico',
    topico: 'seleção e alteração',
    codigo: `const el = document.createElement('div');
el.textContent = 'Elemento criado via JS';
el.style.padding = '8px';
el.style.background = '#0ea5e9';

document.getElementById('output').appendChild(el);
`,
    run(output) {
      const el = document.createElement('div');
      el.textContent = 'Elemento criado via JS';
      el.style.padding = '8px';
      el.style.background = '#0ea5e9';
      el.style.color = '#082f49';
      el.style.borderRadius = '8px';
      output.appendChild(el);
    }
  },
  {
    id: 'eventos',
    titulo: 'Eventos',
    topico: 'click e input',
    codigo: `const btn = document.createElement('button');
btn.textContent = 'Clique em mim';
btn.onclick = () => console.log('Clicou!');
document.getElementById('output').appendChild(btn);
`,
    run(output) {
      const btn = document.createElement('button');
      btn.textContent = 'Clique em mim';
      btn.className = 'btn';
      btn.onclick = () => write(output, 'Clicou!');
      output.appendChild(btn);
    }
  },
  {
    id: 'fetch',
    titulo: 'fetch (simulado)',
    topico: 'Promise, then, catch',
    codigo: `// Simulação rápida de uma Promise
new Promise((resolve) => setTimeout(() => resolve('ok'), 500))
  .then(r => console.log('resultado:', r))
  .catch(err => console.error(err));
`,
    run(output) {
      new Promise((resolve) => setTimeout(() => resolve('ok'), 500))
        .then(r => write(output, 'resultado: ' + r))
        .catch(err => write(output, 'erro: ' + err));
    }
  }
];

function write(outputEl, text) {
  const line = document.createElement('div');
  line.className = 'out-line';
  line.textContent = String(text);
  outputEl.appendChild(line);
}

window.JS_LESSON_EXAMPLES = EXAMPLES;
