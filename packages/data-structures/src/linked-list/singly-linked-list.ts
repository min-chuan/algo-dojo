import { LinkedList, LinkedListNode } from './types';

/**
 * 单向链表节点实现
 */
class SinglyLinkedListNode<T> implements LinkedListNode<T> {
  constructor(
    public value: T,
    public next: SinglyLinkedListNode<T> | null = null
  ) {}
}

/**
 * 单向链表实现
 */
export class SinglyLinkedList<T> implements LinkedList<T> {
  private head: SinglyLinkedListNode<T> | null = null;
  private tail: SinglyLinkedListNode<T> | null = null;
  private _length = 0;

  /**
   * 获取链表长度
   */
  get length(): number {
    return this._length;
  }

  /**
   * 获取链表长度（兼容性方法）
   */
  size(): number {
    return this._length;
  }

  /**
   * 判断链表是否为空
   */
  get isEmpty(): boolean {
    return this._length === 0;
  }

  /**
   * 检查链表是否包含指定值
   * @param value 要检查的值
   * @returns 是否包含
   */
  contains(value: T): boolean {
    return this.indexOf(value) !== -1;
  }

  /**
   * 获取链表头部节点
   * @returns 头部节点或null
   */
  getHead(): SinglyLinkedListNode<T> | null {
    return this.head;
  }

  /**
   * 获取链表尾部节点
   * @returns 尾部节点或null
   */
  getTail(): SinglyLinkedListNode<T> | null {
    return this.tail;
  }

  /**
   * 在链表头部添加元素
   * @param value 要添加的值
   */
  prepend(value: T): void {
    const newNode = new SinglyLinkedListNode(value);

    if (this.isEmpty) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }

    this._length++;
  }

  /**
   * 在链表尾部添加元素
   * @param value 要添加的值
   */
  append(value: T): void {
    const newNode = new SinglyLinkedListNode(value);

    if (this.isEmpty) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail!.next = newNode;
      this.tail = newNode;
    }

    this._length++;
  }

  /**
   * 在指定位置插入元素
   * @param value 要插入的值
   * @param position 插入位置（从0开始）
   * @throws {Error} 当位置无效时抛出错误
   */
  insertAt(value: T, position: number): void {
    if (position < 0 || position > this._length) {
      throw new Error(
        `Invalid position: ${position}. Position must be between 0 and ${this._length}`
      );
    }

    if (position === 0) {
      this.prepend(value);
      return;
    }

    if (position === this._length) {
      this.append(value);
      return;
    }

    const newNode = new SinglyLinkedListNode(value);
    let current = this.head;
    let previous: SinglyLinkedListNode<T> | null = null;
    let index = 0;

    while (index < position) {
      previous = current;
      current = current!.next;
      index++;
    }

    previous!.next = newNode;
    newNode.next = current;
    this._length++;
  }

  /**
   * 获取指定位置的元素
   * @param position 位置（从0开始）
   * @returns 该位置的元素值
   * @throws {Error} 当位置无效时抛出错误
   */
  get(position: number): T | null {
    if (position < 0 || position >= this._length) {
      throw new Error(
        `Invalid position: ${position}. Position must be between 0 and ${this._length - 1}`
      );
    }

    let current = this.head;
    let index = 0;

    while (index < position) {
      current = current!.next;
      index++;
    }

    return current!.value;
  }

  /**
   * 查找元素的位置
   * @param value 要查找的值
   * @returns 元素的位置，如果未找到则返回-1
   */
  indexOf(value: T): number {
    let current = this.head;
    let index = 0;

    while (current !== null) {
      if (current.value === value) {
        return index;
      }
      current = current.next;
      index++;
    }

    return -1;
  }

  /**
   * 删除指定位置的元素
   * @param position 位置（从0开始）
   * @returns 被删除的元素值
   * @throws {Error} 当位置无效时抛出错误
   */
  removeAt(position: number): T | null {
    if (position < 0 || position >= this._length) {
      throw new Error(
        `Invalid position: ${position}. Position must be between 0 and ${this._length - 1}`
      );
    }

    if (position === 0) {
      return this.removeFirst();
    }

    if (position === this._length - 1) {
      return this.removeLast();
    }

    let current = this.head;
    let previous: SinglyLinkedListNode<T> | null = null;
    let index = 0;

    while (index < position) {
      previous = current;
      current = current!.next;
      index++;
    }

    previous!.next = current!.next;
    this._length--;

    return current!.value;
  }

  /**
   * 删除第一个匹配的元素
   * @param value 要删除的值
   * @returns 是否删除成功
   */
  remove(value: T): boolean {
    if (this.isEmpty) {
      return false;
    }

    if (this.head!.value === value) {
      this.removeFirst();
      return true;
    }

    let current = this.head;
    let previous: SinglyLinkedListNode<T> | null = null;

    while (current !== null && current.value !== value) {
      previous = current;
      current = current.next;
    }

    if (current === null) {
      return false;
    }

    if (current === this.tail) {
      this.tail = previous;
    }

    previous!.next = current.next;
    this._length--;
    return true;
  }

  /**
   * 清空链表
   */
  clear(): void {
    this.head = null;
    this.tail = null;
    this._length = 0;
  }

  /**
   * 将链表转换为数组
   */
  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;

    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }

    return result;
  }

  /**
   * 反转链表
   */
  reverse(): void {
    if (this._length <= 1) {
      return;
    }

    let previous: SinglyLinkedListNode<T> | null = null;
    let current = this.head;
    let next: SinglyLinkedListNode<T> | null = null;

    this.tail = this.head;

    while (current !== null) {
      next = current.next;
      current.next = previous;
      previous = current;
      current = next;
    }

    this.head = previous;
  }

  /**
   * 删除第一个元素
   * @private
   */
  private removeFirst(): T | null {
    if (this.isEmpty) {
      return null;
    }

    const removedValue = this.head!.value;

    if (this._length === 1) {
      this.head = null;
      this.tail = null;
    } else {
      this.head = this.head!.next;
    }

    this._length--;
    return removedValue;
  }

  /**
   * 删除最后一个元素
   * @private
   */
  private removeLast(): T | null {
    if (this.isEmpty) {
      return null;
    }

    if (this._length === 1) {
      return this.removeFirst();
    }

    let current = this.head;
    let previous: SinglyLinkedListNode<T> | null = null;

    while (current!.next !== null) {
      previous = current;
      current = current!.next;
    }

    const removedValue = current!.value;
    previous!.next = null;
    this.tail = previous;
    this._length--;

    return removedValue;
  }
}
