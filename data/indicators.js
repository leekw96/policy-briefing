// 경영환경 지표 데이터. 지표마다 최신 공식 발표값 하나를 둡니다.
// 새 발표가 나오면 해당 지표의 값·변화·기준시점·발표일·출처를 바꾸고, 발표가 없으면 그대로 둡니다.
// 근거 없는 추정값은 넣지 않습니다. 세부 품목값을 확인하지 못하면 확인된 상위 지표를 쓰고 note에 적습니다.
// change: 화면에 표시할 변화 문구, trend: up / down / flat (화살표 방향), tone: good / bad / neutral (회사 입장 색)
window.INDICATORS = {
 "updated": "2026.12.01",
 "groups": [
  {"key": "sales", "name": "판매·수요", "desc": "가공식품이 얼마나 팔릴지"},
  {"key": "cost", "name": "가격·원가", "desc": "매입가와 판매가 흐름"},
  {"key": "env", "name": "경영 환경", "desc": "환율·금리"}
 ],

 "channels": {
  "name": "채널별 식품 매출 (전년동월비)",
  "period": "2026년 10월", "released": "2026.11.25",
  "scope": "주요 유통업체 26개사(오프라인 15·온라인 11) 집계. 국가데이터처 전체 시장 통계와 기준이 다름.",
  "note": "지난해 추석(10월)이 올해는 9월이어서 10월 오프라인 식품 매출은 기저효과로 크게 낮게 나옴.",
  "source": "산업통상부 주요 유통업체 매출동향(이투데이 보도)",
  "url": "https://www.etoday.co.kr/news/view/2652708",
  "rows": [
   {"channel": "온라인(주요 11개사)", "item": "식품", "value": 17.2},
   {"channel": "편의점", "item": "가공식품", "value": 3.9},
   {"channel": "SSM(기업형 슈퍼)", "item": "신선·조리식품", "value": 5.0, "extra": "농수축산물 +2.1%, 가공식품 수치 미공개"},
   {"channel": "백화점", "item": "식품", "value": -2.6},
   {"channel": "대형마트", "item": "식품", "value": -13.1},
   {"channel": "오프라인 전체", "item": "식품군", "value": -2.3}
  ]
 },
 "items": [
  {"group": "sales", "name": "소매판매 – 음식료품 등 비내구재", "value": "-2.6", "unit": "% 전월비",
   "change": "전년동월비 -1.4%", "trend": "down", "tone": "bad",
   "period": "2026년 10월", "released": "2026.11.30",
   "note": "소매판매액지수 전체는 전월비 -4.2%(6년 3개월 만의 최대 낙폭), 전년동월비 -2.7%. 9월 추석 효과에 따른 기저효과.",
   "source": "국가데이터처 산업활동동향(아시아경제 보도)", "url": "https://view.asiae.co.kr/article/2026113009161654999"},
  {"group": "sales", "name": "온라인쇼핑 – 음·식료품 거래액", "value": "3조 4,715", "unit": "억원",
   "change": "전년동월비 +13.7% (9월 +4.0%)", "trend": "up", "tone": "good",
   "period": "2026년 10월", "released": "2026.12.01",
   "note": "전체 온라인쇼핑 거래액의 14.1%. 온라인 장보기 수요 증가.",
   "source": "국가데이터처 온라인쇼핑동향(데일리안 보도)", "url": "https://www.dailian.co.kr/news/view/1721720/10%EC%9B%94-%EC%98%A8%EB%9D%BC%EC%9D%B8%EC%87%BC%ED%95%91-247%EC%A1%B0%EC%9B%90-%EB%8F%8C%ED%8C%8C%EB%AA%A8%EB%B0%94-2026"},
  {"group": "sales", "name": "소비자심리지수(CCSI)", "value": "103.1", "unit": "",
   "change": "전월비 -2.3p (10월 105.4)", "trend": "down", "tone": "bad",
   "period": "2026년 11월", "released": "2026.11.24",
   "note": "100보다 크면 장기평균보다 낙관적. 두 달 연속 하락, 4월 이후 최저.",
   "source": "한국은행 소비자동향조사(중기이코노미 보도)", "url": "https://www.junggi.co.kr/news/articleView.html?idxno=38617"},
  {"group": "cost", "name": "소비자물가 – 가공식품", "value": "+2.9", "unit": "% 전년동월비",
   "change": "9월 +2.1%에서 확대, 11개월 만의 최고", "trend": "up", "tone": "neutral",
   "period": "2026년 10월", "released": "2026.11.03",
   "note": "소비자물가 전체는 전년동월비 +2.8%. 11월 소비자물가는 12월 초 발표 예정.",
   "source": "국가데이터처 소비자물가동향(토요경제 보도)", "url": "https://sateconomy.co.kr/news/view/1065579495565960"},
  {"group": "cost", "name": "생산자물가 – 식료품", "value": "-3.8", "unit": "% 전월비",
   "change": "생산자물가 전체 전월비 -0.1%, 전년동월비 +7.2%", "trend": "down", "tone": "good",
   "period": "2026년 10월", "released": "2026.11.20",
   "note": "'식료품'은 특수분류(신선식품 포함) 값. 공산품 중 음식료품 세부값은 원문 확인 후 반영 예정.",
   "source": "한국은행 생산자물가지수(아시아경제 보도)", "url": "https://view.asiae.co.kr/article/2026112005452106469"},
  {"group": "cost", "name": "수입물가지수(원화 기준)", "value": "156.86", "unit": "(2020=100)",
   "change": "전월비 -1.8%, 전년동월비 +13.5%", "trend": "down", "tone": "neutral",
   "period": "2026년 10월", "released": "2026.11.13",
   "note": "전체 수입물가 값. 음식료품 세부값은 원문 확인 후 반영 예정. 환율·유가 하락 영향.",
   "source": "한국은행 수출입물가지수(M이코노미뉴스 보도)", "url": "https://www.m-economynews.com/news/article.html?no=72960"},
  {"group": "env", "name": "원/달러 환율", "value": "1,326.1", "unit": "원",
   "change": "전 거래일 대비 +1.3원 (11.30 1,324.8원)", "trend": "up", "tone": "neutral",
   "period": "2026.12.01 종가", "released": "2026.12.01",
   "note": "소폭 상승으로 1,320원대 중반 유지. 환율 상승은 수입 상품 매입 원가에 불리하나 변동폭은 작음.",
   "source": "서울 외환시장(서울파이낸스 보도)", "url": "https://www.seoulfn.com/news/articleView.html?idxno=644522"},
  {"group": "env", "name": "기준금리", "value": "3.25", "unit": "%",
   "change": "+0.25%p 인상 (3.00% → 3.25%)", "trend": "up", "tone": "bad",
   "period": "2026.11.26 금통위", "released": "2026.11.26",
   "note": "올해 세 번째 인상. 차입 이자비용 증가 요인.",
   "source": "한국은행 통화정책방향 결정문(뉴스1 보도)", "url": "https://www.news1.kr/economy/trend/6366779"}
 ]
};
