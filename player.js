// プレイヤーの状態クラス（Sitting, Running, Jumping, Falling）をインポート
import { Sitting, Running, Jumping, Falling } from './playerStates.js';

// プレイヤークラス
export class Player {
    constructor(game) {
        this.game = game; // ゲーム全体のオブジェクト参照

        // プレイヤーのサイズ（スプライト1枚のサイズ）
        this.width = 100;
        this.height = 91.3;

        // 初期位置（地面に立っている状態）
        this.x = 0;
        this.y = this.game.height - this.height - this.game.groundMargin;

        // 垂直方向の速度と重力
        this.vy = 0;         // 縦方向の速度（ジャンプなどに使用）
        this.weight = 1;     // 重力として加える値

        // プレイヤーの画像（img要素を取得）
        this.image = document.getElementById('player');

        // スプライトアニメーションの制御
        this.frameX = 0;         // スプライトシート内の横方向のフレーム番号
        this.frameY = 0;         // 状態ごとの行（Sitting, Runningなど）
        this.maxFrame;          // 現在の状態における最大フレーム数
        this.fps = 25;           // アニメーションのフレームレート
        this.frameInterval = 1000 / this.fps; // フレーム切り替え間隔（ミリ秒）
        this.frameTimer = 0;     // フレーム切り替えの時間カウント

        // 横方向の移動スピード
        this.speed = 0;
        this.maxSpeed = 3;

        // プレイヤーが持つ状態（各ステートはクラスになっている）
        this.states = [
            new Sitting(this),
            new Running(this),
            new Jumping(this),
            new Falling(this)
        ];

        // 初期状態を設定して、enter() を実行（必要な初期化を行う）
        this.currentState = this.states[0];
        this.currentState.enter();
    }

    // 毎フレームの更新処理
    update(input, deltaTime) {
        // 敵との当たり判定
        this.checkCollision();

        // 現在の状態に応じた入力処理
        this.currentState.handleInput(input);

        // === 状態ログ（デバッグ用） ===
        console.log('State:', this.currentState.state);

        // === 横方向の移動処理 ===
        this.x += this.speed;

        // キー入力による速度変更
        if (input.includes('ArrowRight')) this.speed = this.maxSpeed;
        else if (input.includes('ArrowLeft')) this.speed = -this.maxSpeed;
        else this.speed = 0;

        // 左右の画面端での制限
        if (this.x < 0) this.x = 0;
        if (this.x > this.game.width - this.width) this.x = this.game.width - this.width;

        // === 縦方向の移動（ジャンプや落下） ===
        this.y += this.vy;

        // 地面にいない場合は重力で落下
        if (!this.onGround()) {
            this.vy += this.weight;
        } else {
            this.vy = 0; // 地面にいるときは落下しない
        }

        // === アニメーションのフレーム制御 ===
        if (this.frameTimer > this.frameInterval) {
            this.frameTimer = 0;
            if (this.frameX < this.maxFrame) this.frameX++;
            else this.frameX = 0;
        } else {
            this.frameTimer += deltaTime;
        }
    }

    // プレイヤーの描画
    draw(context) {
        // デバッグモードなら当たり判定の枠を描画
        if (this.game.debug) context.strokeRect(this.x, this.y, this.width, this.height);

        // 現在のアニメーションフレームを描画
        context.drawImage(
            this.image,
            this.frameX * this.width, this.frameY * this.height, // スプライト内の描画元位置
            this.width, this.height,                             // 描画元サイズ
            this.x, this.y,                                      // 描画先座標
            this.width, this.height                              // 描画先サイズ
        );
    }

    // プレイヤーが地面にいるかどうかの判定
    onGround() {
        return this.y >= this.game.height - this.height - this.game.groundMargin;
    }

    // プレイヤーの状態を変更する（状態番号とスピード倍率を受け取る）
    setState(state, speed) {
        this.currentState = this.states[state];                   // 新しい状態に変更
        this.game.speed = this.game.maxSpeed * speed;             // ゲームのスピードも調整（背景などに影響）
        console.log(this.game.speed);
        this.currentState.enter();                                // 状態切り替え時の初期処理を実行
    }

    // 敵との当たり判定をチェック（ヒット時は敵を削除し、スコア加算）
    checkCollision() {
        this.game.enemies.forEach(enemy => {
            if (
                enemy.x < this.x + this.width &&
                enemy.x + enemy.width > this.x &&
                enemy.y < this.y + this.height &&
                enemy.y + enemy.height > this.y
            ) {
                // 敵と衝突した場合
                enemy.markedForDeletion = true; // 敵を削除対象にする
                this.game.score++;              // スコアを加算
            }
        });
    }
}
