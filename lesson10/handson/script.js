// =============================================
// HTMLの部品を取得して変数に保存
// 後で何回も使うので最初に取っておく
// =============================================

// フォーム全体
const characterForm = document.querySelector("#character-form");

// 基本情報入力欄
const nameInput = document.querySelector("#name");
const ageInput = document.querySelector("#age");
const genderSelect = document.querySelector("#gender");
const occupationSelect = document.querySelector("#occupation");
const descriptionInput = document.querySelector("#description");

// 能力値入力欄
const strInput = document.querySelector("#str");
const conInput = document.querySelector("#con");
const powInput = document.querySelector("#pow");
const dexInput = document.querySelector("#dex");
const appInput = document.querySelector("#app");
const sizInput = document.querySelector("#siz");
const intInput = document.querySelector("#int");
const eduInput = document.querySelector("#edu");

// エラーメッセージ表示用
const errorMessage = document.querySelector("#error-message");

// 結果画面用の要素
const resultName = document.querySelector("#result-name");
const resultAge = document.querySelector("#result-age");
const resultGender = document.querySelector("#result-gender");
const resultOccupation = document.querySelector("#result-occupation");
const resultDescription = document.querySelector("#result-description");

// 結果画面の能力値表示用
const resultStr = document.querySelector("#result-str");
const resultCon = document.querySelector("#result-con");
const resultPow = document.querySelector("#result-pow");
const resultDex = document.querySelector("#result-dex");
const resultApp = document.querySelector("#result-app");
const resultSiz = document.querySelector("#result-siz");
const resultInt = document.querySelector("#result-int");
const resultEdu = document.querySelector("#result-edu");

// 結果画面のSAN・HP・MP表示用
const resultSan = document.querySelector("#result-san");
const resultHp = document.querySelector("#result-hp");
const resultMp = document.querySelector("#result-mp");

// 画面切り替え用
const creationScreen = document.querySelector("#creation-screen");
const resultScreen = document.querySelector("#result-screen");

// 戻るボタン
const backButton = document.querySelector("#back-button");

// 画像関係
const imageInput = document.querySelector("#image-input");
const imagePreview = document.querySelector("#image-preview");
const characterImage = document.querySelector("#character-image");

// 選択した画像のURLを保存しておく
let imageUrl = "";


// =============================================
// 数字チェック用関数
// 指定された範囲内の整数か確認する
// =============================================
function isValidInteger(value, min, max) {

    // 空欄はエラー
    if (value === "") {
        return false;
    }

    // 入力値を数値へ変換
    const number = Number(value);

    // 整数かつ範囲内ならtrue
    return Number.isInteger(number) &&
           number >= min &&
           number <= max;
}


// =============================================
// 探索者作成ボタンを押したときの処理
// =============================================
function createCharacter(event) {

    // フォーム送信による画面更新を止める
    event.preventDefault();

    // 前回のエラーを消す
    errorMessage.textContent = "";

    // ユーザーの入力内容を取得
    const name = nameInput.value.trim();
    const age = ageInput.value;
    const gender = genderSelect.value;
    const occupation = occupationSelect.value;
    const description = descriptionInput.value;

    const str = strInput.value;
    const con = conInput.value;
    const pow = powInput.value;
    const dex = dexInput.value;
    const app = appInput.value;
    const siz = sizInput.value;
    const int = intInput.value;
    const edu = eduInput.value;


    // =========================================
    // 入力チェック
    // エラーならメッセージを表示して終了
    // return = ここで関数の処理を終了する
    // =========================================

    // 名前が空欄
    if (name === "") {
        errorMessage.textContent = "名前を入力してください。";

        // エラーなので以降の処理を中止
        return;
    }

    // 名前が長すぎる
    if (name.length > 10) {
        errorMessage.textContent =
            "名前は10文字以内で入力してください。";

        // エラーなので以降の処理を中止
        return;
    }

    // 年齢チェック
    if (!isValidInteger(age, 15, 100)) {
        errorMessage.textContent =
            "年齢は15～100の整数で入力してください。";

        // エラーなので以降の処理を中止
        return;
    }

    // 性別未選択
    if (gender === "") {
        errorMessage.textContent =
            "性別を選択してください。";

        // エラーなので以降の処理を中止
        return;
    }

    // 職業未選択
    if (occupation === "") {
        errorMessage.textContent =
            "職業を選択してください。";

        // エラーなので以降の処理を中止
        return;
    }

    // 能力値チェック
    if (
        !isValidInteger(str, 1, 99) ||
        !isValidInteger(con, 1, 99) ||
        !isValidInteger(pow, 1, 99) ||
        !isValidInteger(dex, 1, 99) ||
        !isValidInteger(app, 1, 99) ||
        !isValidInteger(siz, 1, 99) ||
        !isValidInteger(int, 1, 99) ||
        !isValidInteger(edu, 1, 99)
    ) {
        errorMessage.textContent =
            "能力値はすべて1～99の整数で入力してください。";

        // エラーなので以降の処理を中止
        return;
    }

    // 人物設定が長すぎる
    if (description.length > 100) {
        errorMessage.textContent =
            "人物設定は100文字以内で入力してください。";

        // エラーなので以降の処理を中止
        return;
    }


    // =========================================
    // 入力内容を結果画面へ表示
    // =========================================

    resultName.textContent = name;
    resultAge.textContent = Number(age);
    resultGender.textContent = gender;
    resultOccupation.textContent = occupation;

    // 人物設定が空欄のとき
    if (description.trim() === "") {
        resultDescription.textContent = "設定なし";
    } else {
        resultDescription.textContent = description;
    }

    // 能力値を表示
    resultStr.textContent = Number(str);
    resultCon.textContent = Number(con);
    resultPow.textContent = Number(pow);
    resultDex.textContent = Number(dex);
    resultApp.textContent = Number(app);
    resultSiz.textContent = Number(siz);
    resultInt.textContent = Number(int);
    resultEdu.textContent = Number(edu);


    // =========================================
    // SAN・HP・MPを計算
    // =========================================

    // SAN = POW
    const san = Number(pow);

    // HP = (CON + SIZ) ÷ 10
    const hp = Math.floor(
        (Number(con) + Number(siz)) / 10
    );

    // MP = POW ÷ 5
    const mp = Math.floor(
        Number(pow) / 5
    );

    resultSan.textContent = san;
    resultHp.textContent = hp;
    resultMp.textContent = mp;


    // =========================================
    // 画像表示
    // =========================================

    if (imageUrl !== "") {

        // 選択された画像を表示
        characterImage.src = imageUrl;

        // hiddenクラスを外して表示
        characterImage.classList.remove("hidden");

    } else {

        // 画像が無いので非表示
        characterImage.removeAttribute("src");
        characterImage.classList.add("hidden");
    }


    // =========================================
    // 結果画面へ切り替える
    // =========================================

    // 入力画面を隠す
    creationScreen.classList.add("hidden");

    // 結果画面を表示
    resultScreen.classList.remove("hidden");
}


// =============================================
// 作成画面へ戻る
// =============================================
function backToCreation() {

    // 入力画面を表示
    creationScreen.classList.remove("hidden");

    // 結果画面を隠す
    resultScreen.classList.add("hidden");
}


// =============================================
// 画像選択時のプレビュー機能
// =============================================
function previewImage() {

    // 選択した画像ファイルを取得
    const file = imageInput.files[0];

    // 前回の画像URLを削除
    if (imageUrl !== "") {
        URL.revokeObjectURL(imageUrl);
        imageUrl = "";
    }

    // 画像が選択されていない
    if (file === undefined) {

        imagePreview.removeAttribute("src");
        imagePreview.classList.add("hidden");

        // 画像が無いのでここで終了
        return;
    }

    // 表示用のURLを作成
    imageUrl = URL.createObjectURL(file);

    // プレビュー画像に設定
    imagePreview.src = imageUrl;

    // プレビュー表示
    imagePreview.classList.remove("hidden");
}


// =============================================
// イベント登録
// ボタンや入力欄と関数を結び付ける
// =============================================

// フォーム送信時
characterForm.addEventListener(
    "submit",
    createCharacter
);

// 戻るボタン押下時
backButton.addEventListener(
    "click",
    backToCreation
);

// 画像選択時
imageInput.addEventListener(
    "change",
    previewImage
);