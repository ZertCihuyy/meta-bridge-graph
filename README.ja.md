# 🕸️ Meta Bridge Graph (日本語)

![バージョン](https://img.shields.io/badge/version-1.0.1-blue.svg)
![ライセンス](https://img.shields.io/badge/license-MIT-green.svg)
![TypeScript](https://img.shields.io/badge/language-TypeScript-blue.svg)

**Meta Bridge Graph (MBG)** は、開発者体験を最優先に設計された高性能なグラフ管理ライブラリです。複雑なメタデータ構造と、**フロントエンド**および**バックエンド**環境での実用的な実装との架け橋となるよう設計されています。

---

## 📖 目次
1. [コアコンセプト](#コアコンセプト)
2. [高度な機能](#高度な機能)
3. [インストール](#インストール)
4. [API リファレンス](#api-リファレンス)
    - [コアエンジン](#コアエンジン)
    - [バックエンドモジュール](#バックエンドモジュール)
    - [フロントエンドモジュール](#フロントエンドモジュール)
5. [高度な使用パターン](#高度な使用パターン)
6. [多言語サポート](#多言語サポート)

---

## 🧠 コアコンセプト

MBG は、以下の 3 つのレイヤーで構成される「ハイブリッド・アーキテクチャ」を採用しています。
- **Core**: グラフ操作、サイクル検出、イベントのための純粋なロジック。環境に依存しません。
- **Backend**: Node.js 専用。ファイルシステム (FS) による永続化と DB 同期ツールが含まれます。
- **Frontend**: ブラウザ向けに最適化。Canvas レンダリングとリアクティブな検索が含まれます。

---

## 🌟 高度な機能

### 1. 型安全なジェネリクス
ノードとエッジに独自のメタデータ構造を定義し、VSCode で 100% の IntelliSense サポートを享受できます。
### 2. 非同期ミドルウェアシステム
データがグラフの状態に反映される前に、変換やバリデーションを実行。自動タイムスタンプ付与やスキーマチェックに最適です。
### 3. Pub/Sub イベントシステム
グラフのあらゆる変更にリアクション。UI フレームワークやロギングシステムと簡単に統合できます。
### 4. サイクル検出 (DAG チェック)
最適化された DFS アルゴリズムを使用して循環依存関係を検出し、無限ループを防ぎます。

---

## 🚀 インストール

```bash
npm install meta-bridge-graph
```

---

## 🛠 API リファレンス

### コアエンジン

```typescript
import { MetaBridgeGraph } from 'meta-bridge-graph';

interface MyNode { name: string }
const mbg = new MetaBridgeGraph<MyNode>();

// ミドルウェア
mbg.useNodeMiddleware(async (node) => {
  return { ...node, tags: ['認証済み'] };
});

// イベントリスナー
mbg.on(event => {
  if (event.type === 'NODE_ADDED') console.log('新規ノード:', event.payload.id);
});

await mbg.addNode({ id: '1', metadata: { name: 'ルート' } });
```

---

## 🌍 多言語サポート
- [English](./README.md)
- [Bahasa Indonesia](./README.id.md)

## 👤 著者
**ZertCihuy**

## 📄 ライセンス
このプロジェクトは **MIT ライセンス**の下で提供されています。
