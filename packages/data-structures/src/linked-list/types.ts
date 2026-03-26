/**
 * 链表节点接口
 */
export interface LinkedListNode<T> {
  value: T;
  next: LinkedListNode<T> | null;
}

/**
 * 链表接口
 */
export interface LinkedList<T> {
  /**
   * 获取链表长度
   */
  get length(): number;

  /**
   * 判断链表是否为空
   */
  get isEmpty(): boolean;

  /**
   * 在链表头部添加元素
   * @param value 要添加的值
   */
  prepend(value: T): void;

  /**
   * 在链表尾部添加元素
   * @param value 要添加的值
   */
  append(value: T): void;

  /**
   * 在指定位置插入元素
   * @param value 要插入的值
   * @param position 插入位置（从0开始）
   * @throws {Error} 当位置无效时抛出错误
   */
  insertAt(value: T, position: number): void;

  /**
   * 获取指定位置的元素
   * @param position 位置（从0开始）
   * @returns 该位置的元素值
   * @throws {Error} 当位置无效时抛出错误
   */
  get(position: number): T | null;

  /**
   * 查找元素的位置
   * @param value 要查找的值
   * @returns 元素的位置，如果未找到则返回-1
   */
  indexOf(value: T): number;

  /**
   * 删除指定位置的元素
   * @param position 位置（从0开始）
   * @returns 被删除的元素值
   * @throws {Error} 当位置无效时抛出错误
   */
  removeAt(position: number): T | null;

  /**
   * 删除第一个匹配的元素
   * @param value 要删除的值
   * @returns 是否删除成功
   */
  remove(value: T): boolean;

  /**
   * 清空链表
   */
  clear(): void;

  /**
   * 将链表转换为数组
   */
  toArray(): T[];

  /**
   * 反转链表
   */
  reverse(): void;
}
