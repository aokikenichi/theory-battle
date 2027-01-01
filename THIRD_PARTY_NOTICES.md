# 利用条件・クレジット

|対象|出典と扱い|
|---|---|
|書誌、著者・機関の公開名と識別子、引用メタデータ|[OpenAlex](https://openalex.org/transparency) 取得分を抽出・分類・集計。[CC0](https://creativecommons.org/publicdomain/zero/1.0/)。論文本文や抄録の権利とは別。|
|原著の記述値 A01–A27、実験・結果の要約|Cogitate Consortium et al., [Adversarial testing of global neuronal workspace and integrated information theories of consciousness](https://doi.org/10.1038/s41586-025-08888-1), Nature (2025), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本文・図説明から数値を抜粋し、翻訳、短縮、並べ替え、単位変換、独自の図表化を実施。設問と編集判定は本サイトによる。|
|その他の論文・論評・登録|文献情報、独自要約とリンク。リンク先の権利は各権利者に帰属。原著図、刺激画像、全文の再配布なし。|
|COGITATE の配布データと解析コード|[データ案内](https://cogitate-consortium.github.io/cogitate-data/02_overview/)・[コード](https://github.com/Cogitate-consortium/cogitate-msp1) は参照のみ。データ・コードは含めない。新規利用時は配布物ごとに条件を確認する。|
|図・ロゴ・OGP、編集文・プログラム|提供プロジェクトに基づく独自制作・改変。第三者由来部分を除き、新規の包括的利用許諾は設定していない。|
|フォントと依存関係|端末搭載フォントを指定。フォントファイル・外部実行ライブラリなし。Playwright・lxml等は検証用で配布物には含まない。|

予想と判断メモは当該ページのメモリー内のみ。解析タグ、アカウント、Cookieへの記録は実装していない。配信時はGitHub Pagesに接続し、外部原典は読者がリンクを開いた時に接続する。

## v2.0.0　新規5件

- TB-002　F. Lelli, S. S. McGaugh & J. M. Schombert (2016), [SPARC Galaxy Rotation Curve](https://doi.org/10.5281/zenodo.16284118), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。[登録情報](https://api.datacite.org/dois/10.5281/zenodo.16284118)、[原著 AJ 152, 157](https://doi.org/10.3847/0004-6256/152/6/157)、[プロジェクト](https://astroweb.case.edu/SPARC/)。この許諾の対象として使用するのはアーカイブの表から抽出した値と記号。5銀河の全177行から6列をJSON化、独自計算・再作図。Table 1 の原観測は NGC2403 Da06,Fr02、DDO154 Be91,CB89、NGC3198 Da06,Be91,Be87、NGC6503 Be91,Be87、NGC7814 Fr11。略号一覧にない Fr02 は転記どおり保持。[関連観測](https://doi.org/10.1086/340358)との対応は未確定。列と誤差は画面の原典欄にも記載。
- TB-007　原著の知見・抜粋した報告値と独自の抽象モデル。分子配列や実験記録は同梱しない。
- TB-011　[TalkBank の規則](https://talkbank.org/0share/faq.html)を参照。CHILDES は目録の案内と文献報告に限る。個票、発話、音声、転記の収録なし。教材の英語例は自作。
- TB-019　架空の試行例と独自実装の分布計算。参加者データは使わない。
- TB-023　[Paleobiology Database](https://paleobiodb.org/data1.2/occs/list.csv?base_name=Tyrannosaurus+rex&show=coords&limit=20)（2026-12-31、Tyrannosaurus rex、先頭20行）。ID・年代幅・区分の抜粋と集計。[利用ガイド §1.6.4](https://escholarship.org/content/qt9gg7n69f/qt9gg7n69f.pdf) に従う（[CC0](https://creativecommons.org/publicdomain/zero/1.0/)）。現代陸地は [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) 1:110m land（public domain）を正距円筒投影、座標丸め。
- 原著の報告値・要約は各 sources/ledger.json と reports/extracts.csv を参照。原著図版や全文、第三者のプログラム、フォント、コーパスを転載しない。新規表紙はStep 6の本作用AI生成イメージ。観測画像ではない。図はHTML/SVGで独自描画。共有画像は表紙と文字を組み合わせてブラウザで組版。新しい包括ライセンスは設定していない。
