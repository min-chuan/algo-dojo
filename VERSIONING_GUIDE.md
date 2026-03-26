# 版本管理指南

本项目使用 [Changesets](https://github.com/changesets/changesets) 进行版本管理，这是一个专门为 monorepo 设计的版本管理工具。

## 工具链组成

1. **Changesets** - 版本管理和 changelog 生成
2. **Conventional Commits** - 提交消息规范（已配置）
3. **锁定版本策略** - 所有包使用相同的版本号

## 版本管理流程

### 1. 开发阶段

正常开发代码并提交，遵循 Conventional Commits 规范：

```bash
# 使用 Commitizen 交互式提交
pnpm commit

# 或手动提交
git commit -m "feat: add new feature"
```

### 2. 创建 Changeset

当您准备发布新版本时，需要创建 changeset 文件：

```bash
# 交互式创建 changeset
pnpm changeset

# 或直接创建
pnpm changeset add
```

系统会提示您：

1. 选择要更新的包（所有包将一起更新）
2. 选择版本更新类型（major/minor/patch）
3. 输入变更描述

### 3. 更新版本

创建 changeset 后，运行以下命令更新版本：

```bash
# 更新版本号和生成 changelog
pnpm version
```

这个命令会：

1. 根据 changeset 文件更新所有包的版本号
2. 生成/更新 CHANGELOG.md 文件
3. 删除已处理的 changeset 文件

### 4. 提交版本更新

```bash
git add .
git commit -m "chore: release v1.0.0"
git tag v1.0.0
git push origin main --tags
```

## 版本策略

### 锁定版本模式

本项目使用**锁定版本**策略，这意味着：

- 所有包（@algo-dojo/algorithms、@algo-dojo/data-structures、@algo-dojo/utils）使用相同的版本号
- 版本更新时，所有包一起更新
- 包之间的依赖关系自动保持同步

### 版本号规则

遵循 [语义化版本（SemVer）](https://semver.org/) 规范：

- **MAJOR** 版本（X.0.0）：不兼容的 API 变更
- **MINOR** 版本（0.X.0）：向下兼容的功能性新增
- **PATCH** 版本（0.0.X）：向下兼容的问题修复

## 常用命令

### 版本管理

```bash
# 创建 changeset
pnpm changeset

# 更新版本
pnpm version

# 查看 changeset 状态
pnpm changelog

# 创建预发布版本
pnpm version:pre
```

### 开发工作流

```bash
# 完整发布流程示例
pnpm changeset      # 创建 changeset
pnpm version        # 更新版本
pnpm build          # 构建所有包
git add .           # 提交变更
git commit -m "chore: release v1.0.0"
git tag v1.0.0      # 打标签
```

## Changeset 文件格式

Changeset 文件位于 `.changeset/` 目录，格式如下：

```markdown
---
'@algo-dojo/algorithms': patch
'@algo-dojo/data-structures': patch
'@algo-dojo/utils': patch
---

描述本次变更的内容，这将被写入 CHANGELOG.md
```

## 与现有工具的集成

### Git 提交规范

Changesets 与 Conventional Commits 完全兼容，您现有的提交规范无需更改。

### Husky Hooks

现有的 pre-commit 和 commit-msg hooks 继续工作，确保代码质量和提交消息规范。

### Monorepo 管理

Changesets 与 pnpm workspace 完美集成，自动处理包之间的依赖关系。

## 配置文件说明

### `.changeset/config.json`

```json
{
  "changelog": "@changesets/cli/changelog",
  "commit": false,
  "fixed": [["@algo-dojo/algorithms", "@algo-dojo/data-structures", "@algo-dojo/utils"]],
  "linked": [],
  "access": "public",
  "baseBranch": "main",
  "updateInternalDependencies": "patch"
}
```

- **fixed**: 定义锁定版本的包组
- **access**: 发布访问权限（public 表示公开包）
- **updateInternalDependencies**: 内部依赖更新策略

## 最佳实践

1. **及时创建 changeset**：完成一个功能或修复后立即创建 changeset
2. **清晰的变更描述**：提供有意义的描述，这将成为 changelog 的一部分
3. **定期发布**：积累几个 changeset 后就可以发布新版本
4. **版本号有意义**：根据变更类型选择合适的版本号更新

## 常见问题

### 1. 如何回滚版本？

```bash
# 回滚 git 提交
git revert <commit-hash>

# 删除标签
git tag -d v1.0.0
git push origin :refs/tags/v1.0.0
```

### 2. 如何查看版本历史？

```bash
# 查看 git 标签
git tag -l

# 查看某个版本的变更
git show v1.0.0
```

### 3. 如何跳过版本更新？

如果不希望某些提交触发版本更新，可以在提交消息中使用 `skip` 范围：

```bash
git commit -m "docs: update README [skip release]"
```

## 参考链接

- [Changesets 文档](https://github.com/changesets/changesets)
- [语义化版本](https://semver.org/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [pnpm workspace](https://pnpm.io/workspaces)
