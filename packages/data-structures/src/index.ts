/**
 * @algo-dojo/data-structures - 数据结构实现库
 *
 * 这个包提供了常用的数据结构实现，包括链表、栈、队列、树、图等。
 * 所有实现都使用TypeScript编写，具有完整的类型定义。
 */

// 链表
export * from './linked-list';

// 栈（待实现）
// export * from './stack';

// 队列（待实现）
// export * from './queue';

// 树（待实现）
// export * from './tree';

// 图（待实现）
// export * from './graph';

// 哈希表（待实现）
// export * from './hash-table';

// 堆（待实现）
// export * from './heap';

/**
 * 数据结构类型
 */
export type {
  // 链表类型
  LinkedList,
  LinkedListNode,
} from './linked-list';

/**
 * 数据结构类
 */
export {
  // 链表
  SinglyLinkedList,
  createLinkedList,
  LinkedListUtils,
} from './linked-list';

/**
 * 工具函数
 */
export const DataStructureUtils = {
  /**
   * 判断值是否为有效的数据结构
   * @param value 要检查的值
   * @returns 是否为有效的数据结构
   */
  isValidStructure(value: any): boolean {
    return (
      value !== null &&
      value !== undefined &&
      typeof value === 'object' &&
      ('length' in value || 'size' in value || 'isEmpty' in value)
    );
  },

  /**
   * 比较两个数据结构是否相等
   * @param ds1 第一个数据结构
   * @param ds2 第二个数据结构
   * @returns 是否相等
   */
  areEqual(ds1: any, ds2: any): boolean {
    if (ds1 === ds2) return true;
    if (!ds1 || !ds2) return false;

    // 如果都有toArray方法，比较数组
    if (typeof ds1.toArray === 'function' && typeof ds2.toArray === 'function') {
      const arr1 = ds1.toArray();
      const arr2 = ds2.toArray();
      return JSON.stringify(arr1) === JSON.stringify(arr2);
    }

    // 如果都有length属性，比较长度
    if ('length' in ds1 && 'length' in ds2) {
      return ds1.length === ds2.length;
    }

    return false;
  },
};
