# 更新作業

1. main から作業ブランチを作り、出典URL、確認日、解析単位、図番号、登録版、再利用条件を確認する。src/src.json の ID と引用先を相互に更新する。原データ・抄録・キーはコミットしない。
2. 条件訂正は src/evidence.json と q.json の母数、単位、判定理由、限界、関連する round、predictions、copy を一緒に確認する。同じ記録は dataset を共有。追加時は末尾に新IDを採番し、旧IDの意味を変えない。件数検査の変更理由を履歴に記す。
3. 研究活動の更新は別保管の Step 1B に戻る。元の取得経路、採否、重複排除と各ID結合を再実行し、normalized、networks、metrics の結果を比較する。scripts/import_step3b.py は元ZIPを TB_Step3B/ に展開した場合の初期抽出用。**別の作業コピー**で実行し、現在の編集を保ったまま works / names / edges / checks / stamp の差分を取り込む。通常ビルドで実行しない。暫定年・年上限・固定解説・比較期間・メタデータも更新する。
4. tests/yearly.json は独立した基準表。新旧の年・仕様別差を説明できる場合に更新。画面は models.js の年次集計をメモリーにキャッシュする。再生成して再読み込みすれば集計とSVGが更新される。
5. Lab の数理は docs/assets/js/models.js、操作は labs.js と rounds.js。基準ケースを先に用意する。表紙を変更したらビルド後に python scripts/cover.py でOGPと目視用画像を更新する。
6. README の全試験を実行。新しい対決は [Phase 2](../TB_Phase2_Handoff.md) の手順に沿い、既存対決と独立に確認する。変更点、確認日、引用情報、画面内バージョンを更新する。誤字・バグはパッチ、互換拡張はマイナー、非互換変更はメジャーを目安にする。
