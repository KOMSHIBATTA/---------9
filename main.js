// 各モジュールのインポート（プレイヤー、入力処理、背景、敵キャラ）
import { Player } from './player.js';
import { InputHandler } from './input.js';
import { Background } from './background.js';
import { FlyingEnemy, ClimbingEnemy, GroundEnemy } from './enemies.js';
import { UI } from './UI.js';

// ページ全体が読み込まれた後にゲームを初期化
window.addEventListener('load', function () {
    // canvas 要素を取得して 2D コンテキストを使う
    const canvas = document.getElementById('canvas1');
    const ctx = canvas.getContext('2d');
    canvas.width = 500;
    canvas.height = 500;

    // ゲーム本体クラス
    class Game {
        constructor(width, height) {
            // ゲーム領域サイズ
            this.width = width;
            this.height = height;

            //地面の高さ（プレイヤーのy位置の補正に使う）
            this.groundMargin = 80;

            // 背景のスクロール速度
            this.speed = 0;
            this.maxSpeed = 4;

            // 背景、プレイヤー、入力処理の初期化
            this.background = new Background(this);
            this.player = new Player(this);
            this.input = new InputHandler(this);
            this.UI = new UI(this);
            // 敵の管理用配列とタイマー
            this.enemies = [];
            this.enemyTimer = 0;
            this.enemyInterval = 1000; // 1秒ごとに敵を追加
            this.debug = true;
            this.score = 0;
            this.fontColor = 'black';
        }

        // 毎フレームの更新処理（ゲームロジック）
        update(deltaTime) {
            // 背景とプレイヤーの更新
            this.background.update();
            this.player.update(this.input.keys, deltaTime);

            // 一定時間ごとに敵を追加
            if (this.enemyTimer > this.enemyInterval) {
                console.log("Adding enemy now");  // 敵追加タイミングログ
                this.addEnemy();
                this.enemyTimer = 0;
            } else {
                this.enemyTimer += deltaTime;
            }

            console.log("Enemies:", this.enemies.length);  // 現在の敵数をログ出力

            //各敵キャラの更新
            this.enemies.forEach(enemy => {
                enemy.update(deltaTime);
                if (enemy.markedForDeletion) this.enemies.splice(this.enemies.indexOf(enemy), 1);
            });
        }
        // 描画処理
        draw(context) {
            // 背景、プレイヤー、敵を順番に描画
            this.background.draw(context);
            this.player.draw(context);
            this.enemies.forEach(enemy => {
                enemy.draw(context);
            });
            this.UI.draw(context);
        }

        // 敵を追加する関数
        addEnemy() {
            console.log("addEnemy() called");  // 敵追加関数が呼ばれたことをログ出力
            if (this.speed > 0 && Math.random() < 0.5) this.enemies.push(new GroundEnemy(this));
            else if (this.speed > 0) this.enemies.push(new ClimbingEnemy(this));

            this.enemies.push(new FlyingEnemy(this));  // 飛ぶ敵を追加
            console.log("New enemies array:", this.enemies);  // 新しい敵配列を確認
        }
    }

    // // ゲームクラスのインスタンスを作成
    const game = new Game(canvas.width, canvas.height);
    console.log(game);  // デバッグ用に game オブジェクトを表示

    let lastTime = 0;

    // // アニメーションループ
    function animate(timeStamp) {
        const deltaTime = timeStamp - lastTime;  // 前回のフレームからの経過時間
        lastTime = timeStamp;

    //     // 前のフレームをクリア
        ctx.clearRect(0, 0, canvas.width, canvas.height);

    //     // ゲーム状態を更新し、描画
        game.update(deltaTime);
        game.draw(ctx);

    //     // 次のフレームを要求
        requestAnimationFrame(animate);
    }
    // // アニメーション開始
    animate(0);
});
