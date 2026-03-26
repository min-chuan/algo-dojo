# Algo Dojo - 数据结构与算法练习道场

一个完整的TypeScript数据结构与算法学习项目，包含多个包、示例和练习应用。

## 项目结构

```
algo-dojo/
├── packages/                    # 核心包
│   ├── data-structures/        # 数据结构实现
│   ├── algorithms/             # 算法实现
│   └── utils/                  # 工具函数
├── examples/                   # 使用示例
├── my-app/                     # 练习应用
├── docs/                       # 生成的文档
└── 配置文件
```

## 核心包

### @algo-dojo/data-structures

数据结构实现库，包含：

- 链表（单向链表）
- 更多数据结构待实现（栈、队列、树、图等）

### @algo-dojo/algorithms

算法实现库，包含：

- 排序算法（快速排序）
- 更多算法待实现（搜索、动态规划等）

### @algo-dojo/utils

工具函数库，包含：

- 类型检查函数
- 数学工具函数

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 构建所有包

```bash
pnpm build
```

### 运行示例

```bash
cd examples
pnpm dev
```

### 运行练习应用

```bash
cd my-app
pnpm dev
```

### 生成文档

```bash
pnpm docs
```

### 查看文档

```bash
pnpm docs:serve
```

## 使用示例

### 导入包

```typescript
import { SinglyLinkedList } from '@algo-dojo/data-structures';
import { SortingAlgorithms } from '@algo-dojo/algorithms';
import { isNumber, isPrimeNumber } from '@algo-dojo/utils';
```

### 使用链表

```typescript
const list = new SinglyLinkedList<number>();
list.append(1);
list.append(2);
list.append(3);
list.prepend(0);

console.log(list.toArray()); // [0, 1, 2, 3]
console.log(list.size()); // 4
console.log(list.contains(2)); // true
```

### 使用排序算法

```typescript
const array = [64, 34, 25, 12, 22, 11, 90];
const sorted = SortingAlgorithms.quickSortArray([...array]);
console.log(sorted); // [11, 12, 22, 25, 34, 64, 90]
```

### 使用工具函数

```typescript
console.log(isNumber(42)); // true
console.log(isNumber('hello')); // false
console.log(isPrimeNumber(17)); // true
console.log(isPrimeNumber(10)); // false
```

## 开发指南

### 添加新的数据结构

1. 在 `packages/data-structures/src/` 下创建新目录
2. 实现数据结构和类型定义
3. 更新 `packages/data-structures/src/index.ts` 导出
4. 编写测试用例

### 添加新的算法

1. 在 `packages/algorithms/src/` 下创建新目录
2. 实现算法和类型定义
3. 更新 `packages/algorithms/src/index.ts` 导出
4. 编写测试用例

### 运行测试

```bash
pnpm test
```

### 代码检查

```bash
pnpm lint
```

### 代码格式化

```bash
pnpm format
```

## 开发问题解决

在开发过程中，你可能会遇到 TypeScript 在 `src` 目录中生成 `.js`、`.js.map`、`.d.ts`、`.d.ts.map` 文件的问题。这会使开发环境变得混乱。

### 解决方案

我们已经实施了以下措施来防止这个问题：

1. **更新了 `.gitignore`**：添加了规则来忽略 `src` 目录中的生成文件
2. **配置了 VS Code**：创建了 `.vscode/settings.json` 来隐藏和排除生成的文件
3. **提供了检查脚本**：`prevent-tsc-in-src.js` 可以检查配置和检测问题

详细解决方案请查看 [DEVELOPMENT_TIPS.md](./DEVELOPMENT_TIPS.md)。

### 常见命令

```bash
# 检查 TypeScript 配置和生成的文件
node prevent-tsc-in-src.js

# 清理所有生成的文件
pnpm run clean

# 重新构建项目
pnpm run build
```

## 技术栈

- **语言**: TypeScript 5.7+
- **包管理**: pnpm 10+
- **构建工具**: tsup
- **测试框架**: Jest
- **代码检查**: ESLint
- **代码格式化**: Prettier
- **文档生成**: TypeDoc

## 许可证

MIT License
