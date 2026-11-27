// Lógica própria das operações (sem eval).
function calculate(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '−': return a - b;
    case '×': return a * b;
    case '÷':
      if (b === 0) throw new Error('Não é possível dividir por zero');
      return a / b;
  }
  throw new Error('Operação inválida');
}

// Evita muitas casas decimais
const round = n => parseFloat(n.toPrecision(12));

const MAX_DIGITS = 16;

function initialDark() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
  } catch (e) {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

Vue.createApp({
  data() {
    return {
      display: '0',
      previous: null,    // primeiro operando
      operator: null,
      newNumber: false,  // próximo dígito começa um número novo
      error: '',
      history: [],
      name: '',
      typedName: '',
      dark: initialDark(),
    };
  },

  computed: {
    expression() {
      return this.operator ? `${this.format(this.previous)} ${this.operator}` : '';
    },
  },

  watch: {
    dark: {
      immediate: true,
      handler(value) {
        document.documentElement.dataset.theme = value ? 'dark' : 'light';
        try { localStorage.setItem('theme', value ? 'dark' : 'light'); } catch (e) {}
      },
    },
  },

  methods: {
    format(value) {
      return String(value).replace('.', ',');
    },

    digit(d) {
      if (this.error) this.clear();
      if (this.newNumber) {
        this.display = d;
        this.newNumber = false;
      } else if (this.display.replace(/[-.]/g, '').length < MAX_DIGITS) {
        this.display = this.display === '0' ? d : this.display + d;
      }
    },

    decimal() {
      if (this.error) this.clear();
      if (this.newNumber) {
        this.display = '0.';
        this.newNumber = false;
      } else if (!this.display.includes('.')) {
        this.display += '.';
      }
    },

    operate(op) {
      if (this.error) return;
      // Encadeamento: 2 + 3 × ... resolve 2 + 3 antes
      if (this.operator && !this.newNumber && !this.resolve()) return;
      this.previous = Number(this.display);
      this.operator = op;
      this.newNumber = true;
    },

    equals() {
      if (this.error || !this.operator) return;
      this.resolve();
    },

    resolve() {
      const current = Number(this.display);
      const expression = `${this.format(this.previous)} ${this.operator} ${this.format(current)}`;
      try {
        const result = round(calculate(this.previous, current, this.operator));
        if (!Number.isFinite(result)) throw new Error('Resultado muito grande');
        this.display = String(result);
        this.history.unshift({ expression, result: this.display });
        this.history = this.history.slice(0, 20);
        this.previous = null;
        this.operator = null;
        this.newNumber = true;
        return true;
      } catch (e) {
        this.showError(e.message);
        return false;
      }
    },

    percent() {
      if (this.error) return;
      const current = Number(this.display);
      const value = this.operator === '+' || this.operator === '−'
        ? this.previous * current / 100
        : current / 100;
      this.display = String(round(value));
      this.newNumber = false;
    },

    squareRoot() {
      if (this.error) return;
      const current = Number(this.display);
      if (current < 0) return this.showError('Raiz de número negativo');
      this.history.unshift({ expression: `√${this.format(current)}`, result: String(round(Math.sqrt(current))) });
      this.display = this.history[0].result;
      this.newNumber = true;
    },

    backspace() {
      if (this.error) return this.clear();
      if (this.newNumber) return;
      this.display = this.display.slice(0, -1);
      if (this.display === '' || this.display === '-') this.display = '0';
    },

    clear() {
      this.display = '0';
      this.previous = null;
      this.operator = null;
      this.newNumber = false;
      this.error = '';
    },

    showError(msg) {
      this.error = msg;
      this.previous = null;
      this.operator = null;
      this.newNumber = true;
    },

    useResult(result) {
      if (this.error) this.clear();
      this.display = result;
      this.newNumber = true;
    },

    enter() {
      this.name = this.typedName.trim();
    },

    onKeydown(e) {
      if (!this.name) return;
      const k = e.key;
      const ops = { '+': '+', '-': '−', '*': '×', '/': '÷' };
      if (/^[0-9]$/.test(k)) this.digit(k);
      else if (k === '.' || k === ',') this.decimal();
      else if (ops[k]) this.operate(ops[k]);
      else if (k === 'Enter' || k === '=') this.equals();
      else if (k === 'Backspace') this.backspace();
      else if (k === 'Escape' || k === 'Delete') this.clear();
      else if (k === '%') this.percent();
      else return;
      e.preventDefault(); // evita clique duplo do Enter em botão focado e a busca rápida do "/"
    },
  },

  mounted() {
    window.addEventListener('keydown', this.onKeydown);
  },
}).mount('#app');
