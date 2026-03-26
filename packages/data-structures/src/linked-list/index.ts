import { SinglyLinkedList } from './singly-linked-list';
import { LinkedListNode } from './types';

export * from './types';
export * from './singly-linked-list';

/**
 * 创建单向链表
 * @template T 链表元素类型
 * @param initialValues 初始值数组（可选）
 * @returns 单向链表实例
 */
export function createLinkedList<T>(initialValues: T[] = []): SinglyLinkedList<T> {
  const list = new SinglyLinkedList<T>();
  initialValues.forEach((value: T) => list.append(value));
  return list;
}

/**
 * 链表工具函数
 */
export const LinkedListUtils = {
  /**
   * 合并两个链表
   * @template T 链表元素类型
   * @param list1 第一个链表
   * @param list2 第二个链表
   * @returns 合并后的新链表
   */
  merge<T>(list1: SinglyLinkedList<T>, list2: SinglyLinkedList<T>): SinglyLinkedList<T> {
    const merged = new SinglyLinkedList<T>();

    // 添加第一个链表的元素
    const arr1 = list1.toArray();
    arr1.forEach((value: T) => merged.append(value));

    // 添加第二个链表的元素
    const arr2 = list2.toArray();
    arr2.forEach((value: T) => merged.append(value));

    return merged;
  },

  /**
   * 判断链表是否有环
   * @template T 链表元素类型
   * @param head 链表头节点
   * @returns 是否有环
   */
  hasCycle<T>(head: LinkedListNode<T> | null): boolean {
    if (!head || !head.next) {
      return false;
    }

    let slow: LinkedListNode<T> | null = head;
    let fast: LinkedListNode<T> | null = head;

    while (fast && fast.next) {
      slow = slow!.next;
      fast = fast.next.next;

      if (slow === fast) {
        return true;
      }
    }

    return false;
  },

  /**
   * 找到链表的中间节点
   * @template T 链表元素类型
   * @param head 链表头节点
   * @returns 中间节点
   */
  findMiddle<T>(head: LinkedListNode<T> | null): LinkedListNode<T> | null {
    if (!head) {
      return null;
    }

    let slow: LinkedListNode<T> | null = head;
    let fast: LinkedListNode<T> | null = head;

    while (fast && fast.next) {
      slow = slow!.next;
      fast = fast.next.next;
    }

    return slow;
  },
};
