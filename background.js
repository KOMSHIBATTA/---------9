// 背景レイヤー1つ分を表すクラス
class Layer {
  constructor(game, width, height, speedModifier, image) {
    this.game = game; // ゲーム全体の情報を持つオブジェクト
    this.width = width; // レイヤーの幅
    this.height = height; // レイヤーの高さ
    this.speedModifier = speedModifier; // スクロール速度の倍率（レイヤーごとに変えることで奥行きを表現）
    this.image = image; // レイヤー画像（HTMLのimg要素）
    this.x = 0; // 描画位置（X座標）
    this.y = 0; // 描画位置（Y座標）
  }

  // フレームごとの位置更新（スクロール処理）
  update() {
    // 画像が左端までスクロールされたらリセット（ループ背景）
    if (this.x < -this.width) {
      this.x = 0;
    } else {
      // ゲームのスピードにレイヤー固有の倍率を掛けてスクロール
      this.x -= this.game.speed * this.speedModifier;
    }
  }

  // レイヤーを描画
  draw(context) {
    // 同じ画像を2枚横に並べて連続的なスクロール背景を作る
    context.drawImage(this.image, this.x, this.y, this.width, this.height);
    context.drawImage(this.image, this.x + this.width, this.y, this.width, this.height);
  }
}

// 複数のレイヤーをまとめて背景として扱うクラス
export class Background {
  constructor(game) {
    this.game = game; // ゲームオブジェクトへの参照

    // 背景画像のサイズ（全レイヤー共通）
    this.width = 1667;
    this.height = 500;

    // 各レイヤーの画像を取得（HTML上の非表示imgタグ）
    this.layer1image = document.getElementById('layer1');
    this.layer2image = document.getElementById('layer2');
    this.layer3image = document.getElementById('layer3');
    this.layer4image = document.getElementById('layer4');
    this.layer5image = document.getElementById('layer5');

    // レイヤーオブジェクトを作成（スピード倍率で奥行き感を表現）
    this.layer1 = new Layer(this.game, this.width, this.height, 0, this.layer1image);   // 一番奥（動かない）
    this.layer2 = new Layer(this.game, this.width, this.height, 0.2, this.layer2image);
    this.layer3 = new Layer(this.game, this.width, this.height, 0.4, this.layer3image);
    this.layer4 = new Layer(this.game, this.width, this.height, 0.8, this.layer4image);
    this.layer5 = new Layer(this.game, this.width, this.height, 1, this.layer5image);   // 一番手前（最も速く動く）

    // レイヤーを順番に配列で管理（描画順を維持）
    this.backgroundLayers = [
      this.layer1,
      this.layer2,
      this.layer3,
      this.layer4,
      this.layer5
    ];
  }

  // 全レイヤーを更新（スクロール）
  update() {
    this.backgroundLayers.forEach(layer => {
      layer.update();
    });
  }

  // 全レイヤーを描画（奥から順に）
  draw(context) {
    this.backgroundLayers.forEach(layer => {
      layer.draw(context);
    });
  }
}
