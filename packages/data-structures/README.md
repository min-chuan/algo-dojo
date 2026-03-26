# @algo-dojo/data-structures

数据结构实现库 - 包含链表、栈、队列、树、图等常用数据结构

## 安装

```bash
npm install @algo-dojo/data-structures
# 或
yarn add @algo-dojo/data-structures
# 或
pnpm add @algo-dojo/data-structures
```

## 功能特性

- ✅ 完整的TypeScript类型定义
- ✅ 支持ESM和CommonJS模块
- ✅ 详细的API文档
- ✅ 单元测试覆盖
- ✅ 浏览器和Node.js环境支持

## 数据结构列表

### 已实现

- [x] 单向链表 (Singly Linked List)

### 计划实现

- [ ] 栈 (Stack)
- [ ] 队列 (Queue)
- [ ] 双向链表 (Doubly Linked List)
- [ ] 循环链表 (Circular Linked List)
- [ ] 二叉树 (Binary Tree)
- [ ] 二叉搜索树 (Binary Search Tree)
- [ ] 堆 (Heap)
- [ ] 哈希表 (Hash Table)
- [ ] 图 (Graph)

## 使用方法

### 链表

#### 创建链表

```typescript
import { createLinkedList, SinglyLinkedList } from '@algo-dojo/data-structures';

// 方法1: 使用工厂函数
const list1 = createLinkedList([1, 2, 3, 4, 5]);

// 方法2: 直接实例化
const list2 = new SinglyLinkedList<number>();
list2.append(1);
list2.append(2);
list2.append(3);
```

#### 基本操作

```typescript
import { SinglyLinkedList } from '@algo-dojo/data-structures';

const list = new SinglyLinkedList<number>();

// 添加元素
list.append(1); // 在尾部添加
list.prepend(0); // 在头部添加
list.insertAt(2, 2); // 在指定位置插入

// 获取元素
console.log(list.get(0)); // 0
console.log(list.length); // 3
console.log(list.isEmpty); // false

// 查找元素
console.log(list.indexOf(2)); // 2

// 删除元素
list.removeAt(1); // 删除位置1的元素
list.remove(2); // 删除值为2的元素

// 转换为数组
const array = list.toArray(); // [0]

// 反转链表
list.reverse();
```

#### 工具函数

```typescript
import { LinkedListUtils, createLinkedList } from '@algo-dojo/data-structures';

const list1 = createLinkedList([1, 2, 3]);
const list2 = createLinkedList([4, 5, 6]);

// 合并链表
const merged = LinkedListUtils.merge(list1, list2);
console.log(merged.toArray()); // [1, 2, 3, 4, 5, 6]

// 判断链表是否有环
const hasCycle = LinkedListUtils.hasCycle(list1.head);
console.log(hasCycle); // false

// 找到链表中间节点
const middle = LinkedListUtils.findMiddle(list1.head);
console.log(middle?.value); // 2
```

### 通用工具函数

```typescript
import { DataStructureUtils } from '@algo-dojo/data-structures';

const list1 = createLinkedList([1, 2, 3]);
const list2 = createLinkedList([1, 2, 3]);

// 判断是否为有效的数据结构
console.log(DataStructureUtils.isValidStructure(list1)); // true

// 比较两个数据结构是否相等
console.log(DataStructureUtils.areEqual(list1, list2)); // true
```

## API 文档

完整的API文档可以通过以下命令生成：

```bash
cd packages/data-structures
pnpm run docs
```

生成的文档将保存在 `docs/` 目录中。

## 开发

### 构建

```bash
pnpm run build
```

### 测试

```bash
pnpm run test
```

### 代码检查

```bash
pnpm run lint
```

### 代码格式化

```bash
pnpm run format
```

## 许可证

MIT
