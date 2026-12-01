import { db } from './firebaseConfig';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  doc,
  getDoc,
  deleteDoc, 
  updateDoc 
} from 'firebase/firestore';

// ==========================================
// 👤 FUNÇÕES DE USUÁRIOS
// ==========================================

// 1. CADASTRAR USUÁRIO
export async function cadastrarUsuarioFirestore(nome, email, senha) {
  const emailTratado = email.trim().toLowerCase();

  // Verifica se o e-mail já existe na coleção 'usuarios'
  const q = query(collection(db, 'usuarios'), where('email', '==', emailTratado));
  const querySnapshot = await getDocs(q);

  if (!querySnapshot.empty) {
    throw new Error('EMAIL_EXISTS');
  }
  

  // Salva na coleção 'usuarios' no Firestore
  return await addDoc(collection(db, 'usuarios'), {
    nome: nome.trim(),
    email: emailTratado,
    senha: senha,
  
    criadoEm: new Date().toISOString()
  });
}

// 2. BUSCAR TODOS OS USUÁRIOS (Para testes/listagem)
export async function buscarTodosUsuariosFirestore() {
  const querySnapshot = await getDocs(collection(db, 'usuarios'));
  const listaUsuarios = [];

  querySnapshot.forEach((documento) => {
    listaUsuarios.push({
      id: documento.id,
      ...documento.data()
    });
  });

  return listaUsuarios;
}


// BUSCAR USUÁRIO POR ID NO FIRESTORE
export async function buscarUsuarioPorIdFirestore(idDoc) {
  const userRef = doc(db, 'usuarios', idDoc);
  const docSnap = await getDoc(userRef);

  if (docSnap.exists()) {
    return {
      id: docSnap.id,
      ...docSnap.data()
    };
  }

  return null;
}


// 3. AUTENTICAR USUÁRIO (LOGIN)
export async function autenticarUsuarioFirestore(email, senha) {
  const emailTratado = email.trim().toLowerCase();
  
  const q = query(
    collection(db, 'usuarios'), 
    where('email', '==', emailTratado),
    where('senha', '==', senha)
  );
  
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    return null; // Usuário não encontrado ou senha incorreta
  }

  // Retorna os dados do primeiro usuário encontrado com seu ID do Firestore
  const docSnap = querySnapshot.docs[0];
  return {
    id: docSnap.id,
    ...docSnap.data()
  };
}


// ==========================================
// 📦 FUNÇÕES DE PEDIDOS
// ==========================================

// 1. CADASTRAR PEDIDO
export async function cadastrarPedidoFirestore(descricao, valor, usuarioId) {
  const valorNum = parseFloat(valor.toString().replace(',', '.')) || 0;

  return await addDoc(collection(db, 'pedidos'), {
    descricao: descricao.trim(),
    valor: valorNum,
    usuarioId: usuarioId,
    criadoEm: new Date().toISOString()
  });
}

// 2. BUSCAR PEDIDOS DO USUÁRIO
export async function buscarPedidosPorUsuarioFirestore(usuarioId) {
  const q = query(
    collection(db, 'pedidos'),
    where('usuarioId', '==', usuarioId)
  );

  const querySnapshot = await getDocs(q);
  const listaPedidos = [];

  querySnapshot.forEach((documento) => {
    listaPedidos.push({
      id: documento.id,
      ...documento.data()
    });
  });

  return listaPedidos;
}

// 3. ATUALIZAR PEDIDO
export async function atualizarPedidoFirestore(idDoc, descricao, valor) {
  const valorNum = parseFloat(valor.toString().replace(',', '.')) || 0;
  const pedidoRef = doc(db, 'pedidos', idDoc);

  return await updateDoc(pedidoRef, {
    descricao: descricao.trim(),
    valor: valorNum
  });
}

// 4. DELETAR PEDIDO
export async function deletarPedidoPorIdFirestore(idDoc) {
  const pedidoRef = doc(db, 'pedidos', idDoc);
  return await deleteDoc(pedidoRef);
}
export function obterImagemAutomatica(nome = '') {
  const texto = nome.toLowerCase();

  if (texto.includes('red dead')) {
    return 'https://sm.ign.com/t/ign_pt/screenshot/default/morgan-6cgx640_y63g.1280.jpg';
  }
  if (texto.includes('god of war') || texto.includes('gow') || texto.includes('deus da guerra')) {
    return 'https://codebros.co.za/wp-content/uploads/2018/05/CodeBros-god-of-war-review-768x512.jpg';
  }
  if (texto.includes('cs go') || texto.includes('cs') || texto.includes('counter strike')) {
    return 'https://steamcdn-a.akamaihd.net/apps/csgo/blog/images/wallpaper_nologo.jpg';
  }
  if (texto.includes('Resident Evil 4') || texto.includes('Re 4') || texto.includes('resident evil 4')) {
    return 'https://www.adrenaline.com.br/wp-content/uploads/2023/01/Resident_Evil_4_Remake_cortar_areas_game_original-1.jpg';
  }

  return 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80';
}

// 2. CADASTRAR PRODUTO
export async function cadastrarProdutoFirestore(produto) {
  const nomeTratado = (produto?.nome || '').trim();
  const precoVendaNum =
    typeof produto?.precoVenda === 'number'
      ? produto.precoVenda
      : parseFloat(String(produto?.precoVenda ?? '0').replace(',', '.')) || 0;

  const custoNum =
    produto?.custo === null || produto?.custo === undefined || produto?.custo === ''
      ? null
      : typeof produto.custo === 'number'
      ? produto.custo
      : parseFloat(String(produto.custo).replace(',', '.')) || 0;

  const estoqueNum =
    typeof produto?.estoqueAtual === 'number'
      ? produto.estoqueAtual
      : parseInt(String(produto?.estoqueAtual ?? '0'), 10) || 0;

  return await addDoc(collection(db, 'produtos'), {
    nome: nomeTratado,
    descricao: (produto?.descricao || '').trim(),
    precoVenda: precoVendaNum,
    custo: custoNum,
    estoqueAtual: estoqueNum,
    imagemUrl: produto?.imagemUrl || obterImagemAutomatica(nomeTratado),
    usuarioId: produto?.usuarioId ?? null,
    criadoEm: produto?.criadoEm || new Date().toISOString(),
  });
}

// 3. BUSCAR TODOS OS PRODUTOS
export async function buscarTodosProdutosFirestore() {
  const querySnapshot = await getDocs(collection(db, 'produtos'));
  const listaProdutos = [];

  querySnapshot.forEach((documento) => {
    listaProdutos.push({
      id: documento.id,
      ...documento.data(),
    });
  });

  return listaProdutos;
}
