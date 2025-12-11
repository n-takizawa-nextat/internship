//
// JavaScriptのセクション
// 以下のコードでボタンのクリックイベントを処理します。
//

// HTMLから要素を取得します
const prButton = document.getElementById('pr-button');
const prText = document.getElementById('pr-text');

// 自己PRのテキストを配列で管理します
const prStatements = [
    `[TODO]
    こんにちは！このページは、インターン期間中に学習したことを活かして作成しました。
    HTMLやCSSを学び始めたばかりですが、
    新しい技術を学ぶことが好きなので、この期間でたくさん成長したいと考えています。
    どうぞよろしくお願いいたします！`,
    `[TODO]
    私は論理的な思考が得意で、問題解決に向けて粘り強く取り組むことができます。
    御社のインターンシップを通じて、より実践的なスキルを身につけ、チームに貢献したいと考えています。`
];

let currentPrIndex = 0;

// ボタンがクリックされたときの処理を定義します
prButton.addEventListener('click', () => {
    // 現在のインデックスを更新します
    currentPrIndex = (currentPrIndex + 1) % prStatements.length;

    // 自己PRのテキストを新しいものに更新します
    prText.innerText = prStatements[currentPrIndex];
});

/*
 * ▼▼▼ JavaScript課題 ▼▼▼
 */

// 課題 1: 新しいボタンとテキストを追加する
// 1. まず、HTMLに新しいボタンを配置しましょう（例: <button id="new-button">クリックしてね</button>）。
// 2. 次に、以下のコードを参考に、そのボタンがクリックされたときに「新しいメッセージです！」と表示する機能を追加してみましょう。

// const newButton = document.getElementById('new-button');
// newButton.addEventListener('click', () => {
//     alert('新しいメッセージです！');
// });