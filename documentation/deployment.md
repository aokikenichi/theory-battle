# GitHub Pages

配信元は aokikenichi/theory-battle の main ブランチ /docs。Actionsの独自定義なし。設定は Settings → Pages → Deploy from a branch → main → /docs → Save。HTTPSを利用する。SPA は #power 等のハッシュを使う。プロジェクト名を変更する場合は canonical、OGP、404、CITATION、テストのURLも変更する。

1. README の生成・試験を完了し、git status と git diff --cached を確認。docs/ は tests/release.py の許可リストに限定する。ソースと保守資料も公開リポジトリに入るため同様に確認する。
2. git fetch origin と git merge --ff-only origin/main で確認後、レビュー済み変更のみ通常の git push origin main で反映する。分岐時は停止して差分を確認する。強制更新しない。
3. Pages デプロイの完了後、python tests/acceptance.py --live で HTTPS、全配信アセットのバイト一致、主要導線、404復帰を確認する。キャッシュが古い間は再確認する。初版の公開を確認した日だけを publication.txt と CITATION.cff に記録し、再生成・再配信・再試験する。
4. 確認した main の SHA を対象に GitHub Releases → Draft a new release から未使用の vX.Y.Z を作成する。変更履歴と制約を明記する。既存タグは上書きしない。
5. 不具合時は原因のコミットを git revert で打ち消す。直前の正常版との差を見て同じ検証を通し、通常のpushで戻す。公開版の確認後に修正版を別バージョンとして記録する。
