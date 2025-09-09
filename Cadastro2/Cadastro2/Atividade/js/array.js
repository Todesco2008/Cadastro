let usuarios = [];
let editandoIndex = null;

function limparCampos() {
  $('#nome, #email, #telefone, #nascimento, #rua, #numero, #cidade, #estado').val('');
  $('#btnCadastrar').text('Cadastrar');
  editandoIndex = null;
}

function validarCampos() {
  const nome = $('#nome').val().trim();
  const email = $('#email').val().trim();
  const telefone = $('#telefone').val().trim();
  const nascimento = $('#nascimento').val().trim();
  const rua = $('#rua').val().trim();
  const numero = $('#numero').val().trim();
  const cidade = $('#cidade').val().trim();
  const estado = $('#estado').val().trim();

  if (!nome || !email || !telefone || !nascimento || !rua || !numero || !cidade || !estado) {
    $('#erro').text('Todos os campos são obrigatórios.').show();
    return false;
  }

  if (!email.includes('@')) {
    $('#erro').text('Email inválido. Deve conter "@"').show();
    return false;
  }

  const telefoneNumerico = telefone.replace(/\D/g, '');
  if (telefoneNumerico.length !== 11) {
    $('#erro').text('Telefone inválido. Use o formato (XX) XXXXX-XXXX').show();
    return false;
  }

  $('#erro').hide();
  return true;
}

function atualizarLista(filtro = '') {
  $('#listaUsuarios').empty();
  const filtroLower = filtro.toLowerCase();

  usuarios.forEach((user, index) => {
    const valores = `${user.nome} ${user.email} ${user.cidade} ${user.estado}`.toLowerCase();
    if (valores.includes(filtroLower)) {
      const linha = $(`
        <tr>
          <td>${user.nome}</td>
          <td>${user.email}</td>
          <td>${user.telefone}</td>
          <td>${user.nascimento}</td>
          <td>${user.rua}</td>
          <td>${user.numero}</td>
          <td>${user.cidade}</td>
          <td>${user.estado}</td>
          <td>
            <button class="editar" data-index="${index}">Editar</button>
            <button class="deletar" data-index="${index}">Deletar</button>
          </td>
        </tr>
      `);
      $('#listaUsuarios').append(linha);
    }
  });
}

$('#btnCadastrar').on('click', function () {
  if (!validarCampos()) return;

  const novoUsuario = {
    nome: $('#nome').val().trim(),
    email: $('#email').val().trim(),
    telefone: $('#telefone').val().trim(),
    nascimento: $('#nascimento').val().trim(),
    rua: $('#rua').val().trim(),
    numero: $('#numero').val().trim(),
    cidade: $('#cidade').val().trim(),
    estado: $('#estado').val().trim()
  };

  if (editandoIndex === null) {
    usuarios.push(novoUsuario);
  } else {
    usuarios[editandoIndex] = novoUsuario;
  }

  atualizarLista($('#filtro').val());
  limparCampos();
});

$('#listaUsuarios').on('click', '.editar', function () {
  const index = $(this).data('index');
  const user = usuarios[index];

  $('#nome').val(user.nome);
  $('#email').val(user.email);
  $('#telefone').val(user.telefone);
  $('#nascimento').val(user.nascimento);
  $('#rua').val(user.rua);
  $('#numero').val(user.numero);
  $('#cidade').val(user.cidade);
  $('#estado').val(user.estado);

  $('#btnCadastrar').text('Atualizar');
  editandoIndex = index;
});

$('#listaUsuarios').on('click', '.deletar', function () {
  const index = $(this).data('index');
  if (confirm('Tem certeza que deseja deletar este usuário?')) {
    usuarios.splice(index, 1);
    atualizarLista($('#filtro').val());
    limparCampos();
  }
});

$('#telefone').on('input', function () {
  let valor = this.value.replace(/\D/g, '');
  if (valor.length > 11) valor = valor.slice(0, 11);
  if (valor.length >= 2 && valor.length <= 6) {
    valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
  } else if (valor.length > 6) {
    valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
  }
  this.value = valor;
});

$('#filtro').on('input', function () {
  const termo = $(this).val();
  atualizarLista(termo);
});
