CorelDRAW 用 VAP Technologie ボタン — CutStudio と VersaWorks 7
VAP Technologie — https://vaptechnologie.fr/en/

CutStudio 1.1.2：CorelDRAW から Roland CutStudio を開きます。
VersaWorks 7 1.6.2：PDF に書き出し、選択した VersaWorks キューに投入します。
マネージャー 0.6.3：1 つの画面で両ボタンを追加・削除します。
ボタン自体が印刷やカットを開始することはありません。

必要な環境
CorelDRAW（Corel DESIGNER にはツールバーが表示されません）。CutStudio：Roland CutStudio とその CorelDRAW プラグイン。VersaWorks：VersaWorks 7 と設定済みの Roland プリンター 1 台以上。

動作確認環境（1 台のみ）
Windows 11 Pro, CorelDRAW Technical Suite 2026 (27.2.0.135), Roland CutStudio 3.14.0, Roland VersaWorks 7.8.1. 他のバージョンは未検証です。

署名のないファイル
プログラムは署名されていないため、Windows が警告を表示することがあります。保護機能は無効にしないでください。SHA-256 値を照合し、異なる場合や不安な場合は実行しないでください。
  Get-FileHash .\VAP_Technologie_*.exe -Algorithm SHA256
54f020f1cba0bd2991bf239071daa80f353aeee2b42c14afd402ff722d783c7e  VAP_Technologie_CutStudio_v1.1.2.exe  (v1.1.2)
e34f1705ef0860ef1692a7499acc88677d8688740e0ba6dff4be5b8b3e163b5e  VAP_Technologie_VersaWorks7_v1.6.2.exe  (v1.6.2)
ff3e185e29b43eb88ce2b83fc8f13c2e0ddfb98b9cf6c8351848353ad6e216ee  VAP_Technologie_Gestionnaire_v0.6.3.exe  (v0.6.3)

インストール
1. CorelDRAW を終了します。
2. 使うプログラムを起動し、言語を選びます。
3. 「インストール」をクリックし、完了の表示を待ちます。
4. CorelDRAW を開くと、VAP Technologie ツールバーにボタンがあります。

VersaWorks へ初めて送る前に
設定によっては、キューがファイルを受け取るとすぐに処理します。自動処理（RIP・印刷・カット）のないキューで試してください。

元に戻す
1. ボタンを外す：CorelDRAW を終了し「アンインストール」。マクロと他のボタンは残ります。
2. マネージャー：インストール一覧のタブで、対象のバックアップの「復元…」。
3. 手動：CorelDRAW を終了して %APPDATA%\VAP Technologie\Installateur\Sauvegardes を開きます。バックアップ内の manifeste.txt に各コピーの戻し先があります。

制限
RIP 処理、印刷、カットは未検証です。 「切り抜いた選択範囲」は 1.6.2 では再テストしていません。VersaWorks 7.8.4 は未テストです。

サポート
vapfrenchtec@gmail.com

ライセンス
© 2026 VAP Technologie。無料ソフトウェアです。保証はありません。個人・業務ともに自由に使用できます。書面の許可なく改変・再配布することはできません。Corel および Roland DG とは無関係です。CorelDRAW、CutStudio、VersaWorks は各権利者に帰属します。
CorelDRAW は、カナダ、米国、その他の国における Corel Corporation および/またはその子会社の商標または登録商標です。VersaWorks と CutStudio は Roland DG Corporation の商標です。VAP Technologie は独立したプロジェクトであり、Corel や Roland DG との提携、承認、後援関係はありません。その他の商標は各所有者に帰属します。
