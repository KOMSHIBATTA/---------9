// パーティクルの基底クラス（全てのパーティクルの共通処理を定義）
class Particle {
    constructor(game) {
        this.game = game;                   // ゲームの参照
        this.markedForDeletion = false;     // サイズが小さくなったら削除するフラグ
    }

    update() {
        // 背景のスクロール速度と自前の移動速度を合わせて左に移動
        this.x -= this.speedX + this.game.speed;

        // Y方向に上昇
        this.y -= this.speedY;

        // サイズを徐々に縮小（少しずつ消えていくような演出）
        this.size *= 0.95;

        // 一定サイズ以下になったら削除フラグを立てる
        if (this.size < 0.5) this.markedForDeletion = true;
    }
}

// === 砂ぼこりエフェクト ===
export class Dust extends Particle {
    constructor(game, x, y) {
        super(game);

        // パーティクルのサイズ（10〜20のランダム）
        this.size = Math.random() * 10 + 10;

        // 初期位置
        this.x = x;
        this.y = y;

        // 移動速度（X方向はややゆっくり、Y方向も少し浮かぶ感じ）
        this.speedX = Math.random();
        this.speedY = Math.random();

        // 色
        this.color = 'black';
    }

    // パーティクルの描画処理
    draw(context) {
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2); // 円を描く
        context.fillStyle = this.color;
        context.fill();
    }
}

// === スプラッシュ（水しぶき・ジャンプ時の爆発）エフェクト ===
export class Splash extends Particle {
    constructor(game, x, y) {
        super(game);

        // 大きなパーティクル（100〜200）
        this.size = Math.random() * 100 + 100;

        // 表示位置を中心合わせに調整
        this.x = x - this.size * 0.4;
        this.y = y - this.size * 0.4;

        // 横移動はランダム（-3 〜 +3）
        this.speedX = Math.random() * 6 - 3;

        // 縦移動は下方向（2〜4）
        this.speedY = Math.random() * 2 + 2;

        this.gravity = 0; // 落下をシミュレートするための重力
        this.image = document.getElementById('fire'); // 使用する画像
    }

    update() {
        super.update();

        // 重力を加算して落下の加速を再現
        this.gravity += 0.1;
        this.y += this.gravity;
    }

    draw(context) {
        context.drawImage(this.image, this.x, this.y, this.size, this.size);
    }
}

// === 炎のエフェクト（プレイヤーに炎がまとわりつくような表現） ===
export class Fire extends Particle {
    constructor(game, x, y) {
        super(game);

        this.image = document.getElementById('fire');

        // サイズは10〜110の間でランダム
        this.size = Math.random() * 100 + 10;

        this.x = x;
        this.y = y;

        // 移動速度（X, Y）
        this.speedX = 1;
        this.speedY = 1;

        // 回転用の角度と回転速度（va: velocity angle）
        this.angle = 0;
        this.va = Math.random() * 0.2 - 0.1; // -0.1〜+0.1 の回転速度
    }

    update() {
        super.update();

        // 回転角度を加算
        this.angle += this.va;

        // 横にゆらゆら揺れる（炎がたなびくような動き）
        this.x += Math.sin(this.angle * 5);
    }

    draw(context) {
        context.save(); // 回転用に座標変換を一時保存
        context.translate(this.x, this.y);   // 描画の基準点を移動
        context.rotate(this.angle);         // 回転を適用

        // 中心を基準に画像を描画（サイズ調整済み）
        context.drawImage(
            this.image,
            -this.size * 0.5, -this.size * 0.5,
            this.size, this.size
        );

        context.restore(); // 変換を元に戻す
    }
}