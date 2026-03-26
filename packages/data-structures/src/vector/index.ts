/* 
顺序表
操作：增加，删除，读取
*/
class Vector<T> {
  private size: number;
  private count: number;
  private data: (T | undefined)[];

  constructor(size: number) {
    this.size = size;
    this.count = 0;
    this.data = new Array<T | undefined>(size);
  }

  get capacity(): number {
    return this.size;
  }

  get length(): number {
    return this.count;
  }

  // 容量调整
  private _resize(newSize: number): boolean {
    if (newSize < this.count) return false;
    const newData = new Array<T | undefined>(newSize);
    for (let i = 0; i < this.count; i++) {
      newData[i] = this.data[i];
    }
    this.data = newData;
    this.size = newSize;
    return true;
  }

  // 扩容
  private _expand() {
    if (this.isfull()) {
      const newSize = this.size === 0 ? 1 : this.size * 2;
      this._resize(newSize);
    }
  }

  // 判满
  isfull() {
    return this.count === this.size;
  }

  // 判空
  isEmpty() {
    return this.count === 0;
  }

  // 清空
  clear() {
    for (let i = 0; i < this.count; i++) {
      this.data[i] = undefined;
    }
    this.count = 0;
  }

  // 访问
  get(idx: number): T | undefined {
    if (idx < 0 || idx >= this.count) return;
    return this.data[idx];
  }

  // 插入
  insert(idx: number, value: T) {
    if (idx < 0 || idx > this.count) return;
    this._expand();
    for (let i = this.count - 1; i >= idx; i--) {
      this.data[i + 1] = this.data[i];
    }
    this.data[idx] = value;
    this.count++;
  }

  // 删除
  delete(idx: number): T | undefined {
    if (this.isEmpty()) return;
    if (idx < 0 || idx >= this.count) return;
    const result = this.data[idx];
    for (let i = idx + 1; i < this.count; i++) {
      this.data[i - 1] = this.data[i];
    }
    this.data[this.count - 1] = undefined;
    this.count--;
    return result;
  }

  // 压入
  push(value: T) {
    this._expand();
    this.data[this.count] = value;
    this.count++;
  }

  // 弹出
  pop(): T | undefined {
    if (this.isEmpty()) return;
    const result = this.data[this.count - 1];
    this.data[this.count - 1] = undefined;
    this.count--;
    return result;
  }

  // 包含
  includes(value: T): boolean {
    for (let i = 0; i < this.count; i++) {
      if (value === this.data[i]) {
        return true;
      }
    }
    return false;
  }

  // 查找
  indexOf(value: T): number {
    for (let i = 0; i < this.count; i++) {
      if (value === this.data[i]) {
        return i;
      }
    }
    return -1;
  }

  // 遍历
  forEach(cb: (item: T, index: number, vector: Vector<T>) => any) {
    for (let i = 0; i < this.count; i++) {
      cb(this.data[i]!, i, this);
    }
  }
}

export default Vector;
