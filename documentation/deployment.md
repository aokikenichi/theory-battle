# GitHub Pages 公開手順

既存の aokikenichi/theory-battle の main /docs を使用。HTTPS、.nojekyll、プロジェクトパス /theory-battle/ を維持。タグの上書きと強制更新は禁止。配信外のファイルも公開リポジトリで読める。

1. GitHub の最新 main と作業起点を照合。差があれば新しい変更を確認する。src/episodes/arena.json の date、CHANGELOG、CITATION の日付を公開日（JST）に揃える。publication.txt は初版の固定日。
2. README の生成・試験をすべて実行。git diff、未追跡一覧、配信許可リスト、原典・許諾、画像を点検。docs だけでなく編集元、テスト、運用資料も一緒にコミット。ZIP、validation、ローカルプレビューや作業用の取得物は含めない。
3. git fetch origin main --tags で再確認し、通常の git push origin main または GitHub の既存 HEAD を親とする fast-forward で反映する。Pages 設定を変えない。
4. 配信後に以下を実行。キャッシュの古い間は確認を繰り返す。公開日が変わった場合は日付と生成物を更新して再確認。404復帰、ファイルのバイト一致、6件の主要操作、OGP、相互リンクを確認する。

```sh
python tests/acceptance.py --live
python tests/arena.py --live
```

5. 合格した公開コミットに未使用のタグを作成。v2.0.0 なら git tag v2.0.0 <確認したSHA> と git push origin refs/tags/v2.0.0 を使用できる。接続先のタグ一覧で確認。個人サイトの最新 main を別途確認し、Theory Battle の Featured、Projects、最新5件のニュースだけを編集する。相互リンクと配信を検査。
6. 問題発生時は原因コミットを git revert で打ち消し、同じ検証を通して通常更新する。告知と公開版の整合を確認。修正は新バージョンを使用する。
