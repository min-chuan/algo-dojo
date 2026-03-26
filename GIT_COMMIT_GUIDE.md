# Git Commit 规范化指南

本项目配置了完整的 Git Commit 规范化工具链，确保所有提交消息遵循一致的格式。

## 工具链组成

1. **Commitlint** - 强制执行 Conventional Commits 规范
2. **Husky** - Git hooks 自动化
3. **Commitizen** - 交互式 commit 消息生成
4. **lint-staged** - 只对暂存文件进行检查和格式化
5. **Changesets** - 版本管理和 changelog 生成（新增）

> **注意**：Changesets 用于版本管理，与现有的提交规范完美集成。请参考 [VERSIONING_GUIDE.md](./VERSIONING_GUIDE.md) 了解详细的使用方法。

## 使用方法

### 1. 常规提交（推荐）

使用 Commitizen 进行交互式提交：

```bash
# 方法1：使用 npm script
pnpm commit

# 方法2：直接使用 git-cz
npx git-cz

# 方法3：使用 git cz（如果配置了别名）
git cz
```

### 2. 手动提交

如果你熟悉 Conventional Commits 规范，也可以手动提交：

```bash
git commit -m "feat: add new feature"
```

## Commit 消息格式

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### 常用类型 (type)

- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整（不影响功能）
- `refactor`: 代码重构（既不是新功能也不是 bug 修复）
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动
- `perf`: 性能优化
- `ci`: CI/CD相关
- `revert`: 回滚提交
- `build`: 构建相关

### 示例

```bash
# 添加新功能
feat: add user authentication

# 修复 bug
fix: resolve memory leak in cache

# 文档更新
docs: update API documentation

# 代码重构
refactor: simplify data processing logic

# 带范围的提交
feat(api): add pagination support
```

## 自动化检查

### Pre-commit Hook

在提交前会自动运行：

1. **ESLint** - 代码质量检查
2. **Prettier** - 代码格式化

### Commit-msg Hook

提交时会自动验证 commit 消息格式是否符合规范。

## 配置说明

### 主要配置文件

1. **`commitlint.config.js`** - Commitlint 规则配置
2. **`.czrc`** - Commitizen 配置
3. **`lint-staged.config.js`** - lint-staged 配置
4. **`eslint.config.js`** - ESLint v9 配置
5. **`.husky/`** - Husky hooks 目录

### 自定义规则

如果需要修改 commit 类型或规则，请编辑 `commitlint.config.js` 文件。

## 常见问题

### 1. 提交被拒绝

如果提交被拒绝，请检查：

- Commit 消息格式是否正确
- 代码是否符合 ESLint 规则
- 是否有语法错误

### 2. 跳过检查（不推荐）

在特殊情况下可以跳过检查：

```bash
git commit -m "message" --no-verify
```

### 3. 修改上次提交

```bash
git commit --amend
# 然后按照常规流程操作
```

## 最佳实践

1. **保持提交小而专注** - 每个提交只做一件事
2. **使用描述性的提交消息** - 说明做了什么，而不是怎么做的
3. **遵循类型规范** - 使用标准的 commit 类型
4. **定期提交** - 不要积累大量更改

## 版本管理

本项目使用 Changesets 进行版本管理。主要特点：

- **锁定版本策略**：所有包使用相同的版本号
- **自动化 changelog**：根据 Conventional Commits 自动生成变更日志
- **语义化版本**：遵循 SemVer 规范

### 基本工作流

1. 开发功能并提交代码（遵循 Conventional Commits）
2. 运行 `pnpm changeset` 创建版本变更记录
3. 运行 `pnpm version` 更新版本号和生成 changelog
4. 提交版本更新并打标签

详细指南请参考：[VERSIONING_GUIDE.md](./VERSIONING_GUIDE.md)

## 参考链接

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Commitlint](https://commitlint.js.org/)
- [Commitizen](https://github.com/commitizen/cz-cli)
- [Husky](https://typicode.github.io/husky/)
- [Changesets](https://github.com/changesets/changesets)
- [语义化版本](https://semver.org/)
