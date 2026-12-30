# THEORY BATTLE　Phase 2 / Step 6 引き継ぎ

[公開先](https://aokikenichi.github.io/theory-battle/) ・ [リポジトリ](https://github.com/aokikenichi/theory-battle) ・ v1.0.0

Phase 1 の成果は TB-001「Where Does Consciousness Happen?」の15画面、20コンテンツ、14可視化、5 Lab。2026-12-30 に初版を公開。初版の検証記録は配布ZIPの TB_Step4_Release_Report.md と validation/ を参照。Step 6 は代表例の選定から始める。26件のIDを保持し、表示順と制作順を分ける。

## 追加に必要な材料

1. 分野・問い・説明対象・理論の版・人物・時代範囲を定義し、中心原理と検証に必要な補助仮定を分ける。各陣営の一次文献、批判、実験計画、事後応答、利用条件、確認日を資料台帳へ。
2. 共通の観測で予測を区別できるか、同じ語や量を測っているか点検。計画、観測、提唱者の読み、編集評価、未検証の条件を別々に起稿する。結果を隠す段階でネタバレがないか確認。
3. 書誌比較を使うなら、検索式・期間・採否・両帰属・識別子・欠測・感度分析を揃える。偏りが大きければ概念図と論争史だけを選ぶ。教育モデルには例題・独立の基準値・範囲外の解釈を付ける。
4. src/catalog.json のIDをキーに対象を選び、別のデータとURLを用意。現状は一戦分の D、画面の状態、色、テストが共通のグローバル変数に入る。最初の追加時は Battle ごとのディレクトリと独立したHTMLで隔離し、TB-001 の既存ハッシュを維持する。完成後にだけ reader.js の arena() にリンクを追加する。共通化は実例を比べて決める。

## 既存資産の使い分け

|部分|再利用できるもの|TB-001依存と必要作業|
|---|---|---|
|構成・デザイン|scripts/template.html、reader.js の表示・表・出典・ハッシュ、arena.css の濃紺、金、青の丸と朱の菱形、文字と記号の併記|顔の表紙、章名、C01–20 の対応、OGP、canonical と404は個別調整|
|理論と論証|nodes、relations、claims、predictions、round、evidence、src の参照構造。辞書は documentation/data_dictionary.md|G/I、PFC、刺激条件、A01–27の位置参照、COG-EXP1 は専用。独立性を dataset で確認し、ID は対決単位で名前空間を分ける|
|研究勢力|works、names、edges、stamp と models.js の年集計、power.js のスライダー・図表|G/I/GI、1988–2026、分数配分、二系列線と帯、固定解説、引用方向を変更。研究活動は支持率を表さない|
|予想・証拠|rounds.js の7段階、予想後の開示、再選択、条件別カード、フィルタ|選択肢と判定基準を個別設計。3問固定の配列、R02の電極、R03の同期、Nature図番号を流用しない|
|論争史と地図|atlas.js の年・種類・関係の探索|座標と略称は現在7理論専用。理論数、関係の種類、原典に合わせる|
|Lab|labs.js の切替、比較、記録・撤回、models.js の純粋関数と検算構造|L01 は設問再設計、L04 は条件別主観記録を転用可能。L02・L03・L05 の数理は固有。個人入力の外部送信なしを保持|

## 対決形式による変更

- 三説以上なら配色と記号を増やし、予測は行列にする。共通文献は採用理論数で配分し直す。
- 比較不能な勢力を無理に数値化しない。歴史的決着がある時は当時の情報だけで予想し、現在の合意と残る適用限界を時系列で示す。
- 直接対決のない場合は独立研究を並べ、共通の実験や事前合意があるように見せない。相補的説明なら対象の水準と併存条件を比較する。
- 哲学・方法論では前提、思考実験、反例、応答の関係をたどる。実験的な支持・反証のラベルを自動適用しない。

## 検証と公開

README のビルド・数値・構文・ブラウザ試験を両対決に適用する。新規IDと原典の両方向の参照、空集合、前後移動、状態分離、狭幅・タッチ、再読込、オフライン、入力のエスケープを確認する。初版の41ケースと117行を保持し、新規データは別の検算値を準備。documentation/maintenance.md と deployment.md に沿って main の docs/ だけを配信し、実URL受入後にタグを付ける。

残る検証は実機Safari・読み上げ、読者による理解度の確認、書誌分類の拡張監査、登録時版・補遺・定量値の独立照合。配列や生データを追加する場合は権利と実験条件を再確認する。汎用Generatorはこの段階では作らない。

## Step 5 の候補一覧

|ID|問い|分野|対立軸|状態|
|---|---|---|---|---|
| TB-001|Where Does Consciousness Happen?|Consciousness neuroscience|GNWT / IIT|初版 |
| TB-002|The Missing Gravity Battle|Astrophysics|Particle dark matter / MOND & modified gravity|候補 |
| TB-003|What Does Quantum Mechanics Mean?|Physics/philosophy|Copenhagen-family / Everett / Bohm / relational etc.|候補 |
| TB-004|Is Dark Energy Really Constant?|Cosmology|Λ / dynamical DE / modified gravity|候補 |
| TB-005|Why Does the Universe Expand at Two Speeds?|Cosmology|Systematics / early new physics / late new physics|候補 |
| TB-006|Does a Black Hole Destroy Information?|Quantum gravity|Complementarity / firewall / islands & holography families|候補 |
| TB-007|Which Came First: Genes or Metabolism?|Origin of life|RNA/replication-first / metabolism-first / compartment-first|候補 |
| TB-008|Evolution by Selection or Drift?|Molecular evolution|Selectionism / neutral & nearly-neutral theories|候補 |
| TB-009|Who Gets the Credit for Cooperation?|Evolution|Kin/inclusive fitness / multilevel selection|候補 |
| TB-010|Why Do We Age?|Evolution/geroscience|Mutation accumulation / antagonistic pleiotropy / disposable soma & optimization views|候補 |
| TB-011|Is Language Built In or Built from Use?|Linguistics|Generative/nativist / usage-based/constructivist / hybrids|候補 |
| TB-012|Are Emotions Natural Kinds?|Psychology|Basic emotion / psychological construction|候補 |
| TB-013|Where Does a Memory Live After Years?|Neuroscience|Standard systems consolidation / multiple-trace & transformation|候補 |
| TB-014|Do We Infer the World or Directly Perceive It?|Cognitive science|Predictive processing / ecological direct perception|候補 |
| TB-015|Reward Maximizer or Free-Energy Minimizer?|Computational neuroscience|Reinforcement learning / Active Inference|候補 |
| TB-016|Symbols or Neural Networks?|AI|Symbolic / connectionist / neuro-symbolic|候補 |
| TB-017|Predict Pixels/Tokens or Predict Representations?|AI|Autoregressive/generative prediction / JEPA-family|候補 |
| TB-018|What Does “Cause” Mean in Data?|Causal inference|Structural Causal Models / Potential Outcomes|候補 |
| TB-019|What Is Probability Telling Us?|Statistics|Bayesian / frequentist|候補 |
| TB-020|What Makes Economies Boom and Bust?|Macroeconomics|RBC / New Keynesian / financial-cycle approaches|候補 |
| TB-021|Why Britain? Why Then?|Economic history|High-wage/coal / Great Divergence / institutions & trade explanations|候補 |
| TB-022|Who Reached the Americas First?|Archaeology|Clovis-first / post-LGM pre-Clovis / deeper pre-LGM models|候補 |
| TB-023|What Killed the Dinosaurs?|Earth science|Chicxulub-dominant / Deccan-volcanism contribution / combined models|候補 |
| TB-024|How Does Science Progress?|Philosophy of science|Popper / Kuhn / Lakatos|候補 |
| TB-025|Is Mathematics Discovered or Invented?|Philosophy of mathematics|Platonism / formalism / nominalism|候補 |
| TB-026|What Drives Alzheimer’s Disease?|Medicine/neuroscience|Amyloid-centric / tau-network / neuroinflammation & multifactorial models|候補 |
