#!/bin/bash
# 원본 outsourcing-site/index.html(아티팩트용, 문서 머리 없음) → 배포용 index.html(문서 머리 붙임)
SRC=/Users/junho/vs:code/outsourcing-site
cd "$(dirname "$0")"
mkdir -p assets && cp "$SRC/assets/kakao_profile.png" assets/
{
cat <<'H'
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="제조 전문 기업 운영 관리 올인원 대행 — 발주·재고·물류·출고·CS·거래처·MD·경리를 대표님 회사 이름으로 맡습니다.">
<meta property="og:title" content="팩토리 데스크 | 공장은 대표님이, 운영은 FACTORY DESK가">
<meta property="og:description" content="직원 3~4명이 나눠 하던 제조 운영 업무를 한 번에. 셀프 진단·비용 비교·운영 템플릿.">
<meta property="og:image" content="assets/kakao_profile.png">
<link rel="icon" href="assets/kakao_profile.png">
H
sed -n '1,/<\/style>/p' "$SRC/index.html" | grep -v 'claude:viewport'
echo '</head>'
echo '<body>'
sed '1,/<\/style>/d' "$SRC/index.html"
echo '</body>'
echo '</html>'
} > index.html
touch .nojekyll
echo "built $(wc -c < index.html) bytes"
