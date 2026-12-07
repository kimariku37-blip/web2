# 第11回 Web技術Ⅱ まとめ
# 非同期処理（setTimeout・setInterval・Promise・async/await）

---

# この授業のゴール

✅ 同期処理と非同期処理の違いを理解する

✅ setTimeoutを使えるようになる

✅ setIntervalを使えるようになる

✅ Promiseを理解する

✅ async / awaitでPromiseの結果を取得できるようになる

---

# 1. 同期処理と非同期処理

## 同期処理

上から順番に実行する。

```javascript
console.log("A");
console.log("B");
console.log("C");
```

結果

```text
A
B
C
```

前の処理が終わるまで次へ進まない。

---

## 非同期処理

時間のかかる処理を待たずに次へ進む。

```javascript
setTimeout(() => {
    console.log("B");
}, 3000);

console.log("A");
```

結果

```text
A

3秒後

B
```

---

## 非同期処理が使われる場面

- ガチャアプリ
- タイマー
- SNS投稿
- 天気予報取得
- 動画読み込み

---

# 2. setTimeout

## 役割

指定した時間後に1回だけ実行

---

## 書き方

```javascript
setTimeout(関数, 時間);
```

例

```javascript
function showMessage() {
    console.log("3秒経過");
}

setTimeout(showMessage, 3000);
```

---

## ミリ秒

| 時間 | 値 |
|--------|--------|
| 1秒 | 1000 |
| 3秒 | 3000 |
| 5秒 | 5000 |

---

## 間違いやすい

✅

```javascript
setTimeout(showMessage, 3000);
```

❌

```javascript
setTimeout(showMessage(), 3000);
```

---

# 3. clearTimeout

## 役割

予約した処理をキャンセル

---

```javascript
const timerId = setTimeout(showMessage, 3000);

clearTimeout(timerId);
```

---

## 流れ

```text
予約
↓
clearTimeout
↓
キャンセル
↓
実行されない
```

---

# 4. アロー関数

## 書き方

```javascript
() => {

}
```

---

次とほぼ同じ

```javascript
function() {

}
```

---

例

```javascript
button.addEventListener("click", () => {
    console.log("クリック");
});
```

意味

```text
クリックされた
↓
アロー関数実行
↓
中の処理を順番に実行
```

---

# 5. setInterval

## 役割

一定時間ごとに繰り返し実行

---

```javascript
setInterval(関数, 時間);
```

例

```javascript
function countUp() {
    console.log("1秒");
}

setInterval(countUp, 1000);
```

---

結果

```text
1秒
1秒
1秒
...
```

---

## setTimeoutとの違い

### setTimeout

```javascript
setTimeout()
```

1回だけ

---

### setInterval

```javascript
setInterval()
```

何回も繰り返し

---

# 6. 変数と組み合わせる

```javascript
let count = 0;

function countUp() {
    count++;
    console.log(count);
}

setInterval(countUp, 1000);
```

---

結果

```text
1
2
3
4
...
```

---

## count++

```javascript
count++;
```

は

```javascript
count = count + 1;
```

と同じ

---

# 7. clearInterval

## 役割

setIntervalを停止する

---

```javascript
const intervalId = setInterval(countUp, 1000);

clearInterval(intervalId);
```

---

例

```javascript
let count = 0;

function countUp() {
    count++;

    if (count === 5) {
        clearInterval(intervalId);
    }
}

const intervalId = setInterval(countUp, 1000);
```

結果

```text
1
2
3
4
5
```

で停止

---

# 8. ガチャアプリでの利用

## 演出

```javascript
intervalId = setInterval(changeItem, 100);
```

0.1秒ごとに実行

---

## 結果表示

```javascript
setTimeout(showResult, 3000);
```

3秒後に実行

---

## 結果表示時

```javascript
clearInterval(intervalId);
```

演出停止

---

# 9. Promise

## Promiseとは

将来取得できる結果を表すオブジェクト

---

例

```javascript
const promise = new Promise(function(resolve, reject) {

});
```

---

# Promiseの状態

| 状態 | 意味 |
|--------|--------|
| pending | 処理中 |
| fulfilled | 成功 |
| rejected | 失敗 |

---

図

```text
pending
  │
  ├─ fulfilled
  │
  └─ rejected
```

---

# 10. resolveとreject

## resolve

成功

```javascript
resolve("伝説の剣");
```

↓

```text
fulfilled
```

---

## reject

失敗

```javascript
reject("エラー");
```

↓

```text
rejected
```

---

# 11. PromiseとsetTimeout

```javascript
const promise = new Promise(function(resolve) {

    function complete() {
        resolve("取得完了");
    }

    setTimeout(complete, 3000);
});
```

---

流れ

```text
Promise作成
↓
pending
↓
3秒後
↓
resolve
↓
fulfilled
```

---

# 12. Promiseを返す関数

```javascript
function getItem() {
    return new Promise(function(resolve) {

        setTimeout(() => {
            resolve("伝説の剣");
        }, 3000);

    });
}
```

---

実行

```javascript
const result = getItem();
```

---

resultの中身

```text
Promise
```

※文字列ではない

---

# 13. async

## 書き方

```javascript
async function showItem() {

}
```

---

役割

### ① awaitが使える

```javascript
await
```

を使用可能

---

### ② 戻り値がPromise

```javascript
async function getName() {
    return "勇者";
}
```

↓

```text
Promise { fulfilled }
```

---

# 14. await

## 書き方

```javascript
const result = await getItem();
```

---

意味

```text
Promise取得
↓
結果が出るまで待つ
↓
結果を取り出す
```

---

# 15. async / await

```javascript
async function showItem() {

    const result = await getItem();

    console.log(result);

}
```

---

結果

```text
伝説の剣
```

---

# 16. awaitあり・なし

## awaitなし

```javascript
const result = getItem();

console.log(result);
```

結果

```text
Promise { pending }
```

---

## awaitあり

```javascript
const result = await getItem();

console.log(result);
```

結果

```text
伝説の剣
```

---

# 17. awaitで全体が止まるわけではない

```javascript
async function showItem() {

    console.log("A");

    const result = await getItem();

    console.log("B");
}

showItem();

console.log("C");
```

結果

```text
A
C

3秒後

B
```

---

ポイント

```javascript
await
```

は

その関数の中だけ待つ

---

# 18. wait関数

```javascript
function wait(ms) {

    return new Promise(function(resolve) {

        setTimeout(resolve, ms);

    });

}
```

---

使用例

```javascript
await wait(1000);
```

↓

```text
1秒待つ
```

---

# 19. 複数の非同期処理

```javascript
async function start() {

    console.log("3");

    await wait(1000);

    console.log("2");

    await wait(1000);

    console.log("1");

    await wait(1000);

    console.log("スタート！");
}
```

---

結果

```text
3
↓
2
↓
1
↓
スタート！
```

---

# 20. この授業で覚える超重要事項

## タイマー

```javascript
setTimeout()
```

一定時間後に1回実行

---

```javascript
clearTimeout()
```

予約をキャンセル

---

```javascript
setInterval()
```

一定時間ごとに繰り返し

---

```javascript
clearInterval()
```

繰り返し停止

---

## Promise

```javascript
new Promise()
```

Promise作成

---

```javascript
resolve()
```

成功

---

```javascript
reject()
```

失敗

---

## async / await

```javascript
async
```

非同期関数を作る

---

```javascript
await
```

Promiseの結果を待つ

---

## 最重要パターン

```javascript
async function showItem() {

    const result = await getItem();

    console.log(result);

}
```

試験ではこの形を理解していればかなり強い。