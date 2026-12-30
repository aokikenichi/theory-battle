# THEORY BATTLE

**Where Great Ideas Clash.**　学問を遊び直す。 — Fun is All You Need.

[サイトを開く](https://aokikenichi.github.io/theory-battle/) · [研究勢力](https://aokikenichi.github.io/theory-battle/#power) · [実験を予想する](https://aokikenichi.github.io/theory-battle/#rounds)

![意識はどのように生まれるのか？ GNWT vs. IIT](docs/assets/cover.png)

## TB-001　Where Does Consciousness Happen?

顔が見えて、やがて消える。消えたことを脳が捉えたとき、前頭前野でもう一度「点火」が起きるだろうか。大域神経作業空間理論（GNWT）と統合情報理論（IIT）の異なる予測を、実際に行われた共同実験で追う。

- **Power Balance** で刊行年を動かす。共通文献を一緒に数えたり、引用・著者・機関をたどったりしながら、二つの研究領域がどこで交わるかを探る。
- **The Rounds / COGITATE Direct Battle** で場所・維持・結合の結果を予想する。Evidence Board では50件の条件・注記・外部研究を、手法や領域ごとに読める。
- **Interactive Lab** で予想し、再帰回路を切り、2ビット系の内在情報を計算し、判断を記録して、人工パターンを比べる。入力は送信しない。再読み込みで消える。

研究活動の規模、実験による裏付け、理論の真偽を区別する。同じデータを使った分析を独立票として足し合わせない。COGITATE は合意した派生予測を検討した。理論全体の勝者は決めていない。

## データと出典

[OpenAlex](https://openalex.org/) の2026-12-29取得分。初期表示は2025年、2026年は暫定。[計画](https://doi.org/10.1371/journal.pone.0268577)、[登録](https://osf.io/92tbg/)、[原著](https://doi.org/10.1038/s41586-025-08888-1)を参照。原著の記述値を日本語で再構成しており、公開配列の取得・生データの再解析は行っていない。[方法と限界](documentation/methodology.md)を参照。

## 動かす

そのまま docs/index.html を開ける。HTTPの場合は次を実行し、[ローカルサイト](http://127.0.0.1:8000/)を開く。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## 生成と検証

Python 3.12、Node.js 22 で確認。通常の生成は Python 標準ライブラリのみ。テストはリポジトリ直下で実行する。

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m playwright install --only-shell chromium webkit
python scripts/build.py
node tests/numerical.js
python tests/markup.py
python tests/release.py
python tests/browser.py chromium webkit
python tests/acceptance.py
```

- docs/ の HTML・CSS・JS・OGP が配信対象。docs/assets/ は直接編集する。docs/index.html と docs/data/battle.js は自動生成。
- src/ は編集用の公開可能なデータ、scripts/ は生成処理、tests/ は基準値・検証、documentation/ は仕様と運用。生成される単独HTMLと validation/ は配信対象外。
- [データ辞書](documentation/data_dictionary.md)・[更新](documentation/maintenance.md)・[公開](documentation/deployment.md)・[次の対決](TB_Phase2_Handoff.md)。初版で遊べるのは TB-001 のみ。他25件は順未定の候補。
- [第三者の権利](THIRD_PARTY_NOTICES.md)。独自コード、編集文、独自図を一括してオープンソース化する許諾は設定していない。

Theory Battle is a Japanese interactive account of scientific disagreements. Predict an experimental outcome before seeing what researchers observed.
