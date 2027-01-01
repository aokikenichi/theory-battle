# データ辞書

すべての照合はIDで行う。日本語名は短縮表示。対象の原著は ledger の DOI または URL で確定し、Crossref の結果は書誌を補完する。API の author は先頭の姓だけで団体名等が空欄の場合がある。表示著者は ledger.by を優先。

|ファイル|項目と単位|
|---|---|
|catalog/v1.json|添付 v1.0 既存26件。順序を公開可否に使わない。|
|content/episode.json|id, title, question, theories, rounds, events, edges, consensus, future。年表は選択した節目。edges は始点・関係・終点。|
|content/evidence.json|id, claimId, theory[], round, claim, argument, condition, result, status, interpretation, limit, dataset, sources[]。dataset は共通の資料群・論証。複数資料のまとめはそれ自体が一票ではない。|
|sources/ledger.json|id, by, title, doi, url, verification, checked, use。doi=null は未採録。未取得を0としない。|
|labs/spec.json|id, title, goal, question, formula, algorithm, check, limit, sources。入力域は shared/labs.js の configs。|
|TB-002 observations|銀河名→ref、rows。各行の6列は半径 kpc、観測速度、速度誤差、ガス、円盤、バルジ。速度はすべてkm/s。ガスの符号を維持。星は公表基準値。加速度変換は1 kpc ≈ 3.08568×10¹⁹ m。|
|TB-023 observations|map は Natural Earth 陸地の経緯度を横720・縦360へ正距円筒投影したパス。ages は PBDB の occurrence_no、古い側と新しい側の Ma、時代ラベル、reference_no。緯度経度と個票の記載文は出力しない。|
|reports/extracts.csv|原著等から転記した主要数値の監査用控え。計算の入力値は spec、content、表示コードにもある。更新時に同期する。|

## 取得記録

2026-12-31 JST。4ファイルの URL とハッシュは acquisition.json。SPARC では5対象の全半径を抜粋し、原表の参照記号を付した。原観測資料の例は Be87（Begeman 1987）、Be91（Begeman ほか 1991）、CB89（Carignan & Beaulieu 1989）、Da06（Daigle ほか 2006）、Fr11（Fraternali ほか 2011）。Fr02 は配布表の NGC2403 に記載があり、同表の略号一覧では対応が確認できない。関連する [Fraternali ほか 2002](https://doi.org/10.1086/340358) を追加照合先とする。

PBDB は [利用ガイド](https://escholarship.org/content/qt9gg7n69f/qt9gg7n69f.pdf) §1.6.4 のデータ利用条件に従い、データベース名と取得式を明記。採集地点数や生存頭数に変換しない。現在地図は [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)。個人情報を含む CHILDES 発話データは収録しない。抽出値だけから得られない精度やばらつきを付加していない。
