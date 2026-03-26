#!/usr/bin/env node

/**
 * 这个脚本用于防止 TypeScript 编译器在 src 目录中生成文件
 * 它会检查 tsconfig.json 配置，确保输出目录正确设置为 dist
 */

const fs = require('fs');
const path = require('path');

const packages = [
  'packages/data-structures',
  'packages/algorithms',
  'packages/utils',
  'examples',
  'my-app'
];

function checkTsConfig (pkgPath) {
  const tsconfigPath = path.join(pkgPath, 'tsconfig.json');

  if (!fs.existsSync(tsconfigPath)) {
    console.log(`❌ ${pkgPath}: 没有找到 tsconfig.json`);
    return false;
  }

  try {
    const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf8'));

    // 检查 outDir 是否设置为 dist
    const outDir = tsconfig.compilerOptions?.outDir;
    if (outDir && outDir !== './dist') {
      console.log(`⚠️  ${pkgPath}: outDir 设置为 "${outDir}"，建议设置为 "./dist"`);
    } else if (!outDir) {
      console.log(`⚠️  ${pkgPath}: 没有设置 outDir，TypeScript 可能会在 src 目录中生成文件`);
    } else {
      console.log(`✅ ${pkgPath}: outDir 正确设置为 "./dist"`);
    }

    return true;
  } catch (error) {
    console.log(`❌ ${pkgPath}: 无法解析 tsconfig.json: ${error.message}`);
    return false;
  }
}

function checkForGeneratedFiles (pkgPath) {
  const srcPath = path.join(pkgPath, 'src');

  if (!fs.existsSync(srcPath)) {
    console.log(`ℹ️  ${pkgPath}: 没有 src 目录`);
    return;
  }

  const generatedFiles = [];

  function walkDir (dir) {
    const files = fs.readdirSync(dir);

    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        walkDir(filePath);
      } else if (
        file.endsWith('.js') ||
        file.endsWith('.js.map') ||
        file.endsWith('.d.ts') ||
        file.endsWith('.d.ts.map')
      ) {
        generatedFiles.push(filePath);
      }
    }
  }

  try {
    walkDir(srcPath);

    if (generatedFiles.length > 0) {
      console.log(`❌ ${pkgPath}: 在 src 目录中找到 ${generatedFiles.length} 个生成的文件`);
      console.log('   建议运行: npm run clean 或 pnpm run clean');
    } else {
      console.log(`✅ ${pkgPath}: src 目录中没有生成的文件`);
    }
  } catch (error) {
    console.log(`⚠️  ${pkgPath}: 无法检查 src 目录: ${error.message}`);
  }
}

console.log('🔍 检查 TypeScript 配置和生成的文件...\n');

let hasIssues = false;

for (const pkg of packages) {
  console.log(`\n📦 检查 ${pkg}:`);
  console.log('─'.repeat(50));

  const configOk = checkTsConfig(pkg);
  checkForGeneratedFiles(pkg);

  if (!configOk) {
    hasIssues = true;
  }
}

console.log('\n' + '='.repeat(50));
console.log('📋 总结:');

if (hasIssues) {
  console.log('❌ 发现一些问题，请检查上面的警告和错误信息');
  console.log('\n💡 建议:');
  console.log('1. 确保所有 tsconfig.json 文件中的 outDir 设置为 "./dist"');
  console.log('2. 运行 pnpm run clean 清理所有生成的文件');
  console.log('3. 检查 .gitignore 文件是否包含对 src 目录中生成文件的忽略规则');
  console.log('4. 检查 VS Code 设置，确保不会在 src 目录中生成文件');
  process.exit(1);
} else {
  console.log('✅ 所有配置看起来都正确！');
  console.log('\n💡 提示:');
  console.log('1. 使用 pnpm run build 在 dist 目录中构建项目');
  console.log('2. 使用 pnpm run dev 进行开发（监听模式）');
  console.log('3. 使用 pnpm run clean 清理生成的文件');
  process.exit(0);
}