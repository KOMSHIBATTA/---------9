// 敵キャラクターの基底クラス（共通の処理をまとめる）
class Enemy {
    constructor() {
        this.frameX = 0; // アニメーション用のX方向フレーム位置
        this.frameY = 0; // 必要ならY方向のフレーム位置（未使用）
        this.fps = 20; // アニメーションのフレームレート（1秒間に20フレーム）
        this.frameInterval = 1000 / this.fps; // フレームの間隔（ミリ秒）
        this.frameTimer = 0; // 経過時間のカウンター
        this.markedForDeletion = false; // 削除フラグ（画面外に出たときなどに使用）
    }

    // フレームごとの更新処理
    update(deltaTime) {
        // 敵を左に移動（ゲームのスピード＋敵固有のスピード）
        this.x -= this.speedX + this.game.speed;
        this.y += this.speedY;

        // アニメーションのフレーム更新（時間経過で切り替え）
        if (this.frameTimer > this.frameInterval) {
            this.frameTimer = 0;
            if (this.frameX < this.maxFrame) this.frameX++;
            else this.frameX = 0;
        } else {
            this.frameTimer += deltaTime;
        }

        // 画面外に出たら削除フラグを立てる
        if (this.x + this.width < 0) this.markedForDeletion = true;
    }

    // 敵を描画
    draw(context) {
        // デバッグモードなら当たり判定の枠を描画
        if (this.game.debug) context.strokeRect(this.x, this.y, this.width, this.height);

        // スプライトの一部分を描画（アニメーションフレームに対応）
        context.drawImage(
            this.image,
            this.frameX * this.width, 0,  // 切り抜き開始位置（スプライトシートの左上）
            this.width, this.height,     // 切り抜くサイズ
            this.x, this.y,              // 描画先の座標
            this.width, this.height      // 描画サイズ
        );
    }
}

// ===== 空を飛ぶ敵（上下に揺れながら移動） =====
export class FlyingEnemy extends Enemy {
    constructor(game) {
        super();
        this.game = game;
        this.width = 60;
        this.height = 44;
        this.x = this.game.width + Math.random() * this.game.width * 0.5; // 画面外の右から登場
        this.y = Math.random() * this.game.height * 0.5; // ランダムな高さから
        this.speedX = Math.random() + 1; // ランダムなスピード（1.0〜2.0）
        this.speedY = 0;
        this.maxFrame = 5; // アニメーションフレーム数
        this.image = document.getElementById('enemy_fly'); // 飛ぶ敵の画像

        // 上下に揺れるための角度とスピード
        this.angle = 0;
        this.va = Math.random() * 0.1 + 0.1;
    }

    update(deltaTime) {
        super.update(deltaTime);
        this.angle += this.va;
        this.y += Math.sin(this.angle); // サイン波で上下に移動
    }
}

// ===== 地上を歩く敵（その場で動かない） =====
export class GroundEnemy extends Enemy {
    constructor(game) {
        super();
        this.game = game;
        this.width = 60;
        this.height = 87;
        this.x = this.game.width; // 画面右端から登場
        this.y = this.game.height - this.height - this.game.groundMargin; // 地面に沿って配置
        this.image = document.getElementById('enemy_plant'); // 地上敵の画像
        this.speedX = 0; // 自分では移動しない（背景のスピードだけで左に流される）
        this.speedY = 0;
        this.maxFrame = 1; // アニメーションフレームは2枚（0と1）
    }
}

// ===== クモ型の敵（上下に移動＋糸を描画） =====
export class ClimbingEnemy extends Enemy {
    constructor(game) {
        super();
        this.game = game;
        this.width = 120;
        this.height = 144;
        this.x = this.game.width; // 画面右端から登場
        this.y = Math.random() * this.game.height * 0.5; // 上の方にランダムで配置
        this.image = document.getElementById('enemy_spider_big'); // クモの画像
        this.speedX = 0; // 横には動かない（背景スクロールで左へ移動）
        this.speedY = Math.random() > 0.5 ? 1 : -1; // 上下どちらかに移動開始
        this.maxFrame = 5; // アニメーションフレーム数
    }

    update(deltaTime) {
        super.update(deltaTime);

        // 地面に到達したら上に戻る
        if (this.y > this.game.height - this.height - this.game.groundMargin) {
            this.speedY *= -1;
        }

        // 画面上部から完全に消えたら削除
        if (this.y < -this.height) this.markedForDeletion = true;
    }

    draw(context) {
        super.draw(context);

        // クモの糸を描画（画面上からクモの中央までの線）
        context.beginPath();
        context.moveTo(this.x + this.width / 2, 0); // 糸の上端
        context.lineTo(this.x + this.width / 2, this.y + 50); // クモの体の上部
        context.stroke();
    }
}
