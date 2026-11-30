# 探索者作成アプリ 学習まとめ

## 作成したもの

クトゥルフ神話TRPG風の探索者作成アプリを作成した。

ユーザーが

- 名前
- 年齢
- 性別
- 職業
- 能力値
- 人物設定
- 画像

を入力し、「探索者を作成する」を押すと探索者シートを自動生成する。【1-5e7814】【2-0ad184】

---

# 使用したファイル構成

## index.html

画面を作るファイル。

- 入力画面
- 結果画面

の2つを作成した。【1-5e7814】

---

## style.css

見た目を整えるファイル。

- 背景色
- 文字色
- ボタン
- 能力値表示
- 画像サイズ

などを設定した。【3-112b3d】

---

## script.js

アプリの処理を書くファイル。

- 入力値取得
- 入力チェック
- SAN・HP・MP計算
- 画像プレビュー
- 画面切り替え

を担当している。【2-0ad184】

---

# JavaScriptで学んだこと

## querySelector()

HTMLの部品を取得する。

```javascript
const nameInput =
    document.querySelector("#name");
```

id="name"

の入力欄を取得している。【2-0ad184】【1-5e7814】

---

## value

入力された値を取得する。

```javascript
const name =
    nameInput.value;
```

入力欄の中身を取得できる。

---

## textContent

文字を書き込む。

```javascript
resultName.textContent = name;
```

結果画面に名前を表示している。【2-0ad184】

---

# 入力チェック

## 名前が空欄か確認

```javascript
if (name === "") {
    return;
}
```

空欄なら処理を止める。【2-0ad184】

---

## 名前の長さ確認

```javascript
if (name.length > 10)
```

10文字を超えたらエラー。【2-0ad184】

---

## 数値の範囲確認

```javascript
isValidInteger(age, 15, 100)
```

年齢が15〜100の整数か確認している。【2-0ad184】

---

# 自作関数

## isValidInteger()

```javascript
function isValidInteger(
  value,
  min,
  max
)
```

整数かどうかと、

```text
最小値 <= 値 <= 最大値
```

を確認する関数。【2-0ad184】

---

# return の意味

今回一番重要だった部分。

```javascript
return;
```

は

```text
関数をここで終了する
```

という意味。

例

```javascript
if (name === "") {

    errorMessage.textContent =
        "名前を入力してください";

    return;
}
```

↓

```text
名前が空
↓
エラー表示
↓
処理終了
↓
その先は実行しない
```

入力チェックで何度も使用した。【2-0ad184】

---

# Number()

文字列を数値へ変換する。

```javascript
Number(age)
```

例

```javascript
"20"
↓
20
```

【2-0ad184】

---

# Math.floor()

小数点以下を切り捨てる。

```javascript
Math.floor(10.9)
```

結果

```javascript
10
```

HPとMP計算で使用した。【2-0ad184】

---

# SAN・HP・MP計算

## SAN

```javascript
const san = Number(pow);
```

POWと同じ値。【2-0ad184】

---

## HP

```javascript
const hp =
Math.floor(
 (Number(con)
 + Number(siz))
 / 10
);
```

計算式

```text
(CON + SIZ) ÷ 10
```

【2-0ad184】

---

## MP

```javascript
const mp =
Math.floor(Number(pow) / 5);
```

計算式

```text
POW ÷ 5
```

【2-0ad184】

---

# 画像機能

## ファイル取得

```javascript
const file =
    imageInput.files[0];
```

選択した画像を取得する。【2-0ad184】

---

## URL作成

```javascript
URL.createObjectURL(file);
```

画像を表示するためのURLを作る。【2-0ad184】

---

## プレビュー表示

```javascript
imagePreview.src = imageUrl;
```

選択した画像を画面に表示する。【2-0ad184】

---

# classList

## 非表示

```javascript
classList.add("hidden");
```

hiddenクラスを追加して非表示にする。【2-0ad184】【3-112b3d】

---

## 表示

```javascript
classList.remove("hidden");
```

hiddenクラスを外して表示する。【2-0ad184】【3-112b3d】

---

# 画面切り替え

## 結果画面表示

```javascript
creationScreen.classList.add("hidden");
resultScreen.classList.remove("hidden");
```

入力画面を隠して結果画面を表示する。【2-0ad184】

---

## 戻るボタン

```javascript
function backToCreation()
```

結果画面から入力画面に戻る処理。【2-0ad184】

---

# addEventListener()

イベントが発生したら処理を実行する。

## フォーム送信

```javascript
characterForm.addEventListener(
    "submit",
    createCharacter
);
```

ボタンを押したら探索者作成処理を実行。【2-0ad184】

---

## 戻るボタン

```javascript
backButton.addEventListener(
    "click",
    backToCreation
);
```

戻るボタンを押したら作成画面へ戻る。【2-0ad184】

---

## 画像選択

```javascript
imageInput.addEventListener(
    "change",
    previewImage
);
```

画像選択時にプレビュー表示を行う。【2-0ad184】

---

# CSSで学んだこと

## Flexbox

```css
display: flex;
```

能力値を横並びにするために使用した。【3-112b3d】

---

## border-radius

```css
border-radius: 4px;
```

角を丸くする。【3-112b3d】

---

## object-fit

```css
object-fit: cover;
```

画像サイズを整えながら表示する。【3-112b3d】

---

# 今回覚えるべき重要ポイント

1. querySelectorでHTMLを取得する
2. valueで入力値を取り出す
3. textContentで画面へ表示する
4. if文で入力チェックを行う
5. returnで処理を中断できる
6. Numberで文字列を数値へ変換する
7. classListで表示・非表示を切り替える
8. addEventListenerでイベントを登録する
9. 関数を作ると同じ処理を再利用できる
10. HTML・CSS・JavaScriptを連携させてアプリを作れる

今回のアプリは「HTMLで画面を作り、CSSで見た目を整え、JavaScriptで動きを付ける」というWebアプリ開発の基本をまとめて学べる作品になった。