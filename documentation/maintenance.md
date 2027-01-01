# 更新作業

1. main から作業ブランチを作り、出典URL、確認日、解析単位、図番号、登録版、再利用条件を確認する。src/src.json の ID と引用先を相互に更新する。原データ・抄録・キーはコミットしない。
2. 条件訂正は src/evidence.json と q.json の母数、単位、判定理由、限界、関連する round、predictions、copy を一緒に確認する。同じ記録は dataset を共有。追加時は末尾に新IDを採番し、旧IDの意味を変えない。件数検査の変更理由を履歴に記す。
3. 研究活動の更新は別保管の Step 1B に戻る。元の取得経路、採否、重複排除と各ID結合を再実行し、normalized、networks、metrics の結果を比較する。scripts/import_step3b.py は元ZIPを TB_Step3B/ に展開した場合の初期抽出用。**別の作業コピー**で実行し、現在の編集を保ったまま works / names / edges / checks / stamp の差分を取り込む。通常ビルドで実行しない。暫定年・年上限・固定解説・比較期間・メタデータも更新する。
4. tests/yearly.json は独立した基準表。新旧の年・仕様別差を説明できる場合に更新。画面は models.js の年次集計をメモリーにキャッシュする。再生成して再読み込みすれば集計とSVGが更新される。
5. Lab の数理は docs/assets/js/models.js、操作は labs.js と rounds.js。基準ケースを先に用意する。表紙を変更したらビルド後に python scripts/cover.py でOGPと目視用画像を更新する。
6. README の全試験を実行。新しい対決は [Phase 2](../TB_Phase2_Handoff.md) の手順に沿い、既存対決と独立に確認する。変更点、確認日、引用情報、画面内バージョンを更新する。誤字・バグはパッチ、互換拡張はマイナー、非互換変更はメジャーを目安にする。

## v2の運用

上記1〜5はTB-001用。src/catalog.json は26件のIDと基本情報。src/episodes/arena.json の published が配信対象、display が表示順・分野・体験案内・対立軸・代替テキスト。catalog/cards.json の status は移植前の記録で、配信判定には使わない。ビルド時に同一IDのタイトル・経路・件数を照合する。廃止時は公開ファイル一覧の差分と既存URLを手動確認する。ビルドで一括削除しない。

新規5件の修正は src/episodes/battles 以下の content、labs、sources、data、assets と shared で行う。reports/visualizations.csv は再掲を除いた編集単位。数理の変更は tests/episodes.py の独立期待値と照合する。画面の操作検証は tests/arena.py。Step 6の単独プレビュー比較は生成HTML内のデータ・計算コードと編集元の一致検査に変更した。初版の単独HTMLは生成せず、docs/index.html で統合版を直接検査する。

SPARC 更新時は [Zenodo 16284118](https://zenodo.org/records/16284118) の SPARC_Lelli2016c.mrt と MassModels_Lelli2016c.mrt を配信外の同じディレクトリに保存し、python tests/sparc.py ディレクトリ を実行。ピン留めした2表のSHA-256、5銀河の原観測ID、全行全列を確認する。新規取得時はライセンス・版を再確認。THIRD_PARTY_NOTICES.md と画面のクレジットを同期する。既存値はビルド中に再取得しない。
