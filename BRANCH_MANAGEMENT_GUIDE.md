# 分支管理指南

## 1. 简介

### 1.1 项目概述

algo-dojo 是一个 TypeScript 数据结构与算法学习项目，采用 monorepo 结构，使用 pnpm workspace 管理多个包。

### 1.2 为什么需要分支管理

- **代码隔离**：不同功能在不同分支开发，互不干扰
- **版本控制**：明确区分开发、测试、生产环境
- **团队协作**：多人并行开发，减少冲突
- **质量保证**：通过分支流程确保代码质量

### 1.3 与现有工具链集成

本项目已配置完整的开发工具链：

- **Changesets**：版本管理和 changelog 生成
- **Commitizen**：交互式提交消息生成
- **Commitlint**：提交消息规范检查
- **Husky**：Git hooks 自动化
- **Conventional Commits**：提交消息规范

## 2. 分支策略

### 2.1 分支类型

#### **main 分支**

- **用途**：稳定版本分支，包含可发布的代码
- **保护规则**：只接受合并，禁止直接推送
- **版本标签**：每个提交都应打上版本标签（vX.Y.Z）
- **来源**：从 release 分支合并

#### **develop 分支**（推荐）

- **用途**：主要开发分支，集成所有功能
- **状态**：包含最新开发代码，可能不稳定
- **来源**：从 main 分支创建，接收 feature 分支合并

#### **feature/\* 分支**

- **用途**：功能开发分支
- **命名**：`feature/描述性名称`（如 `feature/linked-list-implementation`）
- **生命周期**：短期存在，功能完成后删除
- **来源**：从 develop 分支创建

#### **bugfix/\* 分支**

- **用途**：问题修复分支
- **命名**：`bugfix/简短描述`（如 `bugfix/memory-leak`）
- **来源**：
  - 从 develop 分支创建（修复开发中的 bug）
  - 从 main 分支创建（修复生产环境 bug，hotfix）

#### **release/\* 分支**

- **用途**：版本发布准备分支
- **命名**：`release/vX.Y.Z`（如 `release/v1.0.0`）
- **生命周期**：版本发布后删除
- **来源**：从 develop 分支创建

### 2.2 分支关系图

```
main (稳定版本)
    ↑
release/vX.Y.Z (版本准备)
    ↑
develop (开发集成)
    ↑
feature/* (功能开发)
bugfix/* (问题修复)
```

## 3. 与 Changesets 集成的工作流

### 3.1 完整工作流程图

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   feature/*     │───▶│    develop      │───▶│   release/*     │───▶│      main       │
│                 │    │                 │    │                 │    │                 │
│ • 开发功能      │    │ • 集成测试      │    │ • 最终测试      │    │ • 稳定版本      │
│ • pnpm changeset│    │ • 积累changeset │    │ • pnpm version  │    │ • 打标签        │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 3.2 功能开发流程

#### 步骤 1：创建功能分支

```bash
# 切换到 develop 分支
git checkout develop
git pull origin develop

# 创建功能分支
git checkout -b feature/linked-list-implementation
```

#### 步骤 2：开发功能

1. 编写代码，遵循项目编码规范
2. 添加测试用例
3. 更新文档（如果需要）

#### 步骤 3：提交代码

```bash
# 使用 Commitizen 交互式提交（推荐）
pnpm commit

# 或手动提交（遵循 Conventional Commits）
git add .
git commit -m "feat(linked-list): implement doubly linked list"
```

#### 步骤 4：创建 Changeset

```bash
# 创建变更记录
pnpm changeset

# 按照提示操作：
# 1. 选择要更新的包（所有包将一起更新）
# 2. 选择版本更新类型（patch/minor/major）
# 3. 输入变更描述
```

#### 步骤 5：合并到 develop

```bash
# 切换到 develop 分支
git checkout develop
git pull origin develop

# 合并功能分支（使用 --no-ff 保留分支历史）
git merge --no-ff feature/linked-list-implementation

# 删除功能分支
git branch -d feature/linked-list-implementation

# 推送到远程
git push origin develop
```

### 3.3 版本发布流程

#### 步骤 1：创建 release 分支

```bash
# 确保 develop 分支是最新的
git checkout develop
git pull origin develop

# 创建 release 分支
git checkout -b release/v1.0.0
```

#### 步骤 2：更新版本

```bash
# 运行 Changesets 更新版本
pnpm version

# 这个命令会：
# 1. 根据 .changeset/ 目录下的文件更新版本号
# 2. 生成/更新 CHANGELOG.md 文件
# 3. 删除已处理的 changeset 文件
```

#### 步骤 3：最终测试

1. 运行完整测试套件
2. 检查构建是否成功
3. 验证文档更新

#### 步骤 4：合并到 main

```bash
# 切换到 main 分支
git checkout main
git pull origin main

# 合并 release 分支
git merge --no-ff release/v1.0.0

# 打版本标签
git tag v1.0.0

# 推送到远程
git push origin main
git push origin v1.0.0
```

#### 步骤 5：同步到 develop

```bash
# 切换到 develop 分支
git checkout develop
git pull origin develop

# 合并 main 分支的变更
git merge main

# 推送到远程
git push origin develop
```

#### 步骤 6：清理 release 分支

```bash
# 删除本地 release 分支
git branch -d release/v1.0.0

# 删除远程 release 分支
git push origin --delete release/v1.0.0
```

### 3.4 紧急修复流程（Hotfix）

#### 步骤 1：创建 hotfix 分支

```bash
# 从 main 分支创建
git checkout main
git pull origin main
git checkout -b hotfix/critical-bug
```

#### 步骤 2：修复问题

1. 修复 bug
2. 添加测试用例
3. 创建 changeset（选择 patch 版本）

#### 步骤 3：发布紧急版本

```bash
# 更新版本
pnpm version

# 合并到 main
git checkout main
git merge --no-ff hotfix/critical-bug
git tag v1.0.1
git push origin main v1.0.1

# 同步到 develop
git checkout develop
git merge main
git push origin develop

# 清理分支
git branch -d hotfix/critical-bug
```

## 4. 具体操作指南

### 4.1 分支管理命令速查

#### 创建分支

```bash
# 从当前分支创建新分支
git checkout -b 分支名称

# 从特定分支创建新分支
git checkout -b 新分支名称 源分支名称
```

#### 切换分支

```bash
# 切换到已存在的分支
git checkout 分支名称

# 创建并切换到新分支
git checkout -b 新分支名称
```

#### 查看分支

```bash
# 查看本地分支
git branch

# 查看所有分支（包括远程）
git branch -a

# 查看分支最后提交
git branch -v
```

#### 合并分支

```bash
# 合并分支（保留分支历史）
git merge --no-ff 分支名称

# 合并分支（快速前进）
git merge 分支名称
```

#### 删除分支

```bash
# 删除本地分支（已合并）
git branch -d 分支名称

# 强制删除本地分支
git branch -D 分支名称

# 删除远程分支
git push origin --delete 分支名称
```

### 4.2 Changesets 命令速查

```bash
# 创建变更记录
pnpm changeset

# 查看变更状态
pnpm changelog

# 更新版本号
pnpm version

# 创建预发布版本
pnpm version:pre

# 发布包（如果配置了发布）
pnpm publish
```

### 4.3 提交规范

#### 提交类型

- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建过程或辅助工具变动
- `perf`: 性能优化
- `ci`: CI/CD 相关
- `revert`: 回滚提交

#### 提交示例

```bash
# 新功能
git commit -m "feat(linked-list): add reverse method"

# 修复 bug
git commit -m "fix(cache): resolve memory leak issue"

# 文档更新
git commit -m "docs: update API documentation"

# 代码重构
git commit -m "refactor(sorting): simplify quick sort implementation"
```

## 5. 场景示例

### 5.1 新功能开发：实现双向链表

#### 初始状态

- 当前版本：v0.1.0
- 当前分支：develop

#### 操作步骤

```bash
# 1. 创建功能分支
git checkout -b feature/doubly-linked-list develop

# 2. 开发代码
# - 创建 src/data-structures/src/linked-list/doubly-linked-list.ts
# - 添加测试用例
# - 更新导出文件

# 3. 提交代码
pnpm commit
# 选择类型：feat
# 范围：linked-list
# 描述：implement doubly linked list

# 4. 创建 changeset
pnpm changeset
# 选择包：@algo-dojo/data-structures
# 版本类型：minor
# 描述：Add doubly linked list implementation

# 5. 合并到 develop
git checkout develop
git merge --no-ff feature/doubly-linked-list
git push origin develop
```

### 5.2 Bug 修复：修复快速排序内存泄漏

#### 初始状态

- 生产版本：v1.0.0
- 发现内存泄漏问题

#### 操作步骤

```bash
# 1. 创建 hotfix 分支
git checkout main
git checkout -b hotfix/quicksort-memory-leak

# 2. 修复问题
# - 修改 packages/algorithms/src/sorting/quick-sort.ts
# - 添加测试用例验证修复

# 3. 提交代码
pnpm commit
# 选择类型：fix
# 范围：sorting
# 描述：fix memory leak in quick sort implementation

# 4. 创建 changeset
pnpm changeset
# 选择包：@algo-dojo/algorithms
# 版本类型：patch
# 描述：Fix memory leak in quick sort algorithm

# 5. 发布紧急版本
pnpm version  # 版本更新为 v1.0.1

# 6. 合并到 main
git checkout main
git merge --no-ff hotfix/quicksort-memory-leak
git tag v1.0.1
git push origin main v1.0.1

# 7. 同步到 develop
git checkout develop
git merge main
git push origin develop
```

### 5.3 版本发布：从 v0.1.0 到 v0.2.0

#### 初始状态

- develop 分支积累了多个 features 和 changesets
- 准备发布新版本

#### 操作步骤

```bash
# 1. 创建 release 分支
git checkout develop
git checkout -b release/v0.2.0

# 2. 更新版本
pnpm version
# 根据 changesets 自动更新为 v0.2.0
# 生成 CHANGELOG.md

# 3. 最终测试
pnpm test
pnpm build
pnpm lint

# 4. 合并到 main
git checkout main
git merge --no-ff release/v0.2.0
git tag v0.2.0
git push origin main v0.2.0

# 5. 同步到 develop
git checkout develop
git merge main
git push origin develop

# 6. 清理 release 分支
git branch -d release/v0.2.0
```

## 6. 最佳实践

### 6.1 分支命名规范

- 使用小写字母和连字符（kebab-case）
- 描述性名称，清晰表达分支用途
- 避免使用特殊字符和空格

**推荐命名：**

- `feature/user-authentication`
- `bugfix/login-error`
- `release/v1.2.3`
- `hotfix/critical-security-issue`

### 6.2 提交规范

- 每个提交只做一件事
- 提交消息清晰描述做了什么
- 遵循 Conventional Commits 规范
- 及时创建 changeset

### 6.3 代码审查

- 所有合并到 develop 和 main 的代码都应经过审查
- 使用 Pull Request 流程
- 审查要点：代码质量、测试覆盖、文档更新

### 6.4 版本管理

- 遵循语义化版本（SemVer）
- 定期发布，避免积累大量变更
- 保持 changelog 更新和准确
- 版本标签与发布分支一致

### 6.5 团队协作

- 定期同步分支状态
- 及时删除已合并的分支
- 沟通变更和依赖关系
- 共享知识和最佳实践

## 7. 故障排除

### 7.1 常见问题

#### 问题 1：合并冲突

**场景**：合并分支时出现冲突
**解决**：

```bash
# 1. 查看冲突文件
git status

# 2. 手动解决冲突
# 编辑标记为冲突的文件

# 3. 标记冲突已解决
git add 冲突文件

# 4. 继续合并
git commit
```

#### 问题 2：Changeset 文件冲突

**场景**：多人同时创建 changeset 文件
**解决**：

```bash
# 1. 拉取最新代码
git pull origin develop

# 2. 解决文件冲突
# .changeset/ 目录下的文件冲突需要手动合并

# 3. 重新运行 changeset（如果需要）
pnpm changeset
```

#### 问题 3：版本回滚

**场景**：需要回退到之前的版本
**解决**：

```bash
# 1. 查看版本历史
git log --oneline --graph

# 2. 回滚到特定提交
git revert <commit-hash>

# 3. 或重置到特定版本（谨慎使用）
git reset --hard <commit-hash>
```

#### 问题 4：分支同步问题

**场景**：develop 分支落后于 main 分支
**解决**：

```bash
# 1. 更新 develop 分支
git checkout develop
git pull origin develop

# 2. 合并 main 分支的变更
git merge main

# 3. 解决冲突（如果有）
# 4. 推送到远程
git push origin develop
```

### 7.2 工具问题

#### Husky hooks 失效

```bash
# 重新安装 husky
pnpm prepare

# 或手动修复
rm -rf .husky
pnpm husky install
```

#### Changesets 配置问题

检查 `.changeset/config.json` 文件：

```json
{
  "baseBranch": "main", // 确保正确配置基础分支
  "fixed": [["@algo-dojo/algorithms", "@algo-dojo/data-structures", "@algo-dojo/utils"]]
}
```

## 8. 附录

### 8.1 命令速查表

| 操作           | 命令                                     |
| -------------- | ---------------------------------------- |
| 创建功能分支   | `git checkout -b feature/名称 develop`   |
| 创建修复分支   | `git checkout -b bugfix/描述 develop`    |
| 创建发布分支   | `git checkout -b release/vX.Y.Z develop` |
| 创建紧急修复   | `git checkout -b hotfix/描述 main`       |
| 合并分支       | `git merge --no-ff 分支名称`             |
| 删除分支       | `git branch -d 分支名称`                 |
| 打标签         | `git tag vX.Y.Z`                         |
| 创建 changeset | `pnpm changeset`                         |
| 更新版本       | `pnpm version`                           |

### 8.2 配置文件说明

#### `.changeset/config.json`

```json
{
  "baseBranch": "main", // 基础分支
  "fixed": [["包1", "包2"]], // 锁定版本包组
  "access": "public", // 发布访问权限
  "updateInternalDependencies": "patch" // 内部依赖更新策略
}
```

#### `package.json` 相关脚本

```json
{
  "scripts": {
    "commit": "git-cz", // 交互式提交
    "changeset": "changeset", // 创建变更记录
    "version": "changeset version" // 更新版本
  }
}
```

### 8.
