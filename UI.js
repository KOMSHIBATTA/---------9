// UI（ユーザーインターフェース）を管理するクラス
export class UI {
    constructor(game) {
        this.game = game;               // ゲーム全体の情報を参照
        this.fontSize = 30;             // ベースとなるフォントサイズ
        this.fontFamily = 'Helvetica';  // 使用するフォントの種類
    }

    // UIの描画処理
    draw(context) {
        context.save(); // 描画スタイルを保存（後で元に戻せるように）

        // 文字に影をつける
        context.shadowOffsetX = 2;          // 影の横方向のずれ
        context.shadowOffsetY = 2;          // 影の縦方向のずれ
        context.shadowColor = 'white';      // 影の色
        context.shadowBlur = 0;             // 影のぼかし量

        // スコア用のテキスト設定
        context.font = this.fontSize + 'px ' + this.fontFamily;
        context.textAlign = 'left';         // 左寄せで表示
        context.fillStyle = this.game.fontColor; // フォントの色（ゲームから取得）

        // === スコア表示 ===
        context.fillText('Score: ' + this.game.score, 20, 50);

        // === タイマー表示 ===
        context.font = this.fontSize * 0.8 + 'px ' + this.fontFamily;
        // this.game.time はミリ秒なので、秒に変換（小数点1桁に丸める）
        context.fillText('Time: ' + (this.game.time * 0.001).toFixed(1), 20, 80);

        // === ゲームオーバー時のメッセージ ===
        if (this.game.gameOver) {
            context.textAlign = 'center'; // 画面中央に表示
            context.font = this.fontSize * 2 + 'px ' + this.fontFamily;

            if (this.game.score > 5) {
                // スコアが高い場合のメッセージ
                context.fillText('Boo-yah', this.game.width * 0.5, this.game.height * 0.5 - 20);

                context.font = this.fontSize * 0.7 + 'px ' + this.fontFamily;
                context.fillText(
                    'What are creatures of the night afraid of? YOU!!!',
                    this.game.width * 0.5,
                    this.game.height * 0.5 + 20
                );
            } else {
                // スコアが低い場合のメッセージ
                context.fillText('Love at first bite?', this.game.width * 0.5, this.game.height * 0.5 - 20);

                context.font = this.fontSize * 0.7 + 'px ' + this.fontFamily;
                context.fillText(
                    'Nope. Better luck next time!',
                    this.game.width * 0.5,
                    this.game.height * 0.5 + 20
                );
            }
        }

        context.restore(); // 描画スタイルを元に戻す（他の描画に影響しないように）
    }
}