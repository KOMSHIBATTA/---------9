// プレイヤーの状態（ステート）の定数一覧
const states = {
    SITTING: 0,  // 座っている
    RUNNING: 1,  // 走っている
    JUMPING: 2,  // ジャンプ中
    FALLING: 3,  // 落下中
    ROLLING: 4,  // 回転
    DIVING: 5,   // ダイブ
    HIT: 6,      // ダメージを受けた
}

// ステートの基底クラス（共通処理はここに記述）
class State {
    constructor(state) {
        this.state = state; // ステート名（例："SITTING"）
    }
}

// ========== SITTING（座っている状態） ==========
export class Sitting extends State {
    constructor(player) {
        super('SITTING');
        this.player = player;
    }

    // 状態に入ったときに一度だけ呼ばれる処理
    enter() {
        this.player.frameX = 0;     // アニメーションの開始フレーム
        this.player.maxFrame = 4;   // 座っているアニメの最大フレーム数
        this.player.frameY = 5;     // スプライトのY座標（5行目の画像）
    }

    // 入力処理：移動キーが押されたら RUNNING に切り替え
    handleInput(input) {
        if (input.includes('ArrowLeft') || input.includes('ArrowRight')) {
            this.player.setState(states.RUNNING, 1); // スピード倍率1
        }
    }
}

// ========== RUNNING（走っている状態） ==========
export class Running extends State {
    constructor(player) {
        super('RUNNING');
        this.player = player;
    }

    enter() {
        console.log('Entering RUNNING state');
        this.player.frameX = 0;
        this.player.maxFrame = 6;   // 走るアニメの最大フレーム数
        this.player.frameY = 3;     // スプライトのY座標（3行目の画像）
    }

    handleInput(input) {
        if (input.includes('ArrowDown')) {
            // 下キー → SITTING に戻る
            this.player.setState(states.SITTING, 0);
        } else if (input.includes('ArrowUp')) {
            // 上キー → JUMPING に切り替え
            this.player.setState(states.JUMPING, 1);
        }
    }
}

// ========== JUMPING（ジャンプ中の状態） ==========
export class Jumping extends State {
    constructor(player) {
        super('JUMPING');
        this.player = player;
    }

    enter() {
        // 地面にいた場合のみジャンプ（上方向の速度を加える）
        if (this.player.onGround()) {
            this.player.vy -= 27; // ジャンプの初速（上方向に飛ぶ）
        }

        this.player.frameX = 0;
        this.player.maxFrame = 6;
        this.player.frameY = 1; // スプライトのY座標（1行目：ジャンプ中）
    }

    handleInput(input) {
        // 上昇が終わったら FALLING に切り替える
        if (this.player.vy > this.player.weight) {
            this.player.setState(states.FALLING, 1);
        }
    }
}

// ========== FALLING（落下中の状態） ==========
export class Falling extends State {
    constructor(player) {
        super('FALLING');
        this.player = player;
    }

    enter() {
        this.player.frameX = 0;
        this.player.maxFrame = 6;
        this.player.frameY = 2; // スプライトのY座標（2行目：落下中）
    }

    handleInput(input) {
        // 地面に着地したら RUNNING に戻る
        if (this.player.onGround()) {
            this.player.setState(states.RUNNING, 1);
        }
    }
}
