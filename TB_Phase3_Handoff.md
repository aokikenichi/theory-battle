# Theory Battle　Phase 3 引き継ぎ

[公開サイト](https://aokikenichi.github.io/theory-battle/) · [Arena](https://aokikenichi.github.io/theory-battle/#arena) · [リポジトリ](https://github.com/aokikenichi/theory-battle) · [個人ポータル](https://aokikenichi.github.io/)

## Phase 1・2の成果

初版は研究勢力を調べた意識研究の対決。第2版では全6分野、23ラウンド、67図、21 Lab、90 Evidence Records。各記録は条件や解釈を含み、独立票に集約しない。公開状態、実URL試験、タグはリリース報告を参照。Generator の仕様や工程は未決定。

|対決と入口|固有の設計|移植時の注意|
|---|---|---|
|[TB-001 意識](https://aokikenichi.github.io/theory-battle/#overview)|二理論の事前予測と共同実験。刊行年で書誌集計を動かし、測定法ごとの結果を見る|登録・派生予測・探索解析を区別。両説を扱う論文の配分と暫定年を表示|
|[TB-002 宇宙](https://aokikenichi.github.io/theory-battle/battles/tb-002/)|回転曲線の格子探索と残差。銀河を替えた時の適合を比べる|誤差、単位、パラメータと自由度、スケール依存。適合から粒子の同定はできない|
|[TB-007 起源](https://aokikenichi.github.io/theory-battle/battles/tb-007/)|複製、代謝、区画の三者。外部供給と支援の関係を切り替える|機能の相補性と歴史的な成立順を区別。教材の記号は実分子ではない|
|[TB-011 言語](https://aokikenichi.github.io/theory-battle/battles/tb-011/)|単純文で合う仮説を関係節で見分ける。一般化に効く例を加える|教材用の作例、実験結果、自然発話を区別。個票の収録を前提にしない|
|[TB-019 確率](https://aokikenichi.github.io/theory-battle/battles/tb-019/)|同じ成功数から異なる条件付きの問いへ。事前分布、区間、検定|推論目標と繰り返しの単位を明記。方法論上の差を実験の勝敗に換算しない|
|[TB-023 地球史](https://aokikenichi.github.io/theory-battle/battles/tb-023/)|1980年から資料を順に開示。年代差と仮想応答を調べる|当時の選択肢と現在の合意、主因と寄与、誤差の範囲を別に記録|

## 共通化を検討する情報

- Battle は安定したID、和英題、問い、軸、紹介、分野、公開状態、表示順、画像・利用条件、URLを持つ。Theory の数を固定しない。Claim と Prediction は検証条件・反証条件・事前合意の有無を持ち、Argument には理由と反論を持たせる。
- Study、データセット、Evidence、Source の関係は多対多になり得る。1件のデータが複数の結論に現れる。原典URL、取得日、確認範囲、図表位置、単位、加工、誤差と許諾を追跡する。原データ・報告値・教材用の仮定を別にする。
- Round は問い、選択、開示、根拠、再考への参照を持つ。Timeline は出来事と出典、Theory Network は関係の種類と方向を表す。TB-001の7理論の地図と新規の模式図では必要な操作が違う。
- Mathematical Model の式、定義域、境界、限界、独立検算と Interactive Lab の入力・出力・初期化を分離する。予想・記録はページ内に限定。グラフには単位、凡例、テキストによる読み方を備える。

## 保守の起点

1. [26件の台帳](src/catalog.json) と [公開設定](src/episodes/arena.json) をIDで結合。未制作は TB-003〜006、008〜010、012〜018、020〜022、024〜026 の20件。各英題・分野・軸・形式は台帳を正とし、予定順や公開日を推測しない。
2. TB-001 は src 直下のJSON、docs/assets/js、tests/yearly.json。新規は src/episodes/battles 以下の content、labs、sources、data と shared の models、labs、plots、reader。[辞書](src/episodes/reports/data_dictionary.md)と[図台帳](src/episodes/reports/visualizations.csv)を参照。新規の claimId や argument は証拠内にあり、全概念の独立テーブルが存在するわけではない。
3. main の docs 配信と初版の全15ハッシュを維持。新規は battles/tb-xxx/#tb-xxx/lab/2 の形式で番号は1始まり。ホーム、Arena、個人TOP、出典を区別。[ビルド](README.md)・[保守](documentation/maintenance.md)・[公開](documentation/deployment.md)・[第三者条件](THIRD_PARTY_NOTICES.md)。
4. 書誌の定量比較は母集団、分類の対称性、重複配分、期間、欠測、感度分析が説明できる時に限る。条件が整わない5件は出来事を選んだ論争史。Research Presence ≠ Empirical Evidence ≠ Truth。

## 次段階で決めること

分野ごとの原典確認と許諾を誰が承認するか、事前予測がない場合の設問、三者以上や補完関係の表現、可視化の数え方、分野固有の数理・テストの差し替え、読者評価とアクセシビリティを検討する。現行コードには5件固有の分岐、TB-001専用状態、異なる証拠粒度がある。共通データの候補と実装の再利用可否は別々に評価する。
