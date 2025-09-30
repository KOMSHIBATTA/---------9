// キーボード入力を管理するクラス
export class InputHandler {
   constructor(game) {
       this.game = game;         // ゲーム全体への参照
       this.keys = [];           // 現在押されているキーのリスト

       // === キーが押されたときの処理 ===
       window.addEventListener('keydown', e => {
           // 移動系やEnterキーだけを対象にする
           if (
               e.key === 'ArrowDown' ||
               e.key === 'ArrowUp' ||
               e.key === 'ArrowLeft' ||
               e.key === 'ArrowRight' ||
               e.key === 'Enter'
           ) {
               // まだ押されていないキーならリストに追加
               if (this.keys.indexOf(e.key) === -1) {
                   this.keys.push(e.key);
               }
           }
           // デバッグモードのON/OFF（キー：d）
           else if (e.key === 'd') {
               this.game.debug = !this.game.debug;
           }
       });

       // === キーが離されたときの処理 ===
       window.addEventListener('keyup', e => {
           // 上下左右、Enter キーが対象
           if (
               e.key === 'ArrowDown' ||
               e.key === 'ArrowUp' ||
               e.key === 'ArrowLeft' ||
               e.key === 'ArrowRight' ||
               e.key === 'Enter'
           ) {
               // 押されていたキーをリストから削除
               this.keys.splice(this.keys.indexOf(e.key), 1);
           }
       });
   }
}