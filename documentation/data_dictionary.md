# 編集データ辞書

src/ 直下の各 JSON 名が docs/data/battle.js の D のキーになる。IDは配列の見た目の並びと分けて管理する。既存の C・A は位置参照もあるため並べ替えない。

|キー|構造と結合|
|---|---|
|catalog|[Battle ID, 英題, 分野, 対立軸, 特徴]。TB-001 のみ有効。|
|copy|C01–20、title、route、paragraphs、sources。表示位置は reader と各画面が決める。|
|nodes / relations|理論 id、authors、body、source。start / end は理論、type / reason は編集上の関係、sources は出典。|
|claims / predictions|G・I の core と bridge。予測 R01G 等から claim、round、criterion を参照。|
|round|R01–03。G / I、experiment、prompt、choices（全角／区切り）、answerIndex（0始まり）、result、readout、next。|
|evidence|E01–50。claim、prediction、round、source、proponentSource、quantitative[]、dataset で結合。条件と測定法、観測、判定と限界を別項目にする。|
|q|A01–27。panel、sample / sampleUnit、measure、value / unit、条件、解析とURL。A13は約150 ms。|
|src|Source ID をキーに title、author、year、url、scope、checked、逆参照。原典と変更後の解釈を分離。|
|history / future|eventId、year、type、source。future は現在の知見と次の検証案。|
|math / lab|式と意味・出典、L01–05 のガイドと計算限界。計算は models.js。|
|works / names|OpenAlex Work ID ごとに y 年、c 累積引用、f FWCI、a 著者と i 機関のID列、role 主な役割、tags は Strict / Balanced / Broad 順の G、I、GI、空文字。names はIDから公開名。|
|edges / checks / stamp|Balanced 引用元と引用先の組、仮分類と別に読んだ研究、書誌取得日。|
