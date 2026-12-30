import { BinarySearchTree } from './engine.js';

const pg = window.Playground;

const I18N = {
  ko: {
    pageTitle: '이진 탐색 트리 시각화 (Binary Search Tree) — Playground | hyuni.dev',
    pageDescription: '이진 탐색 트리(BST) 삽입, 탐색, 삭제, 균형 재정렬과 전위·중위·후위·레벨 순회를 애니메이션으로 확인하는 인터랙티브 시각화 도구입니다.',
    title: '이진 탐색 트리',
    hint: '숫자 입력 후 Enter: 삽입 · 노드 클릭: 입력창에 값 채우기',
    countLabel: '노드 수',
    heightLabel: '높이',
    minMaxLabel: '최소 / 최대',
    inputAria: '노드 값 입력',
    btnInsert: '삽입',
    btnFind: '탐색',
    btnDelete: '삭제',
    btnRandom: '🎲 랜덤',
    btnRebalance: '⚖ 균형',
    btnClear: '지우기',
    traversalLabel: '순회 애니메이션',
    traversalAria: '트리 순회 버튼',
    orderPre: '전위 (Preorder)',
    orderIn: '중위 (Inorder)',
    orderPost: '후위 (Postorder)',
    orderLevel: '레벨 (BFS)',
    svgAria: '이진 탐색 트리 시각화',
    emptyState: '트리가 비어 있습니다. 숫자를 입력해 루트 노드를 추가해 보세요.',
    statusReady: '기본 트리를 불러왔습니다. 값을 삽입·탐색·삭제해 보세요.',
    statusInvalid: '유효한 숫자를 입력해 주세요.',
    statusDuplicate: '{val} 값은 이미 트리에 존재합니다.',
    statusInserted: '{val} 삽입 완료 (경로: {path})',
    statusFound: '{val} 탐색 성공! (경로: {path})',
    statusNotFound: '{val} 값을 찾지 못했습니다 (경로: {path})',
    statusDeleted: '{val} 삭제 완료',
    statusDeletedReplaced: '{val} 삭제 완료 (대체 노드: {rep})',
    statusDeleteMissing: '삭제할 {val} 값이 트리에 없습니다.',
    statusRandom: '무작위 트리 {count}개 노드를 생성했습니다.',
    statusRebalanced: '균형 BST로 재정렬했습니다 (높이: {height})',
    statusCleared: '트리를 모두 비웠습니다.',
    statusTraverseEmpty: '순회할 노드가 없습니다.',
    statusTraverseResult: '{label}: [{list}]',
    guideAria: '이진 탐색 트리 가이드 및 자주 묻는 질문',
    guideTitle: '이진 탐색 트리 가이드 & 자주 묻는 질문',
    guideRulesTitle: '핵심 불변 조건',
    guideRulesBody: '모든 노드의 왼쪽 자식은 더 작은 값, 오른쪽 자식은 더 큰 값을 가집니다. 평균 탐색·삽입·삭제 시간 복잡도는 O(log n)입니다.',
    guideOrdersTitle: '4가지 순회 방식',
    guideOrder1: '전위(Pre): 루트 → 왼쪽 → 오른쪽',
    guideOrder2: '중위(In): 왼쪽 → 루트 → 오른쪽 (오름차순)',
    guideOrder3: '후위(Post): 왼쪽 → 오른쪽 → 루트',
    guideOrder4: '레벨(BFS): 위에서 아래, 왼쪽에서 오른쪽',
    guideTipTitle: '조작 팁',
    guideTipBody: '트리의 아무 노드를 클릭하면 해당 숫자가 입력창에 자동으로 채워집니다. 중복 값은 허용되지 않으며, 균형 버튼으로 기울어진 트리를 즉시 정리할 수 있습니다.',
    faq1Q: '이진 탐색 트리(BST)는 어떤 규칙으로 정렬되나요?',
    faq1A: '모든 노드에 대해 왼쪽 서브트리의 값은 현재 노드보다 작고, 오른쪽 서브트리의 값은 현재 노드보다 큽니다. 덕분에 중위 순회(Inorder)를 하면 항상 오름차순으로 정렬됩니다.',
    faq2Q: '균형 맞추기(Rebalance)는 언제 사용하나요?',
    faq2A: '숫자를 오름차순이나 내림차순으로 계속 삽입해 트리가 한쪽으로 기울면 탐색 시간이 O(n)으로 느려집니다. 균형 맞추기를 누르면 최소 높이의 균형 BST로 즉시 재구성합니다.',
    faq3Q: '자식이 2개인 노드를 삭제하면 어떻게 처리되나요?',
    faq3A: '오른쪽 서브트리에서 가장 작은 값(중위 후속자, Inorder Successor)을 찾아 해당 노드 자리로 올린 뒤 기존 후속자 노드를 삭제해 BST 정렬 규칙을 유지합니다.',
  },
  en: {
    pageTitle: 'Binary Search Tree Visualizer — Playground | hyuni.dev',
    pageDescription: 'Interactive Binary Search Tree (BST) visualizer with insert, find, delete, rebalance, and animated preorder, inorder, postorder, and level-order traversals.',
    title: 'Binary Search Tree',
    hint: 'Press Enter to insert · Click any node to fill input',
    countLabel: 'COUNT',
    heightLabel: 'HEIGHT',
    minMaxLabel: 'MIN / MAX',
    inputAria: 'Node value',
    btnInsert: 'Insert',
    btnFind: 'Find',
    btnDelete: 'Delete',
    btnRandom: '🎲 Random',
    btnRebalance: '⚖ Rebalance',
    btnClear: 'Clear',
    traversalLabel: 'Traversal Animation',
    traversalAria: 'Tree traversal buttons',
    orderPre: 'Preorder',
    orderIn: 'Inorder',
    orderPost: 'Postorder',
    orderLevel: 'Level Order',
    svgAria: 'Binary search tree visualization',
    emptyState: 'The tree is empty. Enter a number to insert the root node.',
    statusReady: 'Starter tree loaded. Try inserting, finding, or deleting a value.',
    statusInvalid: 'Please enter a valid number.',
    statusDuplicate: 'Value {val} already exists in the tree.',
    statusInserted: 'Inserted {val} (path: {path})',
    statusFound: 'Found {val}! (path: {path})',
    statusNotFound: 'Value {val} not found (path: {path})',
    statusDeleted: 'Deleted {val}',
    statusDeletedReplaced: 'Deleted {val} (replaced by {rep})',
    statusDeleteMissing: 'Cannot delete: {val} is not in the tree.',
    statusRandom: 'Generated a random tree with {count} nodes.',
    statusRebalanced: 'Rebalanced into a minimal-height BST (height: {height})',
    statusCleared: 'Cleared the tree.',
    statusTraverseEmpty: 'No nodes to traverse.',
    statusTraverseResult: '{label}: [{list}]',
    guideAria: 'Binary Search Tree guide and FAQ',
    guideTitle: 'How It Works & FAQ',
    guideRulesTitle: 'BST Invariant',
    guideRulesBody: 'Every node\'s left subtree holds smaller values and its right subtree holds larger values, giving O(log n) average lookup, insertion, and deletion.',
    guideOrdersTitle: 'Four Traversals',
    guideOrder1: 'Preorder: Root → Left → Right',
    guideOrder2: 'Inorder: Left → Root → Right (sorted)',
    guideOrder3: 'Postorder: Left → Right → Root',
    guideOrder4: 'Level Order (BFS): Top to bottom, left to right',
    guideTipTitle: 'Quick Tip',
    guideTipBody: 'Click any node in the SVG to copy its value into the input box. Duplicates are ignored, and Rebalance fixes skewed trees instantly.',
    faq1Q: 'How does a Binary Search Tree keep values ordered?',
    faq1A: 'For every node, left descendants are strictly smaller and right descendants are strictly larger. As a result, an inorder traversal always yields sorted output.',
    faq2Q: 'When should I click Rebalance?',
    faq2A: 'Inserting sorted values creates a skewed tree with O(n) height. Rebalance rebuilds the same values into a balanced BST of minimal height.',
    faq3Q: 'How is deleting a node with two children handled?',
    faq3A: 'The visualizer replaces the node with its inorder successor (the smallest value in its right subtree), then removes the successor leaf/node.',
  },
};

if (pg) {
  pg.registerI18n(I18N);
}

const t = (key, vars) => (pg ? pg.t(key, vars) : key);

const SVG_NS = 'http://www.w3.org/2000/svg';
const DEFAULT_VALUES = [50, 30, 70, 20, 40, 60, 80];

const tree = new BinarySearchTree(DEFAULT_VALUES);
let animTimers = [];
let activeTraversalBtn = null;

const els = {
  form: document.getElementById('bstForm'),
  input: document.getElementById('valueInput'),
  findBtn: document.getElementById('findBtn'),
  deleteBtn: document.getElementById('deleteBtn'),
  randomBtn: document.getElementById('randomBtn'),
  rebalanceBtn: document.getElementById('rebalanceBtn'),
  clearBtn: document.getElementById('clearBtn'),
  nodeCount: document.getElementById('nodeCount'),
  treeHeight: document.getElementById('treeHeight'),
  minMaxReadout: document.getElementById('minMaxReadout'),
  statusBar: document.getElementById('statusBar'),
  statusText: document.getElementById('statusText'),
  svg: document.getElementById('bstSvg'),
  emptyState: document.getElementById('emptyState'),
  traversalBtns: document.querySelectorAll('[data-order]'),
};

function clearAnimations() {
  animTimers.forEach((id) => clearTimeout(id));
  animTimers = [];
  els.svg.querySelectorAll('.visited, .found, .not-found').forEach((el) => {
    el.classList.remove('visited', 'found', 'not-found');
  });
  els.svg.querySelectorAll('.edge-visited').forEach((el) => {
    el.classList.remove('edge-visited');
  });
  if (activeTraversalBtn) {
    activeTraversalBtn.classList.remove('active');
    activeTraversalBtn = null;
  }
}

function setStatus(text, tone = '') {
  els.statusText.textContent = text;
  els.statusBar.className = 'bst-status';
  if (tone) {
    els.statusBar.classList.add(tone);
  }
}

function renderTree() {
  const stats = tree.getStats();
  els.nodeCount.textContent = String(stats.count);
  els.treeHeight.textContent = String(stats.height);
  els.minMaxReadout.textContent = stats.count > 0 ? `${stats.min} / ${stats.max}` : '- / -';

  const layout = tree.computeLayout();
  els.svg.setAttribute('viewBox', `0 0 ${layout.width} ${layout.height}`);
  els.svg.style.minWidth = `${Math.min(layout.width, Math.max(360, layout.width))}px`;
  els.svg.innerHTML = '';

  els.emptyState.hidden = stats.count > 0;
  if (stats.count === 0) return;

  const edgesGroup = document.createElementNS(SVG_NS, 'g');
  layout.edges.forEach((edge) => {
    const line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('x1', String(edge.x1));
    line.setAttribute('y1', String(edge.y1));
    line.setAttribute('x2', String(edge.x2));
    line.setAttribute('y2', String(edge.y2));
    line.setAttribute('class', 'bst-edge');
    line.dataset.from = String(edge.from);
    line.dataset.to = String(edge.to);
    edgesGroup.appendChild(line);
  });
  els.svg.appendChild(edgesGroup);

  const nodesGroup = document.createElementNS(SVG_NS, 'g');
  layout.nodes.forEach((node) => {
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'bst-node');
    g.setAttribute('transform', `translate(${node.x}, ${node.y})`);
    g.dataset.value = String(node.value);

    const circle = document.createElementNS(SVG_NS, 'circle');
    circle.setAttribute('r', '22');
    circle.setAttribute('class', 'bst-node-circle');

    const text = document.createElementNS(SVG_NS, 'text');
    text.setAttribute('class', 'bst-node-label');
    text.textContent = String(node.value);

    g.appendChild(circle);
    g.appendChild(text);
    g.addEventListener('click', () => {
      els.input.value = String(node.value);
      els.input.focus();
    });
    nodesGroup.appendChild(g);
  });
  els.svg.appendChild(nodesGroup);
}

function animatePath(path, finalClass, stepDelay = 260) {
  path.forEach((val, idx) => {
    const timer = setTimeout(() => {
      const nodeEl = els.svg.querySelector(`.bst-node[data-value="${val}"]`);
      if (nodeEl) {
        if (idx === path.length - 1 && finalClass) {
          nodeEl.classList.add(finalClass);
        } else {
          nodeEl.classList.add('visited');
        }
      }
      if (idx > 0) {
        const prev = path[idx - 1];
        const edgeEl = els.svg.querySelector(`.bst-edge[data-from="${prev}"][data-to="${val}"]`);
        if (edgeEl) edgeEl.classList.add('edge-visited');
      }
    }, idx * stepDelay);
    animTimers.push(timer);
  });
}

function handleInsert(e) {
  e.preventDefault();
  clearAnimations();
  const res = tree.insert(els.input.value);
  if (!res.inserted) {
    if (res.reason === 'duplicate') {
      setStatus(t('statusDuplicate', { val: res.value }), 'is-warn');
      animatePath(res.path, 'not-found', 220);
    } else {
      setStatus(t('statusInvalid'), 'is-error');
    }
    return;
  }
  renderTree();
  setStatus(t('statusInserted', { val: res.value, path: res.path.join(' → ') }), 'is-success');
  animatePath(res.path, 'found', 200);
  els.input.value = '';
  els.input.focus();
}

function handleFind() {
  clearAnimations();
  const res = tree.find(els.input.value);
  if (res.reason === 'invalid') {
    setStatus(t('statusInvalid'), 'is-error');
    return;
  }
  if (res.found) {
    setStatus(t('statusFound', { val: res.value, path: res.path.join(' → ') }), 'is-success');
    animatePath(res.path, 'found', 280);
  } else {
    setStatus(t('statusNotFound', { val: res.value, path: res.path.join(' → ') || '-' }), 'is-error');
    animatePath(res.path, 'not-found', 280);
  }
}

function handleDelete() {
  clearAnimations();
  const res = tree.delete(els.input.value);
  if (res.reason === 'invalid') {
    setStatus(t('statusInvalid'), 'is-error');
    return;
  }
  if (!res.deleted) {
    setStatus(t('statusDeleteMissing', { val: res.value }), 'is-error');
    animatePath(res.path, 'not-found', 240);
    return;
  }
  renderTree();
  if (res.replacement !== null) {
    setStatus(t('statusDeletedReplaced', { val: res.value, rep: res.replacement }), 'is-warn');
    const repNode = els.svg.querySelector(`.bst-node[data-value="${res.replacement}"]`);
    if (repNode) repNode.classList.add('found');
  } else {
    setStatus(t('statusDeleted', { val: res.value }), 'is-warn');
  }
  els.input.value = '';
}

function handleRandom() {
  clearAnimations();
  tree.clear();
  const pool = new Set();
  const count = 9 + Math.floor(Math.random() * 4);
  while (pool.size < count) {
    pool.add(5 + Math.floor(Math.random() * 91));
  }
  pool.forEach((v) => tree.insert(v));
  renderTree();
  setStatus(t('statusRandom', { count: pool.size }), 'is-success');
}

function handleRebalance() {
  clearAnimations();
  tree.rebalance();
  renderTree();
  const stats = tree.getStats();
  setStatus(t('statusRebalanced', { height: stats.height }), 'is-success');
}

function handleClear() {
  clearAnimations();
  tree.clear();
  renderTree();
  setStatus(t('statusCleared'), '');
}

function handleTraversal(btn) {
  const order = btn.dataset.order;
  clearAnimations();
  const values = tree.traverse(order);
  if (values.length === 0) {
    setStatus(t('statusTraverseEmpty'), 'is-warn');
    return;
  }
  activeTraversalBtn = btn;
  btn.classList.add('active');
  setStatus(t('statusTraverseResult', { label: btn.textContent, list: values.join(', ') }), '');

  values.forEach((val, idx) => {
    const timer = setTimeout(() => {
      const nodeEl = els.svg.querySelector(`.bst-node[data-value="${val}"]`);
      if (nodeEl) {
        nodeEl.classList.add(idx === values.length - 1 ? 'found' : 'visited');
      }
    }, idx * 320);
    animTimers.push(timer);
  });
}

els.form.addEventListener('submit', handleInsert);
els.findBtn.addEventListener('click', handleFind);
els.deleteBtn.addEventListener('click', handleDelete);
els.randomBtn.addEventListener('click', handleRandom);
els.rebalanceBtn.addEventListener('click', handleRebalance);
els.clearBtn.addEventListener('click', handleClear);
els.traversalBtns.forEach((btn) => {
  btn.addEventListener('click', () => handleTraversal(btn));
});

window.addEventListener('playground:langchange', () => {
  clearAnimations();
  setStatus(t('statusReady'), '');
});

renderTree();
