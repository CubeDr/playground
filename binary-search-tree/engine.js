function normalizeValue(raw) {
  if (raw === null || raw === undefined || String(raw).trim() === '') {
    return null;
  }
  const num = Number(raw);
  if (!Number.isFinite(num)) {
    return null;
  }
  return Object.is(num, -0) ? 0 : num;
}

class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export class BinarySearchTree {
  constructor(initialValues = []) {
    this.root = null;
    if (Array.isArray(initialValues)) {
      initialValues.forEach((v) => this.insert(v));
    }
  }

  insert(rawValue) {
    const value = normalizeValue(rawValue);
    if (value === null) {
      return { inserted: false, reason: 'invalid', path: [], value: null };
    }

    const path = [];
    if (!this.root) {
      this.root = new BSTNode(value);
      path.push(value);
      return { inserted: true, path, value };
    }

    let current = this.root;
    while (current) {
      path.push(current.value);
      if (value === current.value) {
        return { inserted: false, reason: 'duplicate', path, value };
      }
      if (value < current.value) {
        if (!current.left) {
          current.left = new BSTNode(value);
          path.push(value);
          return { inserted: true, path, value };
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = new BSTNode(value);
          path.push(value);
          return { inserted: true, path, value };
        }
        current = current.right;
      }
    }

    return { inserted: false, reason: 'unknown', path, value };
  }

  find(rawValue) {
    const value = normalizeValue(rawValue);
    if (value === null) {
      return { found: false, reason: 'invalid', path: [], value: null };
    }

    const path = [];
    let current = this.root;
    while (current) {
      path.push(current.value);
      if (value === current.value) {
        return { found: true, path, value };
      }
      current = value < current.value ? current.left : current.right;
    }
    return { found: false, reason: 'missing', path, value };
  }

  delete(rawValue) {
    const value = normalizeValue(rawValue);
    if (value === null) {
      return { deleted: false, reason: 'invalid', path: [], value: null, replacement: null };
    }

    const path = [];
    let deleted = false;
    let replacement = null;

    const removeNode = (node, target) => {
      if (!node) return null;
      path.push(node.value);

      if (target < node.value) {
        node.left = removeNode(node.left, target);
        return node;
      }
      if (target > node.value) {
        node.right = removeNode(node.right, target);
        return node;
      }

      deleted = true;
      if (!node.left && !node.right) {
        return null;
      }
      if (!node.left) {
        replacement = node.right.value;
        return node.right;
      }
      if (!node.right) {
        replacement = node.left.value;
        return node.left;
      }

      // Two children: replace with inorder successor (smallest in right subtree)
      let successor = node.right;
      while (successor.left) {
        successor = successor.left;
      }
      replacement = successor.value;
      node.value = successor.value;
      node.right = removeNode(node.right, successor.value);
      return node;
    };

    this.root = removeNode(this.root, value);
    return {
      deleted,
      reason: deleted ? null : 'missing',
      path,
      value,
      replacement,
    };
  }

  traverse(order = 'inorder') {
    const result = [];
    if (!this.root) return result;

    if (order === 'preorder') {
      const visit = (node) => {
        if (!node) return;
        result.push(node.value);
        visit(node.left);
        visit(node.right);
      };
      visit(this.root);
      return result;
    }

    if (order === 'postorder') {
      const visit = (node) => {
        if (!node) return;
        visit(node.left);
        visit(node.right);
        result.push(node.value);
      };
      visit(this.root);
      return result;
    }

    if (order === 'levelorder') {
      const queue = [this.root];
      while (queue.length > 0) {
        const node = queue.shift();
        result.push(node.value);
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
      return result;
    }

    // Default: inorder
    const visit = (node) => {
      if (!node) return;
      visit(node.left);
      result.push(node.value);
      visit(node.right);
    };
    visit(this.root);
    return result;
  }

  rebalance() {
    const sorted = this.traverse('inorder');
    const buildBalanced = (lo, hi) => {
      if (lo > hi) return null;
      const mid = Math.floor((lo + hi) / 2);
      const node = new BSTNode(sorted[mid]);
      node.left = buildBalanced(lo, mid - 1);
      node.right = buildBalanced(mid + 1, hi);
      return node;
    };
    this.root = buildBalanced(0, sorted.length - 1);
    return sorted;
  }

  clear() {
    this.root = null;
  }

  getStats() {
    if (!this.root) {
      return { count: 0, height: 0, min: null, max: null };
    }

    let count = 0;
    const heightOf = (node) => {
      if (!node) return 0;
      count += 1;
      return 1 + Math.max(heightOf(node.left), heightOf(node.right));
    };
    const height = heightOf(this.root);

    let minNode = this.root;
    while (minNode.left) minNode = minNode.left;
    let maxNode = this.root;
    while (maxNode.right) maxNode = maxNode.right;

    return {
      count,
      height,
      min: minNode.value,
      max: maxNode.value,
    };
  }

  /**
   * Assign non-overlapping coordinates using inorder rank for X and depth for Y.
   */
  computeLayout(options = {}) {
    const nodeSpacingX = options.nodeSpacingX || 62;
    const levelHeight = options.levelHeight || 78;
    const paddingX = options.paddingX || 52;
    const paddingY = options.paddingY || 48;

    const nodes = [];
    const edges = [];

    if (!this.root) {
      return {
        nodes,
        edges,
        width: 720,
        height: 320,
      };
    }

    let rank = 0;
    let maxDepth = 0;
    const coordMap = new Map();

    const assign = (node, depth) => {
      if (!node) return;
      assign(node.left, depth + 1);
      const x = paddingX + rank * nodeSpacingX;
      const y = paddingY + depth * levelHeight;
      rank += 1;
      if (depth > maxDepth) maxDepth = depth;
      const entry = { value: node.value, x, y, depth };
      coordMap.set(node.value, entry);
      nodes.push(entry);
      assign(node.right, depth + 1);
    };
    assign(this.root, 0);

    const collectEdges = (node) => {
      if (!node) return;
      const parent = coordMap.get(node.value);
      if (node.left) {
        const child = coordMap.get(node.left.value);
        edges.push({ from: parent.value, to: child.value, x1: parent.x, y1: parent.y, x2: child.x, y2: child.y });
        collectEdges(node.left);
      }
      if (node.right) {
        const child = coordMap.get(node.right.value);
        edges.push({ from: parent.value, to: child.value, x1: parent.x, y1: parent.y, x2: child.x, y2: child.y });
        collectEdges(node.right);
      }
    };
    collectEdges(this.root);

    const rawWidth = paddingX * 2 + Math.max(0, rank - 1) * nodeSpacingX;
    const rawHeight = paddingY * 2 + maxDepth * levelHeight;
    const minWidth = 720;
    const offsetX = rawWidth < minWidth ? (minWidth - rawWidth) * 0.5 : 0;

    if (offsetX > 0) {
      nodes.forEach((n) => { n.x += offsetX; });
      edges.forEach((e) => { e.x1 += offsetX; e.x2 += offsetX; });
    }

    return {
      nodes,
      edges,
      width: Math.max(minWidth, rawWidth),
      height: Math.max(320, rawHeight),
    };
  }
}
