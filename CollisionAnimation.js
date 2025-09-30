// 衝突アニメーション（プレイヤーと敵がぶつかった時のエフェクト）を管理するクラス
export class CollisionAnimation {
    constructor(game, x, y) {
        this.game = game; // ゲーム全体の参照

        // スプライト画像（HTML内の <img id="collisionAnimation"> を取得）
        this.image = document.getElementById('collisionAnimation');

        // スプライト1コマのサイズ
        this.spriteWidth = 100;
        this.spriteHeight = 90;

        // アニメーションの表示サイズをランダムに変更（0.5〜1.5倍）
        this.sizeModifier = Math.random() + 0.5;

        // 実際に表示されるサイズ
        this.width = this.spriteWidth * this.sizeModifier;
        this.height = this.spriteHeight * this.sizeModifier;

        // アニメーションの表示位置（中心に合わせるために調整）
        this.x = x - this.width * 0.5;
        this.y = y - this.width * 0.5;

        // 現在のフレーム
        this.frameX = 0;

        // 最大フレーム数（5コマのアニメーション）
        this.maxFrame = 4;

        // 削除フラグ（アニメーションが終わったら削除）
        this.markedForDeletion = false;

        // フレームレートをランダムに（5〜15fps）
        this.fps = Math.random() * 10 + 5;

        // フレームごとの間隔（ミリ秒）
        this.frameInterval = 1000 / this.fps;

        // 経過時間のカウンター
        this.frameTimer = 0;
    }

    // アニメーションの描画処理
    draw(context) {
        context.drawImage(
            this.image,                      // 画像全体
            this.frameX * this.spriteWidth, 0, // 切り抜くX位置とY位置（1コマ分ずつ）
            this.spriteWidth, this.spriteHeight, // 切り抜くサイズ
            this.x, this.y,                      // 描画先の座標
            this.width, this.height              // 描画サイズ（スケーリング後）
        );
    }

    // アニメーションの更新処理
    update(deltaTime) {
        // 背景が動くと同じようにエフェクトも左に流れる
        this.x -= this.game.speed;

        // フレームタイマーが一定間隔を超えたら次のコマへ
        if (this.frameTimer > this.frameInterval) {
            this.frameX++;
            this.frameTimer = 0;
        } else {
            this.frameTimer += deltaTime;
        }

        // 最後のフレームまで表示したら削除対象にする
        if (this.frameX > this.maxFrame) this.markedForDeletion = true;
    }
}