/**
 * 链表节点
 */
export class ListNode<T> {
  val: T | undefined;
  next: ListNode<T> | null;

  constructor(val?: T, next?: ListNode<T>) {
    this.val = val;
    this.next = next || null;
  }
}

/**
 * 单链表
 */
export class LinkedList<T> {
  head: ListNode<T>;
  constructor() {
    this.head = new ListNode<T>();
  }
}
