/**
 * Meta Bridge Graph Core Logic (Advanced)
 * Author: ZertCihuy
 * License: GPL-3.0
 */

export type NodeId = string | number;

export interface GraphNode<T = any> {
  id: NodeId;
  metadata: T;
  tags?: string[];
}

export interface GraphEdge<T = any> {
  from: NodeId;
  to: NodeId;
  relation: string;
  weight?: number;
  metadata?: T;
}

export type GraphEventListener = (event: GraphEvent) => void;

export interface GraphEvent {
  type: 'NODE_ADDED' | 'NODE_REMOVED' | 'EDGE_ADDED' | 'EDGE_REMOVED' | 'DATA_CHANGED';
  payload: any;
}

export type Middleware<T> = (data: T) => T | Promise<T>;

export class MetaBridgeGraph<N = any, E = any> {
  protected nodes: Map<NodeId, GraphNode<N>> = new Map();
  protected edges: GraphEdge<E>[] = [];
  private listeners: Set<GraphEventListener> = new Set();
  private nodeMiddleware: Middleware<GraphNode<N>>[] = [];

  // --- Middleware System ---
  useNodeMiddleware(mw: Middleware<GraphNode<N>>): void {
    this.nodeMiddleware.push(mw);
  }

  // --- Utility Features ---
  
  /**
   * Detects if there's a cycle in the graph (Direct Acyclic Graph check)
   */
  hasCycle(): boolean {
    const visited = new Set<NodeId>();
    const recStack = new Set<NodeId>();

    const isCyclicUtil = (id: NodeId): boolean => {
      if (recStack.has(id)) return true;
      if (visited.has(id)) return false;

      visited.add(id);
      recStack.add(id);

      const neighbors = this.getNeighbors(id);
      for (const neighbor of neighbors) {
        if (isCyclicUtil(neighbor)) return true;
      }

      recStack.delete(id);
      return false;
    };

    for (const node of this.nodes.keys()) {
      if (isCyclicUtil(node)) return true;
    }
    return false;
  }

  /**
   * Clones the entire graph instance
   */
  clone(): MetaBridgeGraph<N, E> {
    const newGraph = new MetaBridgeGraph<N, E>();
    this.nodes.forEach(n => newGraph.addNode({ ...n }));
    this.edges.forEach(e => newGraph.addEdge({ ...e }));
    return newGraph;
  }

  // --- Node Management (Updated with Middleware) ---
  async addNode(node: GraphNode<N>): Promise<void> {
    if (this.nodes.has(node.id)) throw new Error(`Node with id ${node.id} already exists`);
    
    let processedNode = node;
    for (const mw of this.nodeMiddleware) {
      processedNode = await mw(processedNode);
    }

    this.nodes.set(processedNode.id, processedNode);
    this.emit('NODE_ADDED', processedNode);
  }

  removeNode(id: NodeId): void {
    if (this.nodes.delete(id)) {
      this.edges = this.edges.filter(e => e.from !== id && e.to !== id);
      this.emit('NODE_REMOVED', id);
    }
  }

  // --- Edge Management ---
  addEdge(edge: GraphEdge<E>): void {
    if (!this.nodes.has(edge.from) || !this.nodes.has(edge.to)) {
      throw new Error("Source or Target node not found");
    }
    this.edges.push(edge);
    this.emit('EDGE_ADDED', edge);
  }

  // --- Analysis Tools ---
  findShortestPath(startId: NodeId, endId: NodeId): NodeId[] | null {
    // Dijkstra algorithm implementation placeholder
    console.log(`Searching path from ${startId} to ${endId}...`);
    return null; 
  }

  getNeighbors(id: NodeId): NodeId[] {
    return this.edges
      .filter(e => e.from === id)
      .map(e => e.to);
  }

  // --- Data Access ---
  exportJSON(): string {
    return JSON.stringify({
      nodes: Array.from(this.nodes.values()),
      edges: this.edges
    });
  }

  importJSON(json: string): void {
    const data = JSON.parse(json);
    data.nodes.forEach((n: any) => this.addNode(n));
    data.edges.forEach((e: any) => this.addEdge(e));
    this.emit('DATA_CHANGED', data);
  }
}
