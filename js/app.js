{
const IMG={"s03": "images/s03.jpg", "s08": "images/s08.jpg", "s11": "images/s11.jpg", "s15": "images/s15.jpg", "s19": "images/s19.jpg", "swatch": "images/swatch.jpg", "emoA": "images/emoA.jpg", "emoB1": "images/emoB1.jpg", "emoB2": "images/emoB2.jpg", "emoC1": "images/emoC1.jpg", "emoC2": "images/emoC2.jpg", "sk1": "images/sk1.jpg", "sm_main": "images/sm_main.jpg", "sm_new": "images/sm_new.jpg", "sm_old": "images/sm_old.jpg", "sm_search": "images/sm_search.jpg", "sm_result": "images/sm_result.jpg", "sm_apply": "images/sm_apply.jpg", "sm_my": "images/sm_my.jpg", "tv_asis": "images/tv_asis.jpg", "tv_tobe": "images/tv_tobe.jpg", "tv_flow": "images/tv_flow.jpg", "tx_gx": "images/tx_gx.jpg", "tx_ux": "images/tx_ux.jpg", "tx_guide": "images/tx_guide.jpg", "ck_asis": "images/ck_asis.jpg", "ck_tobe": "images/ck_tobe.jpg", "ck_gnb": "images/ck_gnb.jpg", "ck_quick": "images/ck_quick.jpg", "ck_order": "images/ck_order.jpg", "tx_ds": "images/tx_ds.jpg", "sk_tbmain": "images/sk_tbmain.jpg", "sk_tbintro": "images/sk_tbintro.jpg", "sk_cmp": "images/sk_cmp.jpg", "sk_quote": "images/sk_quote.jpg", "sk_detail": "images/sk_detail.jpg", "sk_samsung": "images/sk_samsung.jpg", "sk_1yr": "images/sk_1yr.jpg", "sk_sell": "images/sk_sell.jpg", "sk_banner": "images/sk_banner.jpg"};
const $=s=>document.querySelector(s);
const won=n=>n.toLocaleString('ko-KR');
const ARW='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PH=['컨설팅','제안 - 수주','기획','설계','디자인','개발','운영'];
const CH=a=>a.map(x=>`<span class="chip">${x}</span>`).join('');
const P={
/* ======================= CTKCLIP ======================= */
'ctkclip':{fit:['서비스 전략~설계 전 과정','사용자 시나리오 중심 IA','탐색 경험 개선','사용자 FO·관리자 BO 설계'],k:'build',t:'CTKCLIP 플랫폼 고도화',en:'CTKCLIP Cosmetic Platform',per:'2025.09 – 2026.03',type:'WEB / MOBILE',role:'PL (UI/UX)',con:'50%',ph:[2,3,4,5],live:'https://www.ctkclip.com/',
 card:{t:'사용자 FO와 관리자 BO를 다시 설계한 뷰티 플랫폼',p:[['ck_tobe','메인'],['ck_quick','빠른 제품 찾기']]},
 lead:'CTKCLIP은 소싱부터 유통까지, 화장품을 만드는 전 과정을 디지털로 옮긴 엔드투엔드 플랫폼입니다. 사용자·파트너·관리자가 서로 맞물려 움직이도록 플랫폼의 뼈대를 다시 세우는 프로젝트에서, 사용자 FO와 관리자 BO 설계를 맡았습니다.',
 cover:'ck_tobe',
 secs:[
 {k:'Overview',toc:'개요',h:'사이트 개편을 넘어, 뷰티 비즈니스의 흐름을 옮기는 일',p:['공급자와 수요자, 운영 주체가 서로 유기적으로 반응할 수 있도록 플랫폼의 근간이 되는 아키텍처를 전면 재설계했습니다.','제가 맡은 영역에서는 사용자에게 탐색의 피로도를 낮추는 큐레이션과 몰입형 인터랙션을, 관리자에게 모든 데이터의 흐름을 한눈에 보는 통합 거버넌스 시스템을 제공했습니다. 파트너 영역은 다른 담당자가 설계했습니다.'],
  html:`<div class="grid3"><div class="box"><span class="own">담당</span><h3>사용자 FO</h3><div class="chips">${CH(['공통·메인','PLP/PDP','회원가입','클립솔루션','검색','CTKCLIP WITH YOU','문의하기','INSIGHTS','장바구니(샘플)','소량생산(MOQ1K)','마이페이지'])}</div></div><div class="box dim"><span class="own off">비담당</span><h3>파트너</h3><div class="chips">${CH(['랜딩·가입·로그인','제품 관리','제품 문의','샘플 요청','현황·인증서','리포트','고객센터','회사 정보'])}</div></div><div class="box"><span class="own">담당</span><h3>관리자 BO</h3><div class="chips">${CH(['대시보드','회원관리','사이트관리','제품관리','샘플관리','문의/프로젝트','파트너관리','시스템관리','HR'])}</div></div></div>`},
 {k:'Pain Point',toc:'문제',h:'파편화된 정보 구조로 연결성이 부족했던 CTKCLIP',p:['리뉴얼 이전의 플랫폼은 방대한 제품군과 소싱 데이터를 효율적으로 담아내지 못하는 구조였습니다. 메인은 제공 서비스를 단순히 나열했고, GNB는 전체 뎁스가 한 번에 펼쳐져 무엇부터 봐야 할지 알기 어려웠습니다.'],
  ul:['복잡한 서비스 이용 흐름','어려운 제품 및 솔루션 파악','신규 사용자 진입 장벽'],img:'ck_asis',cap:'AS-IS · 서비스를 나열하던 기존 메인'},
 {k:'Pain Point',h:'사용자 여정을 방해하는 비효율적 인터페이스',p:['주문 조회처럼 자주 쓰는 화면도 정보의 우선순위가 불분명하고 경로가 복잡했습니다. 레이아웃이 분산되어 있고, 사용자가 해야 할 행동이 여러 곳에 흩어져 있어 다음 행동으로 이어지지 못했습니다.'],img:'ck_order',cap:'AS-IS · 분산된 레이아웃과 복잡한 액션 유도'},
 {k:'Direction',h:'‘콘텐츠 나열’에서 ‘사용자 시나리오 중심’으로',p:['기존 플랫폼은 백과사전식 인덱스처럼 수많은 기능이 섞여 있어, 사용자가 진입하자마자 “어디로 가야 할지”를 먼저 고민해야 했습니다. 이 파편화된 경험이 진입 장벽을 높이고 이탈을 부르는 결정적 원인이라고 판단했습니다.','그래서 플랫폼의 체질을 공급자 중심의 나열식 정보 구조에서 사용자 시나리오 중심의 플로우로 바꾸는 것을 리뉴얼의 방향으로 정했습니다.'],
  html:`<div class="grid3"><div class="box"><div class="num">01</div><h3>로그인 상태·권한별 온보딩</h3><p>처음 온 사람과 다시 온 사람, 파트너에게 서로 다른 첫 화면을 보여줍니다.</p></div><div class="box"><div class="num">02</div><h3>마케팅까지 품는 GNB</h3><p>직관적인 구조에 큐레이션 배너를 결합해 탐색과 홍보를 함께 처리합니다.</p></div><div class="box"><div class="num">03</div><h3>의사결정 기준의 탐색</h3><p>제형·성분·패키징처럼 실제 결정에 쓰는 속성을 필터의 상위 기준으로 올렸습니다.</p></div></div>`},
 {k:'Solution',toc:'해결',h:'로그인 상태와 권한에 따른 맞춤형 온보딩',p:['메인 상단을 사용자에 따라 바뀌는 스토리 영역으로 만들었습니다. 로그인한 사용자에게는 이름을 부르며 다음 단계를 제안하고, 해시태그 탭으로 관심사별 콘텐츠를 바로 고를 수 있게 했습니다. 결과적으로 플랫폼은 서비스를 모아둔 채널을 넘어, 사용자의 비즈니스를 서포트하는 가이드 역할을 하게 되었습니다.'],img:'ck_tobe',cap:'TO-BE · 로그인 사용자 맞춤 메인'},
 {k:'Solution',h:'직관적인 구조에 마케팅 활용도를 더한 GNB',p:['제형·용기·악세사리의 3축으로 1뎁스를 정리하고, 카테고리 옆에 테마별·피부고민별 큐레이션과 추천 제형 배너를 함께 배치했습니다. 메뉴를 여는 순간이 곧 제품을 발견하는 순간이 되도록 했습니다.'],img:'ck_gnb',cap:'CREATE YOUR PRODUCT 메가 메뉴'},
 {k:'Solution',h:'고민은 짧게, 결정은 확실하게 만드는 탐색 과정',p:['기존 검색은 결과의 노이즈가 심하고 필터 기준이 모호해, 원하는 제품까지 불필요한 스크롤과 클릭을 반복해야 했습니다.','‘빠른 제품 찾기’는 제품 특징으로 찾기와 솔루션으로 찾기, 두 갈래로 시작합니다. 데이터를 나열하는 대신 맥락이 있는 질문으로 판단 속도를 높였고, 이는 견적 요청과 비즈니스 매칭으로 이어지는 흐름을 만들었습니다.'],img:'ck_quick',cap:'빠른 제품 찾기 진입 모달',demo:'quick'},
 {k:'Focus',toc:'MOQ1K',h:'가장 공들인 메뉴, MOQ1K',p:['1,000개 단위 소량생산을 견적부터 계약·결제까지 온라인에서 끝내는 메뉴입니다. 기획부터 화면 설계까지 직접 맡았습니다.'],html:`<div class="cta" style="margin-top:0"><div><h3>MOQ1K 소량생산 견적·주문</h3><p>설계 의도와 화면, 동작하는 데모까지</p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn g" href="#moq1k">케이스 보기</a><a class="btn" href="#moq1k-demo">테스트 사용해보기 →</a></div></div>`}
 ]},
/* ======================= SK ======================= */
'skrent':{fit:['멀티 디바이스(PC/MO) 운영','신규 상품 페이지 설계','가격 비교·견적 경험 개선','마케팅·개발 간 조율'],k:'ops',t:'SK 렌터카 통합 운영',en:'SK Rent-a-Car Integrated System Operations',per:'2025.03 – 2025.08',type:'PC / MO Web',role:'PA (UI/UX)',con:'30%',team:'기획 5 · 디자인 3 · 프론트 10 · 백엔드 15',ph:[2,3,4,6],
 card:{t:'렌탈부터 중고차 구매까지, 다이렉트 플랫폼의 화면을 기획·운영',p:[['sk_tbmain','타고BUY 메인'],['sk_cmp','1:1 비용 비교']]},
 lead:'SK렌터카 다이렉트는 오프라인의 번거로운 렌탈 절차를 디지털로 옮긴 온라인 전용 플랫폼입니다. 신규 상품 ‘타고BUY’ 오픈부터 제휴 프로모션, 상품 페이지 개선까지, 고객이 막힘없이 계약까지 닿는 흐름을 기준으로 운영 화면을 기획하고 설계했습니다.',
 cover:'sk_tbmain',
 secs:[
 {k:'Role',toc:'역할',h:'마케팅 기획이 사이트 기능이 되기까지의 간극을 좁히는 일',p:['통합 운영 프로젝트에서 SK렌터카 다이렉트라는 메인 접점을 고객의 시선으로 재구성하고 관리했습니다.','시시각각 바뀌는 렌탈 시장의 트렌드와 마케팅 전략을 사이트에 바로 반영해야 했기에, 기획과 실행 사이의 시간을 줄이는 것이 운영의 핵심이었습니다. 신규 상품과 프로모션 페이지를 빠르게 열면서도 브랜드 톤을 지키고, 기획과 개발 사이에서 요구를 조율했습니다.'],
  html:`<div class="grid3"><div class="box"><div class="num">01</div><h3>신규 상품 오픈</h3><p>중고차 렌탈 후 인수 상품 ‘타고BUY’의 소개·메인·차량 선택·견적 화면</p></div><div class="box"><div class="num">02</div><h3>제휴 프로모션</h3><p>임직원·제휴사 전용 랜딩과 상담 신청 배너, 폐쇄몰 GNB</p></div><div class="box"><div class="num">03</div><h3>상품·공통 개선</h3><p>1년 렌터카 페이지 개선, 내 차 팔기, 아코디언·얼럿 등 공통 UI</p></div></div>`},
 {k:'Case 1 · 타고BUY',toc:'타고BUY',h:'“사기 전에 타보고 산다”를 한 화면에 설명하기',p:['타고BUY는 품질이 보장된 중고차를 최대 12개월까지 렌탈로 타본 뒤, 원할 때 인수할 수 있는 신규 상품이었습니다. 처음 보는 상품 구조를 고객이 단숨에 이해하는 것이 가장 큰 과제였습니다.','그래서 메인 상단에서 바로 ‘중고차 구입 vs 타고BUY’ 가격을 막대로 비교해 보여주고, 원하는 날 인수·보증수리 무상제공 같은 혜택을 이어 붙였습니다. 소개 페이지는 인수 예측 → 계약 현황 확인 → 명의 변경의 3단계와 보증 연장 서비스(EW6)를 순서대로 풀었습니다.'],pair:[['sk_tbmain','타고BUY 메인 · 가격 비교와 계약 혜택',1],['sk_tbintro','타고BUY 소개 · 인수 3단계와 보증 연장',1]]},
 {k:'Case 2 · 비교표 개선',h:'숫자를 나열하는 비교표에서, 내 선택이 보이는 1:1 비교로',p:['차량 선택 단계의 비교표는 항목이 많아 고객이 “그래서 얼마나 이득인지”를 한눈에 알기 어려웠습니다.','실제 고객 사례를 앞세워 ‘중고차 구입’과 ‘타고BUY’의 연간 총비용을 1:1로 맞세우고, 절감액을 가장 크게 보여주도록 바꿨습니다. 기간을 고르면 금액이 바로 바뀌고, 세부 항목(구입비·유지비)은 ‘비교정보 자세히 보기’로 펼치게 했습니다. 견적 화면에서는 슬라이더로 인수 시점을 움직이며 총 부담 금액을 미리 계산해 볼 수 있습니다.'],pair:[['sk_cmp','차량 선택 · 실제 견적서 기반 1:1 비교',1],['sk_quote','견적 · 인수 시점별 총 비용 예측']]},
 {k:'Case 3 · 차량 상세',h:'믿고 고를 수 있는 근거를 한 페이지에',p:['중고차 구매 결정의 핵심은 신뢰입니다. 기본정보·옵션정보를 아이콘과 표로 정리하고, 점검 내역 리포트와 보험사고 이력을 버튼 하나로 확인하도록 상세 페이지를 구성했습니다.'],img:'sk_detail',cap:'타고BUY 차량 상세 · 기본·옵션 정보와 점검·사고 이력',tall:1},
 {k:'Case 4 · 제휴 프로모션',toc:'프로모션',h:'제휴사 임직원을 위한 전용 랜딩',p:['삼성생명·삼성화재 등 제휴사 임직원을 위한 전용 프로모션 페이지를 설계했습니다. 혜택 3가지를 카드로 먼저 보여주고, 특가 차량 목록과 계약 조건, 1:1 맞춤 상담 신청까지 한 흐름으로 이어지게 했습니다. 유입 경로별 상담 신청 띠배너와 폐쇄몰 전용 GNB도 함께 정의했습니다.'],img:'sk_samsung',cap:'제휴사 임직원 전용 프로모션 랜딩',tall:1},
 {k:'Case 5 · 상품 페이지 개선',h:'누구에게 맞는 상품인지 먼저 말해주기',p:['1년 렌터카 페이지는 상품 조건만 나열돼 있었습니다. “딱 1년만 신차를 타고 싶어요”처럼 실제 고객의 상황을 말풍선으로 먼저 보여주고, 추천 차량과 렌탈 조건, 이용 방법 4단계를 이어 배치했습니다. 시안 여러 안을 비교하며 방향을 정했습니다.'],img:'sk_1yr',cap:'1년 렌터카 페이지 개선안',tall:1},
 {k:'Case 6 · 내 차 팔기',h:'5단계로 보여주는 비대면 판매 과정',p:['처음 이용하는 고객도 과정을 예상할 수 있도록 신청부터 명의 이전까지를 5단계 로드맵으로 시각화하고, 추가 혜택과 매입 기준, 자주 묻는 질문을 정리했습니다. 지역 맞춤 메인 배너는 PC·태블릿·모바일 세 가지 크기로 함께 설계했습니다.'],pair:[['sk_sell','다이렉트 내 차 팔기 랜딩',1],['sk_banner','메인 배너 · 제주도민 EV 특별 혜택']]},
 {k:'Archive',toc:'산출물 모음',h:'운영 산출물 모음',p:['썸네일을 누르면 페이지 전체를 크게 볼 수 있습니다.'],gal:[['sk_tbmain','타고BUY 메인'],['sk_tbintro','타고BUY 소개'],['sk_cmp','차량 선택 · 1:1 비교'],['sk_quote','견적'],['sk_detail','차량 상세'],['sk_samsung','제휴 프로모션 랜딩'],['sk_1yr','1년 렌터카 개선'],['sk_sell','내 차 팔기']]}
 ]},
/* ======================= TMAX ======================= */
'tmax':{fit:['VoC 기반 우선순위 운영','디자인 시스템 구축','UX 리서치 기반 기능 재정비','팀장 리딩'],k:'build',t:'티맥스 가이아 큐브 스튜디오',en:'Tmax Gaia CUBE Studio',per:'2023.09 – 2024.10',type:'WEB',role:'PL (UI/UX)',con:'50%',team:'기획 3 · 디자인 3 · 프론트 8 · 백엔드 42',ph:[2,3,4],
 card:{t:'누구나 앱을 만드는 올인원 노코드 스튜디오 UI 설계',p:[['tx_gx','GX 스튜디오'],['tx_ux','UX 스튜디오']]},
 lead:'가이아 큐브는 개발자가 아닌 사람도 앱을 만들 수 있도록 설계된 올인원 노코드 스튜디오입니다. 방향이 흐릿해 기능만 쌓여가던 스튜디오에 우선순위와 질서를 세우는 일을 맡았습니다.',
 cover:'tx_ux',
 secs:[
 {k:'Overview',toc:'개요',h:'네 개의 스튜디오가 하나의 앱을 만듭니다',p:['가이아 큐브는 서로 유기적으로 연결된 네 개의 스튜디오로 이루어져, 디자인 작업부터 데이터 연동까지 앱 제작의 전 과정을 한곳에서 진행합니다.'],
  html:`<div class="studios"><div><b>GX</b><span>Graphic Experience<br>컴포넌트 제작 등 그래픽 디자인</span></div><div><b>UX</b><span>User Experience<br>사용자 경험을 위한 화면 설계</span></div><div><b>BX</b><span>Business Experience<br>비즈니스 엔티티·데이터베이스 가공과 연동</span></div><div><b>MX</b><span>Metaverse Experience<br>3D 컴포넌트 제작과 디자인</span></div></div>`},
 {k:'Pain Point',toc:'문제',h:'모호한 방향성으로 우선순위가 자리 잡지 못한 스튜디오',p:['올인원 스튜디오로서 다양한 작업을 지원했지만, 사용성과 효율을 해치는 문제가 겹겹이 쌓여 있었습니다. 다섯 가지 페인 포인트를 정의하고 하나씩 풀어 나갔습니다.'],
  html:`<div class="grid3" style="grid-template-columns:repeat(5,minmax(0,1fr))">${['공통 가이드 양식 부재','무분별한 기능 추가','제한적인 화면 구조','GX/UX 스튜디오 특성화 부족','컴포넌트 부족'].map((t,i)=>`<div class="box"><div class="num">0${i+1}</div><p style="color:var(--ink)">${t}</p></div>`).join('')}</div>`},
 {k:'VoC',toc:'VoC',h:'181건의 VoC를 우선순위로 바꾸다',p:['스튜디오로 실제 앱을 만드는 사내 개발 본부에서 사용성과 기능 VoC가 쌓였고, 기능 개선은 우리 본부가 맡았습니다. UI/UX 팀장으로서 VoC를 접수에서 끝내지 않고, 무엇을 먼저 고칠지 정하는 기준으로 운영했습니다.','우선순위 기준을 세우고, 요청 본부와 개선 순서와 일정을 합의했습니다. 개선 후에는 주기적으로 다시 검증하고, 중복되거나 구조 개편으로 의미가 사라진 항목은 정리해 실제로 남은 문제에 집중하도록 백로그를 관리했습니다.'],
  html:`<div class="dg"><div class="grid3">${[['181건','UX VoC 접수 · 2023.07 – 2024.04'],['3단계','우선순위 기준 정의'],['74건','재검증 후 정리된 백로그']].map(([n,t])=>`<div class="box"><div class="big" style="font-size:clamp(28px,4vw,40px)">${n}</div><p class="mute" style="margin-top:6px">${t}</p></div>`).join('')}</div>
<div class="grid3" style="margin-top:12px">${[['상','앱 출시에 반드시 필요한 기능'],['중','지원되지 않아 어렵게 우회 구현해야 하는 기능'],['하','사소한 버그와 사용성 개선']].map(([n,t])=>`<div class="box"><div class="num">${n}</div><p style="color:var(--ink)">${t}</p></div>`).join('')}</div>
<div class="flowd" style="margin-top:16px"><div class="stack"><div class="nd">VoC 접수</div><div class="nd">상·중·하 분류</div></div><div class="ar">→</div><div class="core">요청 본부와<br>우선순위·일정 합의</div><div class="ar">→</div><div class="stack"><div class="nd">개선 반영</div><div class="nd">재검증 24.02 · 24.09 · 24.10</div></div></div><p class="mute" style="margin-top:14px;font-size:13px">수치는 내부 VoC 관리 시트 기준입니다. 정리된 백로그에는 해결된 항목과, 중복이거나 구조 개편으로 의미가 사라진 항목이 함께 포함됩니다.</p></div>`},
 {k:'Solution 1',toc:'해결',h:'작업자 간 공통 가이드 제정',p:['가이드 작성 방식이 작업자마다 달라 결과물의 품질이 들쭉날쭉했고, 이를 바탕으로 일하는 개발자들은 혼란을 겪었습니다.','팀 안에서 통용되는 공통 가이드 양식을 세우고 작업 프로세스와 규칙을 명확히 정의했습니다. 문서화와 교육 자료로도 쓰이게 하면서 신규 입사자도 쉽게 적응할 수 있는 환경을 만들었고, 팀 작업물에 대한 전사적인 신뢰의 기반이 되었습니다.'],img:'tx_guide',cap:'GX2-3.0 공통 정책·구조 가이드'},
 {k:'Solution 2',h:'기능별 위계 질서 확립',p:['무분별하게 노출된 기능은 사용성을 떨어뜨렸고, 정작 필요한 기능은 하위로 숨어 찾기 어려웠습니다.','모든 기능의 위계를 다시 정리하고 중복되거나 목적에 맞지 않는 기능은 걷어냈습니다. 내부 사용자 UX 리서치로 사용 빈도와 중요도를 재평가해 필수 기능은 더 직관적으로, 부가 기능은 정돈해 배치했습니다.']},
 {k:'Solution 3',h:'화면 구조 변경 및 확장',p:['가로형 GNB로 고정된 구조는 화면을 좁게 쓰고, 다양한 작업 유형에 대응하기 어려웠습니다.','세로형 SNB를 도입해 작업 공간을 넓히고, 좌우 확장형 패널로 작업 상황에 맞게 패널을 접고 펼치거나 크기를 조절할 수 있게 했습니다. 아래 데모에서 패널을 직접 접어볼 수 있습니다.']},
 {k:'Solution 4',h:'스튜디오별 기능 특성화',p:['GX와 UX 스튜디오는 역할이 분명한데도 기능이 겹쳐 작업 효율이 떨어졌습니다.','GX는 그래픽 작업에 특화된 컴포넌트 생성·편집에, UX는 사용자 플로우 설계와 프로토타이핑에 집중하도록 역할을 나눴습니다. 대신 협업 기능으로 데이터를 공유해 두 스튜디오를 오가며 끊김 없이 작업할 수 있게 했습니다.']},
 {k:'Solution 5',h:'지속적인 컴포넌트 생산',p:['기본 컴포넌트가 절대적으로 부족했던 문제를 풀기 위해 사전 제작 리소스를 크게 늘렸습니다. 템플릿과 조합형 컴포넌트를 제공하고 간단히 수정해 쓰는 편집 기능을 강화했으며, 테마 기능으로 사용자가 직접 컴포넌트를 만들어 저장하는 라이브러리를 추가했습니다.']},
 {k:'Solution 6',h:'디자인 시스템 구축',p:['스튜디오마다 들어가는 수십 가지 컴포넌트를 하나의 가이드로 통합했습니다. 사이즈·상태·사용 예시까지 정의하고, 여러 차례 리뷰로 구성원 모두가 실제 업무에 쓰도록 정착시켜 많은 인력 리소스를 줄였습니다.'],img:'tx_ds',cap:'버튼 컴포넌트 가이드 · 사이즈 XS 36 / S 40 / M 48 / L 58px, 상태 4종'},
 {k:'Output',toc:'결과',h:'GX 스튜디오',p:['기존 UX 스튜디오에 종속되어 디바이스 크기에 맞춰 컴포넌트를 만들어야 했던 GX를, 크기와 관계없는 자유로운 작업 공간으로 분리했습니다. 컴포넌트마다 고유 속성값을 부여해 테마·크기·색상·애니메이션을 한눈에 관리하고, 기능적 역할까지 고려한 세밀한 제작이 가능해졌습니다.'],img:'tx_gx',cap:'GX 스튜디오 · 사용자 정의 속성'},
 {k:'Output',h:'UX 스튜디오',p:['여러 스튜디오의 산출물을 모아 최종 앱을 만드는 공간입니다. 디바이스 기반 구조는 유지하면서 컴포넌트를 자유롭게 끌어다 놓고 빠르게 프로토타입을 만들 수 있게 했고, 실시간 미리보기와 사용자 동선 테스트 툴로 설계 의도와 결과물의 일관성을 지키도록 했습니다.'],img:'tx_ux',cap:'UX 스튜디오 · 디바이스 선택',demo:'studio'}
 ]},
/* ======================= SAMSUNG ======================= */
'samsung':{fit:['총괄 PM','사용자 유형별 여정 설계','사용자 중심 IA','인터뷰 기반 디자인 개선'],k:'build',t:'삼성 커리어스 사이트',en:'SAMSUNG CAREERS',per:'2021.11 – 2022.08',type:'WEB / MOBILE',role:'PL (UI/UX) 및 PM',con:'80%',team:'기획 4 · 디자인 3 · 프론트 2 · 백엔드 삼성SDS',ph:[0,1,2,3,4,5],live:'https://www.samsungcareers.com/',
 card:{t:'삼성 25개 관계사 통합 채용 플랫폼, 총괄 PM',p:[['sm_new','메인 화면'],['sm_apply','지원서 작성']]},
 lead:'삼성 25개 관계사의 채용 정보를 한곳에 모아, 공고 탐색부터 지원까지 하나의 플랫폼에서 관리하도록 개편했습니다. 공고 게시판을 넘어 관계사의 문화와 비전을 전하는 브랜딩 채널로 설계했습니다.',
 cover:'sm_new',
 secs:[
 {k:'Pain Point',toc:'문제',h:'공고 관리와 입사 지원이 불편한 게시판형 구조',p:['기존 ‘삼성 채용’ 사이트는 검색이 제한적이고 필터가 없어, 조건에 맞는 공고를 찾으려면 긴 나열형 목록을 하나하나 확인해야 했습니다. 관계사별 CMS가 없어 각 인사 담당자가 공고를 직접 게재하거나 관리할 수도 없었습니다.'],
  html:`<div class="grid2"><div class="box"><h3>지원자</h3><ul><li>제한적인 검색, 필터 부재</li><li>긴 나열형 공고 목록</li><li>지원 과정의 편의성 부족</li></ul></div><div class="box"><h3>관계사 채용 담당자</h3><ul><li>관계사별 공고 관리 CMS 부재</li><li>공고를 직접 게재·관리할 수 없음</li></ul></div></div>`},
 {k:'Needs',h:'채용 담당자와 입사 희망자 모두를 만족시키는 채용 서비스',p:['수주 후 클라이언트 인터뷰로 니즈를 구체화했습니다. 지원자에게는 관계사의 브랜딩과 마케팅 요소까지 전달하고, 채용 담당자에게는 공고 관리를 넘어 관계사의 이야기를 나누는 전략적 마케팅 채널이 되어야 했습니다.'],
  html:`<div class="dg"><div class="persona"><div><h4>삼성 입사 희망자</h4><ul><li>관계사 및 직무 상세 정보</li><li>관심 기업 채용 공고 알림</li><li>신속한 입사 지원 및 내역 관리</li></ul></div><div class="hub">삼성<br>커리어스</div><div><h4>관계사 채용 담당자</h4><ul><li>관계사별 홍보 및 마케팅 채널</li><li>각 관계사 및 직무 소개</li><li>채용 관련 공고 및 정보 게시</li></ul></div></div></div>`},
 {k:'Goal',toc:'목표·콘셉트',h:'세 가지 목표',html:`<div class="grid3"><div class="box"><div class="num">01</div><p style="color:var(--ink)">홍보 콘텐츠 강화로 관계사별 브랜드를 알리고, 입사 지원 동기를 북돋운다</p></div><div class="box"><div class="num">02</div><p style="color:var(--ink)">사용자 중심의 지원 플로우와 UI 구조 개편으로 지원 편의성을 높인다</p></div><div class="box"><div class="num">03</div><p style="color:var(--ink)">다양한 접속 환경에 최적화된 서비스로 UX 경험을 개선한다</p></div></div>`},
 {k:'Concept',h:'People Connect',p:['삼성과 지원자를 이어줄 키 메시지를 세웠습니다.'],html:`<div class="dg" style="padding:36px 28px"><div class="big">People <span style="color:var(--lav)">Connect</span></div><div class="grid3" style="margin-top:22px"><p class="sub" style="margin:0">사람과 사람을 연결하다</p><p class="sub" style="margin:0">사람과 꿈을 연결하다</p><p class="sub" style="margin:0">사람과 삼성을 연결하다</p></div></div>`},
 {k:'Strategy 1',toc:'전략',h:'콘셉트를 확장시킬 커뮤니케이션 핵심 전략',p:['관계사별 홍보 콘텐츠로 직무를 간접 체험하게 하고, 입사 지원까지의 동기부여와 이후의 소통까지 지속적인 관계를 만드는 흐름을 그렸습니다.'],
  html:`<div class="grid3"><div class="box"><div class="kick">동기 부여</div><h3>IN(人)SIGHT</h3><p>관계사별 다양한 직무를 구체적으로 이해하게 해 브랜드 이미지를 각인</p></div><div class="box"><div class="kick">입사 지원</div><h3>IN(人)SPIRE</h3><p>직무별·채용별 다양한 타깃을 고려한 체계적인 입사 지원 프로세스</p></div><div class="box"><div class="kick">관계 유지</div><h3>IN(人)TERACTION</h3><p>자생적인 콘텐츠 확산으로 지원자와의 접점과 채널을 넓힘</p></div></div>`},
 {k:'Strategy 2',h:'사용 목적에 따른 세 가지 지원자 유형',p:['유형별로 꼭 필요한 기능만 남겨 프로세스를 줄이고, 목적 달성에 맞는 부가 기능을 더했습니다.'],
  html:`<div class="grid3"><div class="box"><h3>신규 지원자</h3><p>기업 홍보 콘텐츠 열람 → 나에게 맞는 직무·관계사 검색 → 입사 지원 / 인재 DB 등록</p></div><div class="box"><h3>상시 지원자</h3><p>특정 계열사 채용 공고 조회 → 입사 지원</p></div><div class="box"><h3>기존 지원자</h3><p>지원서 조회 및 수정 → 지원 결과 확인 → 인재 DB 등록</p></div></div>`},
 {k:'Strategy 3',h:'기업 중심 정보 제공에서 사용자 중심 메뉴 구조로',p:['관계사 소개부터 시작하던 기업 중심의 메뉴를, 지원자의 행동 순서에 맞춘 다섯 축으로 다시 짰습니다.'],
  html:`<div class="dg"><div class="ia">${[['A','인재 영입',['진행중인 공고','지원 프로세스','지원하기','인재 DB 등록']],['B','관계사 소개',['관계사 소개','내게 맞는 기업 찾기','직무 소개','내게 맞는 직무 찾기']],['C','삼성 라이프',['기업 문화','실무자 인터뷰','삼성인의 하루','인재상 / 인재육성']],['D','지원 가이드',['지원 가이드','합격 노하우','자주 하는 질문','문의하기']],['U','나의 지원서',['지원서 조회','지원서 수정','지원 결과 확인','인재 DB 수정']]].map(([l,t,a])=>`<div class="col"><div class="hd2"><b>${l}</b>${t}</div>${a.map(x=>`<div class="it">${x}</div>`).join('')}</div>`).join('')}</div>
  <div class="ia-steps"><div><b>Step 1. 공고 확인·지원</b>쉽고 빠른 공고 확인과 지원 프로세스</div><div><b>Step 2. 삼성에 대해 알기</b>간접 체험 콘텐츠로 체류 시간과 지원 의욕을 높임</div><div><b>Step 3. 궁금증 해결</b>대화 형식 콘텐츠로 친근한 이미지</div><div><b>Step 4. 나의 지원 관리</b>전형 결과, 지원서 수정 등 개인화</div></div></div>`},
 {k:'User Flow',h:'단편적인 채용 정보에서, 관계사를 탐색하는 흐름으로',p:['일방적인 정보 제공과 지원서 작성만 가능했던 구조를, 25개 관계사 소개와 직군·직무 상세 정보까지 담은 종합 채용 플랫폼으로 재구성했습니다. 지원자는 더 많은 정보를 얻고, 자신에게 맞는 직무와 기업을 쉽게 찾을 수 있게 되었습니다.']},
 {k:'Design',toc:'디자인',h:'초기 시안에서 인터뷰를 거쳐 개선한 디자인',p:['처음 제안한 시안은 타깃 연령대에 맞춘 친근한 일러스트 중심이었습니다. 수주 후 여러 차례의 클라이언트 인터뷰로 방향을 다시 검토한 결과, 신뢰감 있고 안정적인 기존 기업 이미지를 강조하는 쪽이 맞다고 판단해 디자인을 수정했습니다.'],pair:[['sm_old','기존 시안 · 친근한 일러스트 중심',1],['sm_new','개선된 디자인 · 신뢰감 있는 기업 이미지',1]]},
 {k:'Design',h:'메인 화면',p:['콘텐츠 간 근접성을 높여 원하는 정보를 빠르게 찾도록 했습니다. 각 관계사 대표 이미지, 관계사·직무 통합 검색창, 대표 직군으로 분류한 관계사 소개 배너, 직무별 소개 배너, 복지 안내, 실무자 인터뷰, 인재 DB 등록까지 모든 페이지로 메인에서 바로 이동할 수 있습니다.']},
 {k:'Design',h:'관계사 및 직무 찾기 (통합 검색)',p:['키워드를 입력하면 해당 키워드가 포함된 모든 직무를 관계사별로 묶어 보여줍니다. 직무는 카드로 정리해 설명을 한눈에 보고, 관심 직무는 인재 등록과 스크랩으로 마이페이지에서 상시 확인합니다. 지금 채용 중인 직무는 바로 지원할 수 있게 했습니다.'],pair:[['sm_search','관계사 및 직무 찾기',1],['sm_result','“영업” 키워드 검색 결과']],demo:'jobs'},
 {k:'Design',h:'지원서 작성',p:['방대한 지원서를 단계별로 나누고, 임시 저장과 미리보기를 제공했습니다. 특히 작성 현황을 보여주는 네비게이션 툴 박스로 보충이 필요한 섹션에 곧바로 이동할 수 있게 해, 스트레스 없이 지원서를 완성하도록 도왔습니다.'],img:'sm_apply',cap:'지원서 작성 · 네비게이션 툴 박스와 제출 불가 안내',tall:1,demo:'apply'},
 {k:'Design',h:'나의 지원서',p:['작성 중이거나 지원한 공고의 현황을 한눈에 보고, 관심 직무와 관계사를 설정해 선호에 맞는 정보를 받아봅니다. 인재 등록 정보와 선호 관계사 정보까지 한곳에서 관리합니다.'],img:'sm_my',cap:'나의 지원서',tall:1}
 ]},
/* ======================= TVING ======================= */
'tving':{fit:['멀티 디바이스(웹·태블릿·앱·TV)','회원별 개인화 경험','정책·가이드 문서화'],k:'build',t:'티빙 리뉴얼 가이드 수립',en:'TVING Renewal',per:'2021.05 – 2022.03',type:'WEB / MOBILE / TABLET',role:'PL (UI/UX)',con:'90%',team:'기획 2',ph:[2,3],
 card:{t:'디바이스별 프로덕트 가이드를 새로 세운 OTT 리뉴얼',p:[['tv_tobe','회원별 판별 항목'],['tv_flow','로그인 플로우']]},
 lead:'티빙 리뉴얼은 사용자에게 맞춤형 서비스를 제공하는 OTT 플랫폼 프로젝트입니다. 빠르게 현행화된 서비스에 비해 기준이 되는 기획 문서가 없던 문제를, 정책과 가이드를 세워 풀었습니다.',
 cover:'tv_tobe',
 secs:[
 {k:'Overview',toc:'개요',h:'사용자에게 맞춤형 서비스를 제공하는 OTT 플랫폼',p:['기존 사이트는 제한된 검색과 혼란스러운 정보 구조로 사용자 경험이 아쉬웠습니다. 메인의 콘텐츠별 근접성을 높이고 통합 검색을 더했으며, 개인화 추천으로 사용자 만족도를 높이는 방향으로 리뉴얼이 진행되었습니다.']},
 {k:'Pain Point',toc:'문제',h:'현행화된 서비스에 통용되는 가이드 문서의 부재',p:['무료·유료 회원의 이용 범위가 섞인 IA를 바꾸기 위해 유저 플로우 개선과 정책 수립이 이어졌지만, 기획과 화면 설계를 위한 공식 가이드 문서는 만들어지지 않았습니다.','협의 내용을 바탕으로 디자인·개발이 빠르게 진행되어 서비스는 이미 현행화되어 있었지만, 내부의 공통 기획 가이드가 없다는 점이 가장 큰 문제였습니다. 기준이 되는 문서를 세우는 일이 급선무였습니다.']},
 {k:'Service Redefined',toc:'재정의',h:'사용자 조건에 따라 달라지는 유저 플로우',p:['로그인·비로그인 사용자의 흐름이 구분 없이 섞여 있던 것을 정리했습니다. 서비스를 쓰려면 로그인과 프로필 선택이 완료되어야 하고, 선택한 프로필은 클라이언트에 저장해 다음 접속 때 인증에 씁니다. 어느 경로로 들어오든 같은 프로세스를 거쳐 원래 가려던 화면으로 이어지게 했습니다.'],
  html:`<div class="dg"><div class="flowd"><div class="stack">${['tving.com 및 주요 메뉴','실시간 상세','TV프로그램 상세','영화 상세'].map(x=>`<div class="nd">${x} 접근</div>`).join('')}</div><div class="ar">→</div><div class="core">프로필 선택 / 확인<br>프로세스</div><div class="ar">→</div><div class="stack">${['해당 페이지로 이동','실시간 상세 페이지','TV프로그램 상세 페이지','영화 상세 페이지'].map(x=>`<div class="nd">${x}</div>`).join('')}</div></div><p class="mute" style="margin:14px 0 0">약관 및 정책 페이지는 프로필 선택 없이 바로 접근</p></div>`},
 {k:'Service Redefined',h:'회원 등급별로 다른 홈 화면',p:['무료 회원에게는 흥미를 끌고 체류 시간을 늘리도록 정주행 가능한 콘텐츠를 메인에 두고, 유료 회원에게는 시청 이력과 취향을 바탕으로 한 개인화 큐레이션을 강화했습니다. 유료 회원은 더 깊이 있는 탐색을, 무료 회원은 구독 욕구를 느끼도록 설계했습니다.'],pair:[['tv_asis','AS-IS · 회원별 구분 없이 같은 서비스'],['tv_tobe','TO-BE · 유·무료 회원을 구분한 맞춤 서비스']],demo:'tvhome'},
 {k:'Service Redefined',h:'기획을 보완하고 세밀한 정책으로 체계를 세움',p:['초기 서비스는 구체적인 가이드라인 없이 진행되어 화면 정책과 기능 사이의 일관성이 부족했습니다. 서비스 전반의 기획 원칙을 다시 정비하고, 사용자 흐름에 맞춘 화면별 정책을 세밀하게 수립했습니다. 완성된 정책과 가이드는 누구나 참조하고 유지보수할 수 있도록 문서로 체계화했습니다.']},
 {k:'Service Redefined',h:'흩어져 있던 작업물을 하나의 파일로',p:['기능·정책·디바이스마다 따로 존재하던 기획, 디자인, 화면 정책 자료는 중복과 누락의 위험이 컸습니다. 모든 자료를 디바이스별 단일 파일로 정리하고, 서비스 전반에 같은 흐름과 기준을 적용하도록 정책과 설계 지침을 세웠습니다.'],
  html:`<div class="grid2"><div class="box"><div class="kick">AS-IS · 기능, 정책, 디바이스별로 흩어진 산출물</div><div class="files">${['_통합_멀티ID_v2.3.7_201216','21Y_UX개편_회원빌링_v1.24_210517','APP_리뉴얼_티빙_v1.3_200630','가격인상 및 상품변경에 따른 다운로드 정책UI변경 v1.6_20210413','네이버플러스멤버십XTVING_v1.10_210309','안드로이드태블릿_가로모드지원_QA용_v0.2_210503'].map(x=>`<div><i></i>${x}</div>`).join('')}</div></div><div class="box"><div class="kick">TO-BE · 디바이스별 통합 가이드</div><div class="files">${['TVING_AppleTV_v0.9_211221','TVING_MobileApp_v0.08_220315','TVING_PC_v0.84_210728','TVING_SMARTTV_v1.0_211229','TVING_Tablet_v1.0_210708'].map(x=>`<div><i></i>${x}</div>`).join('')}</div></div></div>`},
 {k:'Output',toc:'결과',h:'웹, 태블릿, 모바일 앱, 스마트 TV의 프로덕트 디자인 가이드 확립',p:['회원별 콘텐츠 제공 방식과 탐색 흐름을 최적화한 통합 기획 가이드가 완성되었습니다. UI·UX 요소에 대한 명확한 정책과 화면 구성을 세워, 이후 디자인과 개발 단계에서도 일관된 작업을 지원하는 표준이 되었습니다.'],
  html:`<div class="box"><p class="mute" style="margin-bottom:6px">디바이스별 가이드 보유율 · 회색 진행 전, 라벤더 진행 후</p><div class="bars">${[['Web',25],['Tablet',0],['Mobile App',27],['Smart TV',0]].map(([n,b])=>`<div class="bar"><span>${n}</span><span class="tr"><i style="width:${b}%"></i></span><em>${b?b+'%':'미보유'} → 100%</em></div>`).join('')}</div></div>`}
 ]},
/* ======================= EMOTION ======================= */
'emotion':{fit:['브랜드 디자인','카피라이팅','브랜드와 UX를 잇는 사이트 기획'],k:'build',t:'이모션글로벌 리브랜딩 · 사이트 리뉴얼',en:'e·motion Global Rebranding & Website Renewal',per:'2018.10 – 2021.05',type:'Brand / PC · Mobile Web',role:'브랜드 디자인 · 카피라이팅 · 사이트 기획',con:'브랜딩 전담',ph:[2,3,4],live:'https://www.emotion.co.kr/',
 card:{t:'블랙·옐로에서 레드로, 브랜드 디자인과 카피라이팅을 맡은 리브랜딩',p:[['emoA','Before · 블랙·옐로'],['emoB2','After · 레드']]},
 lead:'옐로모바일 산하에서 블랙과 옐로를 쓰던 이모션글로벌의 브랜드를 레드 중심으로 다시 세웠습니다. 브랜드 디자인과 카피라이팅을 맡았고, 새 브랜드를 담을 공식 사이트 리뉴얼 기획까지 함께 진행했습니다.',
 cover:'emoC2',
 secs:[
 {k:'Background',toc:'배경',h:'그룹의 색을 입고 있던 에이전시',p:['이전 사이트는 어두운 바탕에 옐로 포인트를 쓰며 “We are Full service Digital Agency e·motion”이라고 스스로를 소개했습니다. 옐로모바일 산하 시절의 색과 목소리였습니다.','이모션글로벌만의 이야기로 브랜드를 다시 세우고, 그 변화를 가장 먼저 보여줄 공식 사이트를 새로 만드는 것이 이 프로젝트의 출발점이었습니다.'],
  html:`<div class="cmp" id="cmp" style="--x:50%"><img src="${IMG.emoB1}" alt="리브랜딩 이후 사이트"><img class="top" src="${IMG.emoA}" alt="리브랜딩 이전 사이트" style="clip-path:inset(0 calc(100% - var(--x)) 0 0)"><span class="ln"></span><span class="l1">Before · 2015</span><span class="l2">After · 2021</span><input type="range" min="0" max="100" value="50" aria-label="이전·이후 비교"></div><p class="note">가운데 선을 좌우로 움직여 리브랜딩 전후를 비교해 보세요.</p>`},
 {k:'Brand Design',toc:'브랜드 디자인',h:'블랙·옐로에서 화이트·레드로',p:['어두운 바탕 위의 옐로 포인트를, 흰 바탕 위에 레드를 시그니처로 쓰는 밝고 역동적인 톤으로 바꿨습니다. 워드마크와 버튼, 내비게이션처럼 브랜드가 닿는 모든 접점의 포인트 컬러를 레드 하나로 통일해, 어느 화면에서든 이모션글로벌임을 알아볼 수 있게 했습니다.'],
  html:`<div class="grid2"><div class="box"><div class="kick">Before</div><div class="sw"><div><i style="background:#0b0b0b"></i><span>Black · 바탕</span></div><div><i style="background:#ffe600"></i><span>Yellow · 포인트</span></div></div></div><div class="box"><div class="kick">After</div><div class="sw"><div><i style="background:#ffffff"></i><span>White · 바탕</span></div><div><i style="background:#ee2b3b"></i><span>Red · 시그니처</span></div></div></div></div><p class="note">색상 칩은 사이트 화면에서 본 톤을 나타낸 것으로, 공식 컬러 코드와 다를 수 있습니다.</p>`},
 {k:'Copywriting',toc:'카피라이팅',h:'MAKE GREATNESS, 브랜드의 목소리를 만들다',p:['‘위대함을 만든다’는 슬로건을 축으로, 회사의 태도를 한 문장씩 정리해 사이트와 브랜드 접점 전반의 카피를 썼습니다. 기능을 설명하던 소개에서, 함께 일하는 사람과 결과를 이야기하는 목소리로 바꿨습니다.'],
  html:`<div class="dg" style="padding:32px 26px"><div class="big" style="color:#ee2b3b">MAKE GREATNESS</div><div class="grid2" style="margin-top:22px"><div class="box"><p style="color:var(--ink)">“이모션글로벌의 전문가들은 각기 다른 재능으로 위대함을 만들어 갑니다.”</p></div><div class="box"><p style="color:var(--ink)">“We are digital experts who will make your business greater.”</p></div></div><div class="chips" style="margin-top:16px">${CH(['Great Performance','Radical Thinking','Geek Working','Great People','Great Culture'])}</div></div>`,img:'emoB2',cap:'2021 사이트 · 브랜드 메시지와 전문 영역'},
 {k:'Brand Experience',h:'실적이 먼저 보이는 첫 화면',p:['메인 첫 화면을 대표 프로젝트 화면으로 가득 채워, 방문자가 회사 소개보다 작업물을 먼저 만나게 했습니다. 이어서 Creative Development, Digital Transformation, SNS Marketing, Total Management, UX/CX Consulting의 전문 영역을 차례로 소개합니다.'],img:'emoB1',cap:'2021 사이트 메인 · 대표 프로젝트로 채운 첫 화면'},
 {k:'Site Planning',toc:'사이트 기획',h:'새 브랜드를 담는 사이트 구조',p:['Consulting · Marketing · Projects · Magazine · Careers · Request · About의 1뎁스 구조로 역량과 실적, 인사이트, 채용, 문의를 나란히 두었습니다. Projects는 분야별 탭과 스토리텔링형 상세로, About은 회사 지표와 가치로 구성해 결국 프로젝트 문의로 이어지도록 흐름을 짰습니다.'],img:'emoC1',cap:'현재 운영 중인 사이트 · 레드 시그니처를 이어가는 첫 화면'},
 {k:'Evolution',h:'브랜드가 걸어온 길',html:`<div class="tl"><div><b>2015</b><p class="sub" style="margin:0">블랙·옐로 · GDWEB WINNER</p></div><div class="on"><b>2021</b><p class="sub" style="margin:0">레드로 리브랜딩 · GDWEB BRONZE</p></div><div class="on"><b>2025</b><p class="sub" style="margin:0">레드 시그니처 유지 · GDWEB WINNER</p></div></div><p class="note">GDWEB 선정 기록 기준</p>`}
 ]}
};
const ORDER=['ctkclip','skrent','tmax','samsung','tving','emotion'];

/* ---------- Behance-style thumbnails ---------- */
const LAP=(src,st='',pos='top center')=>`<div class="lap" style="${st}"><div class="scr"><img src="${IMG[src]}" alt="" loading="lazy" style="object-position:${pos}"></div><div class="base"></div></div>`;
const PHN=(src,st='')=>`<div class="ph" style="${st}"><div class="scr"><img src="${IMG[src]}" alt="" loading="lazy"></div></div>`;
const WIN=(src,st='',pos='top center')=>`<div class="win" style="${st}"><i></i><img src="${IMG[src]}" alt="" loading="lazy" style="object-position:${pos}"></div>`;
const SHEET=(src,st='',pos='top center')=>`<div class="sheet" style="${st}"><img src="${IMG[src]}" alt="" loading="lazy" style="object-position:${pos}"></div>`;
const SKEL=`<div class="lap" style="left:22%;top:42%;width:58%;transform:perspective(1400px) rotateX(10deg) rotateY(-12deg) rotateZ(2deg)"><div class="scr skel"><div class="sk-side"><i></i><i></i><i></i><i></i></div><div class="sk-main"><div class="sk-top"></div><div class="sk-msg a"></div><div class="sk-msg b"></div><div class="sk-msg a s"></div><div class="sk-in"><span></span></div></div><div class="sk-lock">CONFIDENTIAL</div></div><div class="base"></div></div>`;
const THUMB={
 ax:`<div class="t2" style="background:radial-gradient(80% 90% at 75% 20%,#2f6bff 0%,rgba(47,107,255,0) 60%),radial-gradient(60% 70% at 10% 100%,#0a2a6b 0%,rgba(10,42,107,0) 70%),#061433">${SKEL}<span class="t-tag l" style="color:#cfe0ff"><i class="dot"></i>IN PROGRESS</span><span class="t-tag r" style="color:#cfe0ff">WOORIBANK × AX</span><span class="t-wm s" style="color:#fff;top:15%;bottom:auto">AI Agent Platform<br><em>2026 — Ongoing</em></span></div>`,
 ctkclip:`<div class="t2" style="background:linear-gradient(135deg,#fbe4ef 0%,#ece6ff 48%,#dcecff 100%)">${LAP('ck_tobe','left:6%;top:20%;width:66%;transform:perspective(1400px) rotateY(16deg) rotateX(4deg)')}${WIN('ck_quick','right:5%;bottom:9%;width:42%;transform:rotate(-3deg)','center 40%')}<span class="t-tag l" style="color:#5b4b8a">BEAUTY PLATFORM · FO / BO</span></div>`,
 skrent:`<div class="t2" style="background:linear-gradient(160deg,#fff1ea,#ffe2d4)">${SHEET('sk_tbmain','left:9%;top:18%;width:26%;height:120%;transform:rotate(-7deg)')}${SHEET('sk_1yr','left:37%;top:12%;width:26%;height:120%;transform:rotate(0deg);z-index:2')}${SHEET('sk_sell','left:65%;top:18%;width:26%;height:120%;transform:rotate(7deg)')}<span class="t-tag l" style="color:#c2410c">RENTAL PLATFORM · OPERATION</span></div>`,
 tmax:`<div class="t2" style="background:radial-gradient(70% 80% at 80% 10%,#6b4dff 0%,rgba(107,77,255,0) 60%),#101018">${LAP('tx_ux','left:11%;top:18%;width:78%;transform:perspective(1400px) rotateX(12deg) rotateZ(-2deg)','center')}<span class="t-tag l" style="color:#b9b0ff">NO-CODE STUDIO · DESIGN SYSTEM</span></div>`,
 samsung:`<div class="t2" style="background:radial-gradient(70% 90% at 85% 0%,#3a5bff 0%,rgba(58,91,255,0) 65%),#0c1f8f">${LAP('sm_main','left:5%;top:24%;width:66%;transform:perspective(1400px) rotateY(14deg)')}${PHN('sm_new','right:7%;top:16%;width:25%;transform:rotate(4deg)')}<span class="t-tag l" style="color:#c9d4ff">RECRUITING PLATFORM · WEB / MOBILE</span></div>`,
 tving:`<div class="t2 fold" style="background:#121212"><span class="t-tag l" style="color:#ff6b81">OTT · PRODUCT GUIDE</span>${[['#3a3a3a','#ddd',[['Web',4],['Tablet',30]]],['#6e6e6e','#fff',[['Mobile App',14]]],['#f2f2f2','#121212',[['Smart TV',6],['Profile',32],['Membership',56]]],['#a50f2a','#fff',[['Policy',20],['Components',44]]]].map(([bg,fg,tabs],i)=>`<div class="fl" style="top:${24+i*11}%;background:${bg};color:${fg}">${tabs.map(([t,x])=>`<span class="tb" style="left:${x}%;background:${bg}">${t}</span>`).join('')}</div>`).join('')}<div class="fl" style="top:68%;background:#ff153c;color:#fff"><span class="tb" style="left:10%;background:#ff153c">Guide 1.0</span><p class="fd">Web · Tablet · Mobile App · Smart TV<br>guide coverage 25% → 100%</p></div></div>`,
 emotion:`<div class="t2" style="background:#e60012">${WIN('emoA','left:5%;top:30%;width:46%;transform:rotate(-6deg);opacity:.9','left center')}${LAP('emoC2','left:32%;top:20%;width:62%;transform:perspective(1400px) rotateY(-14deg)','center')}<span class="t-tag l" style="color:#ffd6d9">REBRANDING · WEBSITE</span></div>`
};

/* ---------- lightbox ---------- */
const lbx=$('#lbx');
function openLb(key,cap){$('#lbximg').src=IMG[key];$('#lbximg').alt=cap||'';$('#lbxcap').textContent=cap||'';lbx.classList.add('on');lbx.scrollTop=0;document.body.style.overflow='hidden';$('#lbxx').focus()}
function closeLb(){lbx.classList.remove('on');document.body.style.overflow=''}
$('#lbxx').addEventListener('click',closeLb);
lbx.addEventListener('click',e=>{if(e.target===lbx)closeLb()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lbx.classList.contains('on'))closeLb()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-lb]');if(b){e.preventDefault();openLb(b.dataset.lb,b.dataset.cap)}});
const shot=(k,cap,tall)=>`<figure style="margin:0"><button type="button" class="shot${tall?' tall':''}" data-lb="${k}" data-cap="${cap||''}"><img src="${IMG[k]}" alt="${cap||''}" loading="lazy"><span class="zoom">${tall?'전체 화면 보기':'크게 보기'}</span></button>${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`;

/* ---------- cards ---------- */
const pic=([src,lb])=>`<div class="pic"><div class="im"><img src="${IMG[src]}" alt="" loading="lazy"${src.startsWith('emo')?' style="object-position:left center"':src.startsWith('tx_')?' style="object-position:center"':''}></div><div class="lb">${lb}</div></div>`;
const statRow=x=>`<div class="stat"><span>${x.per}</span><span>${x.role}</span>${/%/.test(x.con)?`<span>기여 ${x.con}</span>`:''}</div>`;
const AXCARD=`<div class="item ax">${THUMB.ax}
<div class="bt"><div class="tt"><span>우리은행 AX 시스템 구축<small>은행 업무에 AI 에이전트를 들이는 AX 플랫폼 UX 기획</small></span></div><div class="stat"><span>2026 – 진행 중</span><span>UX 기획 (파견)</span><span>WM 채널 · 공용 플랫폼</span></div><p style="margin:0;font-size:14px;color:var(--ink)">산출물 비공개</p><p class="mute" style="margin:-6px 0 0">보안 서약에 따라 화면과 문서는 공개하지 않습니다.</p></div></div>`;
function renderCards(f){
 let h=f!=='ops'?AXCARD:'';
 h+=ORDER.filter(id=>f==='all'||P[id].k===f).map(id=>{const x=P[id];return `<a class="item" href="#${id}">${THUMB[id]||`<div class="th${x.card.p.length===1?' one':''}">${x.card.p.map(pic).join('')}</div>`}<div class="bt"><div class="tt"><span>${x.t}<small>${x.card.t}</small></span>${ARW}</div>${statRow(x)}</div></a>`}).join('');
 $('#cards').innerHTML=h;
}
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderCards(b.dataset.f)}));

/* ---------- project detail ---------- */
function renderProject(id){
 const x=P[id];
 const sec=(s,i)=>{let v='';
  if(s.img)v+=`<div class="vis">${shot(s.img,s.cap,s.tall)}</div>`;
  if(s.pair)v+=`<div class="pair vis">${s.pair.map(([k,c,t])=>shot(k,c,t)).join('')}</div>`;
  if(s.html)v+=`<div class="vis">${s.html}</div>`;
  if(s.gal)v+=`<div class="agal vis">${s.gal.map(([g,c])=>`<button type="button" class="ag" data-lb="${g}" data-cap="${c}"><span class="im"><img src="${IMG[g]}" alt="" loading="lazy"></span><span class="c">${c}</span></button>`).join('')}</div>`;
  if(s.demo)v+=`<div class="dlab">직접 써보기</div><div class="demo2" data-demo="${s.demo}"></div>`;
  return `<section class="ch" id="${id}-${i}"><div class="txt"><div class="kick">${s.k}</div><h2>${s.h}</h2>${(s.p||[]).map(t=>`<p>${t}</p>`).join('')}${s.ul?`<ul>${s.ul.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}</div>${v}</section>`};
 const toc=x.secs.map((s,i)=>s.toc?`<a href="#${id}-${i}" data-jump="${id}-${i}">${s.toc}</a>`:'').join('');
 $('#v-project').innerHTML=`<a class="back" href="#works">← Works</a>
 <div class="hero"><div><div class="kick">${x.k==='ops'?'운영':'리뉴얼 · 구축'} · ${x.en}</div><h1>${x.t}</h1></div><p class="lead">${x.lead}</p>
 ${x.cover?`<button type="button" class="cover" data-lb="${x.cover}" data-cap="${x.t}" style="border:0;padding:0"><img src="${IMG[x.cover]}" alt="${x.t} 대표 화면"></button>`:''}
 ${x.fit?`<div><div class="kick">이 프로젝트에서 보여주는 역량</div><div class="fit">${x.fit.map(f=>`<span>${f}</span>`).join('')}</div></div>`:''}
 <dl class="facts"><div><dt>기간</dt><dd>${x.per}</dd></div><div><dt>Type</dt><dd>${x.type}</dd></div><div><dt>Role</dt><dd>${x.role}</dd></div><div><dt>Contribution</dt><dd>${x.con}</dd></div>${x.team?`<div style="grid-column:1/-1"><dt>Team</dt><dd>${x.team}</dd></div>`:''}</dl>
 <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div class="phase">${PH.map((p,i)=>`<span class="${x.ph.includes(i)?'on':''}">${p}</span>`).join('')}</div>${x.live?`<a class="btn" href="${x.live}" target="_blank" rel="noopener">라이브 사이트 바로가기 ↗</a>`:''}</div>
 ${toc?`<nav class="toc" aria-label="목차">${toc}</nav>`:''}</div>
 ${x.secs.map(sec).join('')}`;
 document.querySelectorAll('#v-project [data-demo]').forEach(el=>{const f=DEMOS[el.dataset.demo];if(f)f(el)});
}
document.addEventListener('click',e=>{const a=e.target.closest('[data-jump]');if(a){e.preventDefault();document.getElementById(a.dataset.jump)?.scrollIntoView({behavior:'smooth'})}});

/* ---------- resume ---------- */
const CAR=[['2026 – 진행 중','우리은행 AX 시스템 구축 · UX 기획 (파견)'],['2025.09 – 2026.03','CTKCLIP 플랫폼 고도화 · PL (UI/UX)','ctkclip'],['2025.03 – 2025.08','SK 렌터카 통합 운영 · PA (UI/UX)','skrent'],['2023 – 2024','티맥스 · 프로덕트 UI/UX 기획 및 GUI 디자인 총괄 디렉터'],['2018 – 2023','이모션글로벌 · UIUX 컨설턴트, 프로덕트 설계'],['2015 – 2017','광고 마케팅 디자이너, 브랜드 전략']];
const MP=[['2026 – 진행 중','우리은행 AX 시스템 구축'],['2025.09 – 2026.03','CTKCLIP 플랫폼 고도화','ctkclip'],['2023.09 – 2024.10','노코드 플랫폼 가이아 큐브 스튜디오','tmax'],['2021.11 – 2022.08','삼성 커리어스 사이트','samsung'],['2021.05 – 2022.03','티빙 리뉴얼 가이드 수립','tving'],['2018.10 – 2021.05','이모션글로벌 리브랜딩 · 사이트 리뉴얼','emotion']];
const rl=a=>a.map(([w,t,l])=>`<li><span class="w">${w}</span><span>${l?`<a href="#${l}">${t}</a>`:t}</span></li>`).join('');
$('#careers').innerHTML=rl(CAR);$('#mainp').innerHTML=rl(MP);
$('#moqshots').innerHTML=[['s03','STEP 1 용량/수량 선택과 하단 견적 바'],['s08','STEP 4 용기 코팅, 캡·바디 별도 선택'],['s11','아트웍 디자인 서비스와 필수 비용 확인'],['s15','STEP 5 계약/배송지 입력과 유효성 오류',1],['s19','견적내역 펼침 상태']].map(([k,c,t])=>shot(k,c,t)).join('');

/* ---------- router ---------- */
function route(){
 let h=location.hash.slice(1);
 let v=['works','resume','about','moq1k','moq1k-demo'].includes(h)?h:P[h]?'project':'works';
 if(v==='project')renderProject(h);
 document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));
 const top=v==='resume'||v==='about'?v:'works';
 document.querySelectorAll('[data-nav]').forEach(a=>a.dataset.nav===top?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 closeLb();window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);

/* ================= extra demos ================= */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let d2t;const d2toast=m=>{let t=$('#d2toast');if(!t){t=document.createElement('div');t.id='d2toast';t.className='d2toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(d2t);d2t=setTimeout(()=>t.classList.remove('on'),1800)};
const d2modal=h=>{let m=$('#d2modal');if(!m){m=document.createElement('div');m.id='d2modal';m.className='d2modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.innerHTML='<div class="pn"></div>';m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-x]'))m.classList.remove('on')});document.body.appendChild(m)}m.querySelector('.pn').innerHTML=h;m.classList.add('on')};
const dbar=(t,s)=>`<div class="dbar"><b>${t}</b><span class="sp"></span><span>${s}</span></div>`;

/* compare slider (emotion) */
document.addEventListener('input',e=>{if(e.target.closest('.cmp')){e.target.closest('.cmp').style.setProperty('--x',e.target.value+'%')}});

const DEMOS={
/* ---------- CTKCLIP 빠른 제품 찾기 ---------- */
quick(el){
 const CAT={'스킨케어':{'트리트먼트 / 세럼':['세럼 / 에센스','페이스 오일','아이 케어','립 케어'],'모이스처라이저':['토너 / 미스트','페이스 모이스처라이저'],'클렌저':['페이스워시 / 클렌저','각질제거제 / 스크럽제','메이크업 리무버'],'마스크':['페이스 마스크','시트 마스크','패드 / 패치'],'선스크린':['선케어']},'메이크업':{'베이스':['파운데이션','쿠션'],'포인트':['립','아이']},'바디케어':{'바디':['바디워시','바디로션']},'헤어케어':{'헤어':['샴푸','트리트먼트']},'향수':{'퍼퓸':['오 드 퍼퓸','오 드 뚜왈렛']}};
 const SOL=[['브랜딩','전략적인 브랜드 콘셉트와 디자인'],['빠른런칭','테스트 완료! 4개월 만에 완성하는 신제품'],['소량 생산','1,000개부터 시작하는 나만의 브랜드'],['Logo & Go','로고만 준비하면 끝! 복잡한 과정 없는 제품 출시'],['OTC','자외선차단제, 여드름 제품 등 미국 OTC 전문 개발'],['커스텀패키징','한눈에 고객을 사로잡는 맞춤 용기 제작'],['마케팅사셰','작지만 효과는 확실한 마케팅 사셰 제작'],['GWP','캐릭터 콜라보레이션·브랜드 키트·프로모션 굿즈 제작'],['임상서비스','시간과 비용 부담을 줄여주는 맞춤 임상'],['풀필먼트','주문부터 재고관리, 배송까지 한번에 해결하는 미국 현지 풀필먼트']];
 const S={path:null,step:0,cat:null,sub:null,leaf:null,sol:null};
 const draw=()=>{let b='',ok=false,title='쉽고 빠르게 제품을 찾아드릴게요';
  if(S.step===0){b=`<div class="two"><button type="button" class="card2" data-p="feat" aria-pressed="${S.path==='feat'}"><span class="ico">◎</span><b>제품 특징으로 찾기</b><span>카테고리 탐색으로 제품을 빠르게 찾을 수 있어요!</span></button><button type="button" class="card2" data-p="sol" aria-pressed="${S.path==='sol'}"><span class="ico">✦</span><b>솔루션으로 찾기</b><span>원하는 개발 방법으로 제품을 찾을 수 있어요!</span></button></div>`;ok=!!S.path}
  else if(S.path==='feat'&&S.step===1){title='어떤 제품을 만들고 싶으세요?';b=`<div class="opts">${Object.keys(CAT).map(c=>`<button type="button" class="op" data-c="${c}" aria-pressed="${S.cat===c}">${c}</button>`).join('')}</div>`;ok=!!S.cat}
  else if(S.path==='feat'&&S.step===2){title=`${S.cat}, 어떤 제형인가요?`;const g=CAT[S.cat];b=Object.keys(g).map(k=>`<p class="muted" style="margin:10px 0 6px">${k}</p><div class="opts">${g[k].map(x=>`<button type="button" class="op" data-l="${x}" data-s="${k}" aria-pressed="${S.leaf===x}">${x}</button>`).join('')}</div>`).join('');ok=!!S.leaf}
  else if(S.path==='feat'&&S.step===3){title='이 조건으로 찾아볼게요';b=`<div class="res"><div class="crumb">${S.cat} › ${S.sub} › ${S.leaf}</div><p style="margin:8px 0 0">선택한 제형 목록(PLP)으로 이동합니다. 목록에서는 성분·패키징 필터로 한 번 더 좁힐 수 있어요.</p></div>`;ok=true}
  else if(S.path==='sol'&&S.step===1){title='원하는 개발 방법을 골라주세요';b=`<div class="sol">${SOL.map(([n,d])=>`<button type="button" data-o="${n}" aria-pressed="${S.sol===n}"><b>${n}</b><span>${d}</span></button>`).join('')}</div>`;ok=!!S.sol}
  else if(S.path==='sol'&&S.step===2){title='이 솔루션으로 안내할게요';b=`<div class="res"><div class="crumb">Clip Solutions › ${S.sol}</div><p style="margin:8px 0 0">${SOL.find(x=>x[0]===S.sol)[1]}</p>${S.sol==='소량 생산'?'<p style="margin:10px 0 0"><a href="#moq1k-demo" style="color:#7c6cf2;font-weight:700">MOQ1K 견적을 바로 체험해 보기 →</a></p>':''}</div>`;ok=true}
  const last=(S.path==='feat'&&S.step===3)||(S.path==='sol'&&S.step===2);
  el.innerHTML=dbar('CTKCLIP · 빠른 제품 찾기','데모')+`<div class="qf"><div class="md"><div class="mh"><b>빠른 제품 찾기</b><span>쉽고 빠르게 제품을 찾아드려요!</span><span class="x" aria-hidden="true">✕</span></div><div class="mb"><h5>${title}</h5>${b}<div class="nav">${S.step>0?'<button type="button" class="bt2" data-a="prev">이전</button>':''}${last?'<button type="button" class="bt1" data-a="reset">처음으로</button>':`<button type="button" class="bt1" data-a="next" ${ok?'':'disabled'}>다음</button>`}</div></div></div></div>`};
 el.classList.add('d2wrap');
 el.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.p){S.path=t.dataset.p}
  else if(t.dataset.c){S.cat=t.dataset.c;S.leaf=null}
  else if(t.dataset.l){S.leaf=t.dataset.l;S.sub=t.dataset.s}
  else if(t.dataset.o){S.sol=t.dataset.o}
  else if(t.dataset.a==='next')S.step++;
  else if(t.dataset.a==='prev')S.step--;
  else if(t.dataset.a==='reset')Object.assign(S,{path:null,step:0,cat:null,sub:null,leaf:null,sol:null});
  else return;draw()});
 draw();
},
/* ---------- Tmax studio ---------- */
studio(el){
 const S={sel:'btn',tab:'디자인',l:true,r:true,dev:'Iphone 14 Pro',txt:'Button 1',color:'#1f6bff',size:'M',state:'Normal',chk:true,title:'Title'};
 const DEV={'Iphone 14 Pro Max':[430,932],'Iphone 14 Pro':[393,852],'Galaxy S20':[360,800],'Galaxy Note 5':[360,640]};
 const H={XS:36,S:40,M:48,L:58};const ST={Normal:1,Hover:.88,Active:.75,Disabled:.35};
 const draw=()=>{const [w,h]=DEV[S.dev];const narrow=matchMedia('(max-width:760px)').matches;
  el.innerHTML=dbar('Gaia CUBE · UX 스튜디오','데모 · 패널 접기, 컴포넌트 속성 편집')+`<div class="st" style="--lw:${S.l?(narrow?'130px':'200px'):'0px'};--rw:${S.r?(narrow?'150px':'220px'):'0px'}"><div class="tb"><span class="lg">U</span><span>프로젝트명_최대 120자</span><span class="sp"></span><select aria-label="디바이스">${Object.keys(DEV).map(d=>`<option ${d===S.dev?'selected':''}>${d}</option>`).join('')}</select></div>
  <div class="bd"><div class="snb">${['디자인','요소 추가','테마','컴포넌트'].map(t=>`<button type="button" data-tab="${t}" aria-pressed="${S.tab===t}">${t}</button>`).join('')}</div>
  <div class="pn" style="${S.l?'':'visibility:hidden'}"><div class="ph">${S.tab==='디자인'?'페이지':S.tab}<button type="button" data-fold="l" aria-label="왼쪽 패널 접기">‹</button></div>${S.tab==='디자인'?`<div class="tree">${[['frame','Frame 1'],['title','  Title'],['btn','  Button 1'],['chk','  Checkbox'],['tf','  Textfield']].map(([k,n])=>`<button type="button" data-sel="${k}" aria-pressed="${S.sel===k}">${n.replace(/ /g,'&nbsp;')}</button>`).join('')}</div>`:`<p style="padding:12px;color:#888">${S.tab} 패널 · 데모에서는 디자인 탭의 레이어를 사용해 주세요.</p>`}</div>
  <div class="cv">${S.l?'':'<button type="button" class="fold" style="left:8px" data-fold="l" aria-label="왼쪽 패널 펼치기">›</button>'}${S.r?'':'<button type="button" class="fold" style="right:8px" data-fold="r" aria-label="오른쪽 패널 펼치기">‹</button>'}
   <div class="dev" style="width:${Math.round(400*w/h)}px;min-height:400px"><div class="c t ${S.sel==='title'?'sel':''}" data-sel="title">${esc(S.title)}</div><div class="c ${S.sel==='btn'?'sel':''}" data-sel="btn"><button type="button" class="pbtn" style="height:${H[S.size]}px;background:${S.color};opacity:${ST[S.state]}">${esc(S.txt)}</button></div><div class="c chk ${S.sel==='chk'?'sel':''}" data-sel="chk"><i class="${S.chk?'on':''}"></i>Check box Label</div><div class="c ${S.sel==='tf'?'sel':''}" data-sel="tf"><div class="tf">Textfield</div></div></div></div>
  <div class="pn r" style="${S.r?'':'visibility:hidden'}"><div class="ph">속성<button type="button" data-fold="r" aria-label="오른쪽 패널 접기">›</button></div><div class="pr">${S.sel==='btn'?`<label>텍스트<input data-k="txt" value="${esc(S.txt)}"></label><div><div style="font-size:11px;color:#667;margin-bottom:4px">사이즈 (높이)</div><div class="seg">${Object.keys(H).map(k=>`<button type="button" data-size="${k}" aria-pressed="${S.size===k}">${k} ${H[k]}</button>`).join('')}</div></div><div><div style="font-size:11px;color:#667;margin-bottom:4px">상태</div><div class="seg">${Object.keys(ST).map(k=>`<button type="button" data-state="${k}" aria-pressed="${S.state===k}">${k}</button>`).join('')}</div></div><div><div style="font-size:11px;color:#667;margin-bottom:4px">색상</div><div class="dots">${['#1f6bff','#7c4dff','#1f2430','#12a150'].map(c=>`<button type="button" data-color="${c}" aria-pressed="${S.color===c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div></div>`:S.sel==='title'?`<label>텍스트<input data-k="title" value="${esc(S.title)}"></label>`:S.sel==='chk'?`<div class="seg"><button type="button" data-chk="1" aria-pressed="${S.chk}">체크</button><button type="button" data-chk="0" aria-pressed="${!S.chk}">해제</button></div>`:'<p style="color:#888;margin:0">버튼을 선택하면 속성을 편집할 수 있어요.</p>'}</div></div></div></div>`};
 el.addEventListener('click',e=>{const t=e.target.closest('[data-tab],[data-fold],[data-sel],[data-size],[data-state],[data-color],[data-chk]');if(!t)return;const d=t.dataset;
  if(d.tab)S.tab=d.tab;else if(d.fold)S[d.fold]=!S[d.fold];else if(d.sel)S.sel=d.sel;else if(d.size)S.size=d.size;else if(d.state)S.state=d.state;else if(d.color)S.color=d.color;else if(d.chk)S.chk=d.chk==='1';draw()});
 el.addEventListener('change',e=>{if(e.target.tagName==='SELECT'){S.dev=e.target.value;draw()}});
 el.addEventListener('input',e=>{const k=e.target.dataset.k;if(k){S[k]=e.target.value;const sel=k==='txt'?'.pbtn':'.dev .t';const n=el.querySelector(sel);if(n)n.textContent=e.target.value}});
 draw();
},
/* ---------- Samsung 직무 검색 ---------- */
jobs(el){
 const D=[['삼성전자 DX부문',[['연구/개발','기구개발','기계 구조 및 관련 전문 지식을 바탕으로 제품 설계에 요구되는 기능을 역학적 관점에서 도식화하는 직무.'],['연구/개발','재료개발','유/무기 재료의 설계 및 신뢰성 평가/분석을 통해 제품의 성능과 수명을 개선하는 직무.'],['연구/개발','회로개발','아날로그/디지털 회로, 신호처리, AI 등 기술의 이해를 바탕으로 시스템을 설계하는 직무.'],['영업/마케팅','SCM/물류','공급망 관리를 통해 시장 수요의 변동에 적기 대응하는 직무.'],['영업/마케팅','마케팅','소비자 분석 및 마켓 센싱을 근거로 제품을 효과적으로 전달하는 직무.'],['영업/마케팅','영업','고객/시장에 대한 이해를 바탕으로 판매목표와 전략을 수립하는 직무.']]],['삼성전자 DS부문',[['연구/개발','CAE시뮬레이션','Modeling/Simulation을 통한 반도체 공정/소자/설계 특성 선행 예측 직무.'],['연구/개발','기구개발','광기구 설계, 진동/소음 저감 설계, 열 유체시스템 등 최적의 물류자동화를 구현하는 직무.'],['연구/개발','반도체공정기술','반도체 공학 지식을 바탕으로 8대 공정기술 기반기술을 연구/개발하는 직무.']]],['삼성디스플레이',[['연구/개발','CAE 시뮬레이션','소자, 패널 등 Simulation을 통한 선행 예측과 해석기술을 개발하는 직무.'],['연구/개발','PA(Process Architecture)','디스플레이 요소 기술을 조합하여 패널/모듈의 구조를 설계하는 직무.'],['연구/개발','공정개발','디스플레이 생산 공정의 최적화 및 수율 안정화를 위한 공정 개발 직무.']]],['삼성웰스토리',[['연구/개발','식품연구','선제적인 식품안전 관리체계 구축과 차별화된 기술 솔루션 확보 직무.'],['연구/개발','품질위생','식품안전 정책/법규 이해를 바탕으로 품질 리스크를 관리하는 직무.'],['연구/개발(SW)','정보보호','외부 보안위협과 취약점을 제거하여 안전한 IT 보안환경을 제공하는 직무.']]],['삼성바이오에피스',[['영업/마케팅','영업/마케팅','광범위한 글로벌 마케팅 파트너십을 통해 판매망을 구축하는 직무.',1]]],['삼성전자판매',[['영업/마케팅','영업/마케팅','브랜드 스토어를 대표하여 고객 라이프 스타일에 맞는 제품을 제안하는 직무.']]]];
 const S={q:'',bm:new Set()};
 const hl=(s)=>{const e=esc(s);if(!S.q)return e;const q=esc(S.q);return e.split(q).join(`<mark>${q}</mark>`)};
 const draw=(keep)=>{const q=S.q.trim();let n=0;const groups=D.map(([co,js])=>{const f=js.filter(j=>!q||j[0].includes(q)||j[1].includes(q)||j[2].includes(q)||co.includes(q));n+=f.length;return f.length?`<div class="co"><h5>${co} <span class="muted">관계사 페이지에서 보기 ›</span></h5><div class="cards3">${f.map(j=>{const id=co+j[1];return `<div class="jc"><button type="button" class="bm" data-bm="${esc(id)}" aria-label="스크랩" aria-pressed="${S.bm.has(id)}">${S.bm.has(id)?'■':'□'}</button><span class="ty">${hl(j[0])}</span><span class="nm">${hl(j[1])}</span><p>${hl(j[2])}</p><div class="ft"><button type="button" data-reg="1">인재 등록 ›</button>${j[3]?'<button type="button" class="hot" data-reg="2">현재 채용중 ›</button>':''}</div></div>`}).join('')}</div></div>`:''}).join('');
  const res=el.querySelector('.res2');const html=`<p class="cnt">조건에 맞는 직무 <b>${n}개</b>가 있습니다. <button type="button" data-reset style="border:0;background:none;font-weight:700;cursor:pointer">전체 직무 보기 ↺</button></p>${groups||'<p class="muted" style="text-align:center;padding:30px 0">검색 결과가 없어요. 다른 키워드로 찾아보세요.</p>'}`;
  if(keep&&res){res.innerHTML=html;return}
  el.innerHTML=dbar('삼성 커리어스 · 관계사 및 직무 찾기','데모 · 직무 데이터는 설계 화면 기준')+`<div class="d2 jb"><div class="sr"><input type="text" placeholder="관계사명 / 직군 / 직무명으로 검색하세요" aria-label="직무 검색" value="${esc(S.q)}"><button type="button" aria-label="검색">⌕</button></div><div class="qk">${['영업','연구/개발','시뮬레이션','마케팅'].map(k=>`<button type="button" data-q="${k}">#${k}</button>`).join('')}</div><div class="res2">${html}</div></div>`};
 el.addEventListener('input',e=>{if(e.target.matches('input')){S.q=e.target.value;draw(true)}});
 el.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.q){S.q=t.dataset.q;draw()}else if(t.hasAttribute('data-reset')){S.q='';draw()}else if(t.dataset.bm){const id=t.dataset.bm;S.bm.has(id)?S.bm.delete(id):S.bm.add(id);d2toast(S.bm.has(id)?'관심 직무에 스크랩했어요.':'스크랩을 해제했어요.');draw(true)}else if(t.dataset.reg){d2toast(t.dataset.reg==='2'?'지원서 작성 화면으로 이동합니다. (데모)':'인재 등록 화면으로 이동합니다. (데모)')}});
 draw();
},
/* ---------- Samsung 지원서 작성 ---------- */
apply(el){
 const SEC=[{id:'basic',t:'기본인적사항',f:[['name','지원자','김윤혜',1,1],['phone','휴대폰 번호','',1]]},{id:'edu',t:'학력사항',f:[['school','최종 학교명','',1],['major','전공','',1]]},{id:'career',t:'경력사항',f:[['military','병역사항','',1,0,['','비대상','군필','면제']],['company','근무처','',0]]},{id:'lang',t:'외국어/자격사항',f:[['cert','자격증','',0]]},{id:'essay',t:'Essay',f:[['essay','지원 동기 (20자 이상)','',1,0,null,1]]}];
 const V={};SEC.forEach(s=>s.f.forEach(f=>V[f[0]]=f[2]));const S={cur:'basic',checked:false};
 const done=s=>s.f.every(f=>!f[3]||(f[0]==='essay'?V[f[0]].trim().length>=20:String(V[f[0]]).trim()));
 const allDone=()=>SEC.every(done);
 const tool=()=>{const bad=S.checked&&!allDone();return `<div class="msg ${S.checked?(bad?'bad':'ok'):''}">${S.checked?(bad?'지원서 제출이 <em>불가능</em>합니다.':'지원서 제출이 <em>가능</em>합니다.'):'작성 현황'}</div>${bad?'<p class="hint">빠진 항목을 채운 뒤 다시 검토해 주세요.</p>':''}<ul>${SEC.map(s=>{const ok=done(s);return `<li><button type="button" data-go="${s.id}" class="${S.cur===s.id?'cur':''}">${s.t}${ok?'<span class="ok">✓</span>':(S.checked&&!ok?'<span class="no">!</span>':'')}</button></li>`}).join('')}</ul><div class="tl2"><button type="button" data-a="save">↺ 임시저장</button><button type="button" data-a="prev">▣ 미리보기</button></div><button type="button" class="sub2" data-a="check">제출 검토하기</button>`};
 el.innerHTML=dbar('삼성 커리어스 · 지원서 작성','데모 · 입력값은 저장되지 않음')+`<div class="d2"><div class="muted">경력 › 삼성바이오에피스</div><h4 style="font-size:22px;margin:4px 0 14px">2024년 경력사원 채용공고</h4><div class="ap"><div><div class="steps"><b>1 지원서 작성</b><span>2 제출 정보 입력</span><span>3 지원서 제출 확인</span></div>${SEC.map(s=>`<section class="sec" id="aps-${s.id}"><h5>${s.t}<small>* 필수 입력 항목</small></h5>${s.f.map(f=>`<div class="f"><label for="ap-${f[0]}">${f[1]}${f[3]?' <i>*</i>':''}</label>${f[5]?`<select id="ap-${f[0]}" data-k="${f[0]}">${f[5].map(o=>`<option value="${o}">${o||'선택하세요'}</option>`).join('')}</select>`:f[6]?`<textarea id="ap-${f[0]}" data-k="${f[0]}" placeholder="내용을 입력하세요"></textarea>`:`<input type="text" id="ap-${f[0]}" data-k="${f[0]}" value="${esc(f[2])}" ${f[4]?'readonly':''} placeholder="${f[1]}을(를) 입력하세요">`}<span class="err" data-err="${f[0]}" hidden>${f[1]}을(를) 확인해 주세요.</span></div>`).join('')}</section>`).join('')}</div><aside class="tool" aria-label="작성 현황">${tool()}</aside></div></div>`;
 const T=el.querySelector('.tool');const upd=()=>{T.innerHTML=tool();if(S.checked)SEC.forEach(s=>s.f.forEach(f=>{const er=el.querySelector(`[data-err="${f[0]}"]`);const bad=f[3]&&!(f[0]==='essay'?V.essay.trim().length>=20:String(V[f[0]]).trim());er.hidden=!bad}))};
 el.addEventListener('input',e=>{const k=e.target.dataset.k;if(k){V[k]=e.target.value;upd()}});
 el.addEventListener('change',e=>{const k=e.target.dataset.k;if(k){V[k]=e.target.value;upd()}});
 el.addEventListener('focusin',e=>{const s=e.target.closest('.sec');if(s){S.cur=s.id.slice(4);upd()}});
 el.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||!T.contains(t))return;
  if(t.dataset.go){S.cur=t.dataset.go;el.querySelector('#aps-'+t.dataset.go).scrollIntoView({behavior:'smooth',block:'center'});upd()}
  else if(t.dataset.a==='save')d2toast('임시저장되었습니다.');
  else if(t.dataset.a==='prev')d2modal(`<h4 style="margin:0 0 14px">지원서 미리보기</h4><dl>${SEC.flatMap(s=>s.f.map(f=>`<dt>${f[1]}</dt><dd>${esc(V[f[0]])||'<span style="color:#bbb">미입력</span>'}</dd>`)).join('')}</dl><div style="text-align:right;margin-top:16px"><button type="button" class="bt1" data-x style="min-height:40px;padding:0 16px;border-radius:999px;border:0;background:#111;color:#fff;cursor:pointer">닫기</button></div>`);
  else if(t.dataset.a==='check'){S.checked=true;upd();d2toast(allDone()?'제출할 수 있어요. (데모)':'빠진 항목이 있어요.')}});
},
/* ---------- TVING 회원별 홈 ---------- */
tvhome(el){
 const FREE=[['메인 배너','ban'],['인기 정주행 채널'],['티빙에서 꼭 봐야하는 콘텐츠'],['실시간 인기 프로그램'],['(닉네임)님이 좋아할만한 영화','p'],['TV프로그램 테마 편성구좌','r'],['TV프로그램 장르 추천 구좌','r'],['이벤트 배너'],['실시간 인기 영화'],['최신 에피소드'],['영화 테마 편성구좌','r'],['통합하이라이트 편성구좌','r'],['인기 LIVE 채널'],['QUICK VOD'],['이벤트 배너'],['공지 / 푸터']];
 const PAID=[['메인 배너','ban'],['티빙에서 꼭 봐야하는 콘텐츠'],['(닉네임)님이 시청 중인 콘텐츠','p',1],['실시간 인기 프로그램'],['(닉네임)님이 좋아할만한 영화','p'],['TV프로그램 테마 편성구좌','r'],['TV프로그램 장르 추천 구좌','r'],['이벤트 배너'],['실시간 인기 영화'],['최신 에피소드'],['영화 테마 편성구좌','r'],['통합하이라이트 편성구좌','r'],['인기 LIVE 채널'],['인기 정주행 채널','',1],['QUICK VOD'],['이벤트 배너'],['공지 / 푸터']];
 const S={m:'free',prof:null};
 const list=a=>a.map(([n,t,chg])=>`<div class="md2 ${t==='ban'?'ban':''}"><span>${n}</span><span>${chg?'<em class="n">위치 변경</em> ':''}${t==='p'?'<em class="p">개인화</em>':t==='r'?'<em class="r">추천</em>':''}</span></div>`).join('');
 const screen=()=>S.m==='guest'?(S.prof?list(FREE):`<div class="lgn"><b>로그인하고 프로필을 선택해 주세요</b><span style="color:#aaa;font-size:13px">TVING 서비스는 로그인과 프로필 선택이 완료되어야 이용할 수 있어요.</span><div class="prof">${['프로필 1','프로필 2','키즈'].map((p,i)=>`<button type="button" data-prof="${p}" style="background:${['#ff153c','#3a6df0','#f2a900'][i]}">${p}</button>`).join('')}</div></div>`):list(S.m==='free'?FREE:PAID);
 const draw=()=>{el.innerHTML=dbar('TVING · 회원 등급별 홈','데모 · 모듈 구성은 화면 정의서(2022) 기준')+`<div class="d2"><div class="tvd"><div><h4>누가 들어오느냐에 따라 홈이 달라집니다</h4><p class="muted" style="margin:0 0 14px">회원 상태를 바꿔 보세요. 무료 회원은 정주행 채널이 위로, 유료 회원은 시청 중인 콘텐츠가 위로 올라옵니다.</p><div class="segs" role="group" aria-label="회원 상태">${[['guest','비로그인'],['free','무료 회원'],['paid','유료 회원']].map(([k,n])=>`<button type="button" data-m="${k}" aria-pressed="${S.m===k}">${n}</button>`).join('')}</div><div class="lgd"><span><i style="background:#2f5d36"></i>개인화 (사용 이력)</span><span><i style="background:#2a3b5c"></i>추천</span><span><i style="background:#5a1220"></i>유료 회원 홈에서 위치가 바뀐 모듈</span></div></div><div class="ph2"><div class="lg">TV<span>I</span>NG</div>${screen()}</div></div></div>`};
 el.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.m){S.m=t.dataset.m;S.prof=null;draw()}else if(t.dataset.prof){S.prof=t.dataset.prof;d2toast(`${t.dataset.prof}로 접속했어요. 무료 회원 홈을 보여드려요.`);draw()}});
 draw();
}
};

/* ================= MOQ1K DEMO ================= */
const O={
 vol:[{v:'30ml',p:0},{v:'50ml',p:1180}],
 qty:[1000,2000,3000],
 shape:[{v:'pump',n:'에센스 펌프',p:0,spec:'Ø34 x 103mm · PET / PP'},{v:'dropper',n:'스포이드',p:250,spec:'Ø34 x 103mm · 유리 피펫 / NBR'},{v:'airless',n:'에어리스',p:400,spec:'Ø36 x 118mm · PP'},{v:'tube',n:'튜브',p:150,spec:'Ø35 x 120mm · PE'}],
 color:[{v:'clear',n:'투명',p:0,c:'#eef1f3'},{v:'white',n:'화이트',p:0,c:'#ffffff'},{v:'amber',n:'앰버',p:120,c:'#b8742a'},{v:'black',n:'블랙',p:120,c:'#2a2a2a'}],
 coat:[{v:'gloss',n:'유광',p:0},{v:'matte',n:'무광',p:200},{v:'silver',n:'실버 증착',p:100}],
 print:[{v:'none',n:'인쇄 안함',p:0},{v:'s1',n:'실크스크린 1도',p:150},{v:'s2',n:'실크스크린 2도',p:300}],
 box:[{v:'none',n:'단상자 안함',p:0},{v:'matte',n:'단상자 무광 코팅',p:720},{v:'gloss',n:'단상자 유광 코팅',p:620}]
};
const BASE=3530,FEE_SAMPLE=500000,FEE_MFG=2000000,FEE_ART=1000000;
const PAGES=[{s:0},{s:1},{s:2},{s:3,sub:0},{s:3,sub:1},{s:3,sub:2},{s:3,sub:3},{s:4,sub:0},{s:4,sub:1},{s:5}];
const STEPS=[['용량/수량'],['용기모양'],['용기컬러'],['아트웍 디자인',['용기 코팅','용기 인쇄','단상자','디자인 서비스']],['프로젝트 시작',['계약/배송지','결제/주문']]];
let S;
const init=()=>{S={pg:0,vol:'30ml',qty:1000,shape:'pump',color:'clear',cap:'gloss',body:'gloss',print:'none',box:'none',art:null,f1:false,f2:false,fees:false,co:{},scrolled:false,signed:false,agree:false,cardPaid:false,bank:false,tried:false,prj:'PRJ'+String(Date.now()).slice(-6)}};
const find=(k,v)=>O[k].find(x=>x.v===v);
const unit=()=>BASE+find('vol',S.vol).p+find('shape',S.shape).p+find('color',S.color).p+find('coat',S.cap).p+find('coat',S.body).p+find('print',S.print).p+find('box',S.box).p;
const fees=()=>S.fees?FEE_SAMPLE+FEE_MFG+(S.art==='yes'?FEE_ART:0):0;
const total=()=>unit()*S.qty+fees();

function bottle(){
 const sh=S.shape,col=find('color',S.color),hasBox=S.box!=='none';
 const capFill=S.cap==='silver'?'url(#gS)':S.cap==='matte'?'#3b3b3b':'#161616';
 const bodyOp=S.color==='clear'?.55:S.color==='amber'?.9:1;
 const bodyStroke=S.color==='clear'?'#c9ced4':'none';
 const glossHL=(x,y,h)=>S.body==='matte'?'':`<rect x="${x}" y="${y}" width="8" height="${h}" rx="4" fill="#fff" opacity="${S.color==='black'?.25:.6}"/>`;
 const capHL=(x,y,h)=>S.cap==='matte'?'':`<rect x="${x}" y="${y}" width="5" height="${h}" rx="2.5" fill="#fff" opacity=".35"/>`;
 const ink=S.color==='black'||S.color==='amber'?'#fff':'#111';
 const logo=(cx,cy)=>S.print==='none'?'':`<text x="${cx}" y="${cy}" text-anchor="middle" font-family="Noto Sans KR,sans-serif" font-weight="900" font-size="15" fill="${ink}">YOUR</text><text x="${cx}" y="${cy+17}" text-anchor="middle" font-family="Noto Sans KR,sans-serif" font-weight="900" font-size="15" fill="${ink}">LOGO</text>`+(S.print==='s2'?`<text x="${cx}" y="${cy+52}" text-anchor="middle" font-family="sans-serif" font-size="8" fill="${S.color==='black'?'#d4b26a':S.color==='amber'?'#fff4d6':'#8b5cf6'}">Product name · ${S.vol}</text>`:'');
 let g='';const bx=hasBox?-48:0;
 const liquid=S.color==='clear'?'<rect x="156" y="200" width="88" height="152" rx="10" fill="#f7e3dc"/>':'';
 if(sh==='pump')g=`${liquid}<rect x="150" y="175" width="100" height="185" rx="16" fill="${col.c}" opacity="${bodyOp}" stroke="${bodyStroke}"/>${glossHL(160,190,150)}<rect x="176" y="150" width="48" height="30" rx="4" fill="${capFill}"/>${capHL(182,154,22)}<rect x="188" y="118" width="24" height="34" rx="4" fill="${capFill}"/><path d="M200 118v-10h34v8h-6" stroke="${S.cap==='silver'?'#999':'#161616'}" stroke-width="7" fill="none" stroke-linecap="round"/>${logo(200,252)}`;
 else if(sh==='dropper')g=`${liquid}<rect x="150" y="175" width="100" height="185" rx="16" fill="${col.c}" opacity="${bodyOp}" stroke="${bodyStroke}"/>${glossHL(160,190,150)}<rect x="174" y="145" width="52" height="34" rx="5" fill="${capFill}"/>${capHL(180,150,24)}<path d="M184 145c0-36 32-36 32 0z" fill="#2a2a2a"/>${logo(200,252)}`;
 else if(sh==='airless')g=`<rect x="160" y="150" width="80" height="210" rx="10" fill="${col.c}" opacity="${S.color==='clear'?.9:1}" stroke="#d6d9dd"/>${glossHL(168,160,190)}<rect x="160" y="100" width="80" height="54" rx="10" fill="${capFill}"/>${capHL(168,106,42)}<rect x="160" y="352" width="80" height="10" rx="3" fill="${capFill}"/>${logo(200,232)}`;
 else g=`<path d="M156 110h88l-10 220h-68z" fill="${col.c}" opacity="${S.color==='clear'?.95:1}" stroke="#d6d9dd"/><rect x="152" y="100" width="96" height="14" rx="2" fill="${col.c}" stroke="#d6d9dd"/>${S.body==='matte'?'':'<path d="M168 120l-6 190" stroke="#fff" stroke-width="6" opacity=".55" stroke-linecap="round"/>'}<rect x="170" y="328" width="60" height="36" rx="6" fill="${capFill}"/>${capHL(176,332,28)}${logo(200,190)}`;
 const box=hasBox?`<g><rect x="262" y="128" width="96" height="234" rx="3" fill="#fbfbfb" stroke="#dcdcdc"/><path d="M262 128l12-12h96l-12 12z" fill="#f0f0f0" stroke="#dcdcdc"/><path d="M358 128l12-12v234l-12 12z" fill="#e9e9e9" stroke="#dcdcdc"/>${S.box==='gloss'?'<path d="M270 140l40 0-30 210h-10z" fill="#fff" opacity=".9"/>':''}<text x="310" y="215" text-anchor="middle" font-family="Noto Sans KR,sans-serif" font-weight="900" font-size="15" fill="#111">YOUR</text><text x="310" y="232" text-anchor="middle" font-family="Noto Sans KR,sans-serif" font-weight="900" font-size="15" fill="#111">LOGO</text><text x="310" y="330" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#555">Product name</text></g>`:'';
 return `<svg viewBox="0 0 400 400" role="img" aria-label="용기 미리보기"><defs><linearGradient id="gS" x1="0" x2="1"><stop offset="0" stop-color="#e6e6e6"/><stop offset=".45" stop-color="#8f8f8f"/><stop offset=".7" stop-color="#f4f4f4"/><stop offset="1" stop-color="#a9a9a9"/></linearGradient></defs><rect width="400" height="400" fill="#f4f4f4"/><ellipse cx="${200+bx+(hasBox?55:0)}" cy="366" rx="${hasBox?150:70}" ry="9" fill="#000" opacity=".07"/><g transform="translate(${bx} 0)">${g}</g>${box}</svg>`;
}
const rad=(k,list,cur,lab=x=>x.n)=>list.map(x=>`<button type="button" class="rad" role="radio" aria-checked="${x.v===cur}" data-k="${k}" data-v="${x.v}"><span class="l">${lab(x)}</span><span class="pr">${x.p?'+ '+won(x.p)+'원':''}</span></button>`).join('');
const tiles=(k,list,cur,sw,cls='')=>`<div class="tiles ${cls}" role="radiogroup">${list.map(x=>`<button type="button" class="tile" role="radio" aria-checked="${x.v===cur}" data-k="${k}" data-v="${x.v}"><div class="sw">${sw(x)}</div><div class="nm">${x.n}<em>${x.p?'+ '+won(x.p)+'원':'기본'}</em></div></button>`).join('')}</div>`;
const miniShape=v=>({pump:'<svg width="40" height="64" viewBox="0 0 40 64"><rect x="6" y="22" width="28" height="40" rx="5" fill="#fff" stroke="#bbb"/><rect x="13" y="12" width="14" height="10" fill="#222"/><rect x="17" y="3" width="6" height="9" fill="#222"/></svg>',dropper:'<svg width="40" height="64" viewBox="0 0 40 64"><rect x="6" y="24" width="28" height="38" rx="5" fill="#fff" stroke="#bbb"/><rect x="12" y="14" width="16" height="10" fill="#222"/><path d="M15 14c0-14 10-14 10 0z" fill="#222"/></svg>',airless:'<svg width="40" height="64" viewBox="0 0 40 64"><rect x="9" y="18" width="22" height="44" rx="3" fill="#fff" stroke="#bbb"/><rect x="9" y="4" width="22" height="14" rx="3" fill="#222"/></svg>',tube:'<svg width="40" height="64" viewBox="0 0 40 64"><path d="M6 4h28l-4 46H10z" fill="#fff" stroke="#bbb"/><rect x="12" y="50" width="16" height="12" rx="2" fill="#222"/></svg>'}[v]);
const coatSw=x=>`<span style="width:56%;aspect-ratio:1;border-radius:50% 50% 12% 12%;background:${x.v==='silver'?'linear-gradient(90deg,#e6e6e6,#8f8f8f 45%,#f4f4f4 70%,#a9a9a9)':x.v==='matte'?'#3b3b3b':'linear-gradient(90deg,#000 0 30%,#555 38%,#000 46%)'}"></span>`;

function view(){
 const p=PAGES[S.pg];
 const nm=`<h4>겟 글로잉 세럼 <button type="button" data-act="reselect">제형 재선택 ↻</button></h4>`;
 const guide=`<button type="button" class="guide" data-act="guide"><span class="ic">1K</span><span><b>진행 안내</b><span>프로젝트 생성 후 용기, 단상자 디자인(아트웍) 작업 / 확정 후 인쇄 샘플 제작 및 주문이 진행됩니다.</span></span><span style="margin-left:auto">›</span></button>`;
 const stp=`<ol class="stp">${STEPS.map((s,i)=>`<li data-n="${i+1}" class="${p.s>i?'done':p.s===i?'cur':''}">${s[0]}${s[1]&&p.s===i?s[1].map((x,j)=>`<small class="${p.sub===j?'on':''}">${x}</small>`).join(''):''}</li>`).join('')}</ol>`;
 let pv=`<div><div class="pv">${S.pg===0?`<img src="${IMG.swatch}" alt="제형 이미지">`:bottle()}${S.pg>0?'<span class="tg">예시 이미지</span>':''}</div></div>`;
 let o='';
 if(S.pg===0)o=`${nm}<div class="q">용량을 선택해주세요.</div>${rad('vol',O.vol,S.vol,x=>x.v)}<div class="q">수량을 선택해주세요.</div><select class="sel" id="qty" aria-label="수량">${O.qty.map(q=>`<option value="${q}" ${q===S.qty?'selected':''}>${won(q)}개</option>`).join('')}</select>${guide}`;
 else if(S.pg===1)o=`${nm}<div class="q">용기 모양을 선택해주세요.</div>${tiles('shape',O.shape,S.shape,x=>miniShape(x.v))}<p class="mute" style="margin-top:12px">${find('shape',S.shape).spec}</p>${guide}`;
 else if(S.pg===2)o=`${nm}<div class="q">용기 컬러를 확인해주세요.</div>${tiles('color',O.color,S.color,x=>`<span style="width:44%;aspect-ratio:1;border-radius:50%;background:${x.c};border:1px solid #ccc"></span>`)}<p class="mute" style="margin-top:12px">용기 형상 · ${find('shape',S.shape).n} / ${find('shape',S.shape).spec}</p>${guide}`;
 else if(S.pg===3)o=`${nm}<div class="q">용기 코팅을 선택해주세요. <span class="i" title="코팅의 경우 무광 혹은 유광, 실버 증착 중 선택할 수 있습니다.">i</span></div><p style="font-size:14px;font-weight:700;margin:4px 0 8px">캡</p>${tiles('cap',O.coat,S.cap,coatSw,'t3')}<p style="font-size:14px;font-weight:700;margin:16px 0 8px">바디</p>${tiles('body',O.coat,S.body,coatSw,'t3')}${guide}`;
 else if(S.pg===4)o=`${nm}<div class="q">용기 인쇄를 선택해주세요.</div>${rad('print',O.print,S.print)}${guide}`;
 else if(S.pg===5)o=`${nm}<div class="q">단상자를 선택해주세요.</div>${rad('box',O.box,S.box)}<p class="mute">단상자 진행 시 아웃박스가 함께 제작됩니다.</p>${guide}`;
 else if(S.pg===6){const e=S.tried;o=`${nm}<div class="q">아트웍 디자인 서비스를 진행하시겠어요?</div>${rad('art',[{v:'no',n:'아트웍 디자인 서비스 진행 안함',p:0},{v:'yes',n:'아트웍 디자인 서비스 진행',p:FEE_ART}],S.art)}${S.art==='yes'?'<p class="mute" style="margin:-2px 0 8px">고객사 정보를 바탕으로 칼선에 문안을 배치하는 디자인 서비스, 수정 3회까지 가능</p>':''}${e&&!S.art?'<div class="err">서비스 진행 여부를 선택해 주세요.</div>':''}<div class="q">용기 인쇄 샘플 제작비를 확인해주세요.</div><label class="chk"><span class="l"><input type="checkbox" id="f1" ${S.f1?'checked':''}><b>[필수]</b>&nbsp;용기 인쇄 샘플 제작비용</span><span>+${won(FEE_SAMPLE)}원</span></label>${e&&!S.f1?'<div class="err">비용을 확인해 주세요.</div>':''}<p class="mute" style="margin:0 0 6px">신규 디자인 최초 주문 시 1회 발생, 실크 인쇄 필름·단상자 목형 포함</p><div class="q">소량 제조 비용을 확인해주세요.</div><label class="chk"><span class="l"><input type="checkbox" id="f2" ${S.f2?'checked':''}><b>[필수]</b>&nbsp;소량 제조 비용</span><span>+${won(FEE_MFG)}원</span></label>${e&&!S.f2?'<div class="err">비용을 확인해 주세요.</div>':''}<p class="mute">재주문 시에도 동일하게 적용됩니다.</p>`}
 else if(S.pg===7){const e=S.tried,f=(id,l,ph)=>`<div class="fld"><label for="${id}">${l} <i>*</i></label><input id="${id}" data-co="${id}" value="${S.co[id]||''}" placeholder="${ph}" autocomplete="off">${e&&!S.co[id]?'<span style="color:var(--err)">'+l+'을(를) 입력해주세요.</span>':''}</div>`;
  o=`<h4>계약/배송지 입력</h4><p class="mute">CTKCLIP은 B2B 서비스로, 정식 등록된 사업자만 이용 가능합니다.</p>${f('cn','회사명','예) 아름다워')}${f('ceo','대표자명','예) 김씨티')}${f('addr','회사 주소','사업자등록증상 주소')}<div class="q" style="margin-top:8px">계약서 확인 및 서명</div><div class="ctr" id="ctr"><b>소량생산 공급 계약서 (데모)</b><br>제1조 (목적) 본 계약은 고객이 의뢰한 화장품의 소량생산 및 공급에 관한 사항을 정한다.<br>제2조 (수량) 최소 주문 수량은 1,000개로 한다.<br>제3조 (아트웍) 아트웍은 고객 확정 후 인쇄 샘플 제작을 진행한다.<br>제4조 (비용) 인쇄 샘플 제작비는 신규 디자인 최초 주문 시 1회 청구한다.<br>제5조 (결제) 인쇄 샘플 비용은 카드, 완제품은 계좌 입금으로 한다.<br>제6조 (유효기간) 견적은 영업일 기준 10일간 유효하다.<br>제7조 (표시사항) 화장품 필수 표시사항의 책임은 고객에게 있다.<br>제8조 (기타) 고객은 판매 목적의 사업자로서 본 계약에 동의한다.<br><br>— 계약서 끝 —</div>${e&&!S.scrolled?'<div class="err" style="text-align:left;margin-top:6px">계약서를 끝까지 확인해주세요.</div>':''}<div class="q">서명</div><canvas class="sig" id="sig" aria-label="서명 영역"></canvas><div class="sigbar"><span class="mute" id="sigst">${S.signed?'서명 완료':'영역에 직접 서명하거나 파일로 업로드하세요.'}</span><span style="display:flex;gap:6px"><button type="button" data-act="sigclr">지우기</button><label>파일 업로드<input type="file" accept="image/*" id="sigf" hidden></label></span></div>${e&&!S.signed?'<div class="err" style="text-align:left">서명을 완료해주세요.</div>':''}<label class="chk"><span class="l"><input type="checkbox" id="agree" ${S.agree?'checked':''}><b>[필수]</b>&nbsp;계약 내용을 숙지하였으며 동의합니다.</span></label>`}
 else if(S.pg===8){o=`<h4>결제/주문</h4><p class="mute">프로젝트 번호 ${S.prj}</p><div class="paybox"><h5>인쇄 샘플 비용 결제 <span>${won(FEE_SAMPLE+(S.art==='yes'?FEE_ART:0))}원</span></h5><p>카드 결제 · 아트웍 확정 후 샘플 제작이 시작됩니다.</p>${S.cardPaid?'<span class="chip b">결제 완료 (데모)</span>':'<button type="button" class="btn p" data-act="card">카드로 결제하기</button>'}</div><div class="paybox"><h5>완제품 결제 <span>${won(unit()*S.qty+FEE_MFG)}원</span></h5><p>계좌 입금 · 견적은 영업일 기준 10일간 유효, 입금 확인 후 생산이 시작됩니다. 입금 계좌는 견적서로 안내됩니다.</p><label class="chk" style="border:0;padding:0"><span class="l"><input type="checkbox" id="bank" ${S.bank?'checked':''}>입금 안내를 확인했습니다.</span></label></div>${S.tried&&!(S.cardPaid&&S.bank)?'<div class="err" style="text-align:left">샘플 결제와 입금 안내 확인이 필요합니다.</div>':''}`}
 if(S.pg===9){$('#dmBody').innerHTML=`<div class="donepg"><div class="ck">✓</div><h2>프로젝트가 등록되었습니다</h2><p class="sub">프로젝트 번호 ${S.prj} · 진행사항은 마이페이지에서 확인할 수 있습니다.</p><button type="button" class="btn p" data-act="restart" style="margin-top:12px">처음부터 다시 해보기</button></div>`}
 else $('#dmBody').innerHTML=stp+pv+`<div class="opt">${o}</div>`;
 {const st=document.querySelector('#dmBody .stp'),c=st&&st.querySelector('.cur');if(st&&c&&st.scrollWidth>st.clientWidth)st.scrollLeft=c.offsetLeft-st.offsetLeft-8;}
 bar();
 if(S.pg===7)bindSign();
}
function canNext(){
 if(S.pg===6)return !!S.art&&S.f1&&S.f2;
 if(S.pg===7)return ['cn','ceo','addr'].every(k=>S.co[k])&&S.scrolled&&S.signed&&S.agree;
 if(S.pg===8)return S.cardPaid&&S.bank;
 return true;
}
function bar(){
 $('#unit').textContent=won(unit())+'원';
 $('#tot').textContent='총 예상비용 '+won(total())+'원';
 $('#prev').style.visibility=S.pg>0&&S.pg<9?'visible':'hidden';
 const nx=$('#next');nx.style.visibility=S.pg<9?'visible':'hidden';
 nx.textContent=S.pg===6?'프로젝트 시작':S.pg===8?'주문 완료':'다음';
 nx.setAttribute('aria-disabled',!canNext());
 const r=(a,b)=>`<tr><td>${a}</td><td>${b}</td></tr>`;
 const opts=[find('vol',S.vol).v,find('shape',S.shape).n+' / '+find('color',S.color).n,'캡 '+find('coat',S.cap).n+' · 바디 '+find('coat',S.body).n,find('print',S.print).n,find('box',S.box).n].join(' · ');
 $('#est').innerHTML=`<table class="sum"><tr><td><b style="color:#111">겟 글로잉 세럼</b><br><span style="font-size:13px">${opts}</span></td><td><b>${won(unit())}원</b></td></tr>${r('수량 '+won(S.qty)+'개',won(unit()*S.qty)+'원')}${S.fees?r('용기 인쇄 샘플 제작비용',won(FEE_SAMPLE)+'원')+r('소량 제조 비용',won(FEE_MFG)+'원')+(S.art==='yes'?r('아트웍 디자인 서비스',won(FEE_ART)+'원'):''):''}<tr class="t"><td>총 예상비용</td><td>${won(total())}원</td></tr></table>`;
}
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)};
const modal=h=>{$('#mpn').innerHTML=h;$('#modal').classList.add('on')};
const closeM=()=>$('#modal').classList.remove('on');
function bindSign(){
 const c=$('#sig'),ctx=c.getContext('2d');const r=c.getBoundingClientRect();c.width=r.width*2;c.height=r.height*2;ctx.scale(2,2);ctx.lineWidth=2.2;ctx.lineCap='round';ctx.strokeStyle='#111';
 if(S.signed&&S.sigImg){const im=new Image();im.onload=()=>ctx.drawImage(im,0,0,r.width,r.height);im.src=S.sigImg}
 let d=false,len=0;const pt=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 c.onpointerdown=e=>{e.preventDefault();d=true;c.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...pt(e))};
 c.onpointermove=e=>{if(!d)return;ctx.lineTo(...pt(e));ctx.stroke();len++};
 c.onpointerup=()=>{d=false;if(len>8&&!S.signed){S.signed=true;S.sigImg=c.toDataURL();$('#sigst').textContent='서명 완료';bar()}else if(S.signed)S.sigImg=c.toDataURL()};
 const ct=$('#ctr');ct.onscroll=()=>{if(ct.scrollTop+ct.clientHeight>=ct.scrollHeight-4&&!S.scrolled){S.scrolled=true;bar()}};
}
const demo=$('#demo');
demo.addEventListener('click',e=>{
 const b=e.target.closest('[data-k],[data-act]');if(!b)return;
 if(b.dataset.k){S[b.dataset.k]=b.dataset.v;view();return}
 const a=b.dataset.act;
 if(a==='guide')modal(`<h5>진행 안내</h5><ol><li><b>견적 확인</b>제형+수량, 용량, 용기 모양, 용기 컬러, 아트웍 디자인 서비스 선택</li><li><b>계약 체결 / 배송지 입력</b>계약서 체결, 배송지 입력, 견적서 발급</li><li><b>아트웍 디자인</b>서비스 진행 시 CTKCLIP이 디자인 후 승인 / 미진행 시 직접 아트웍 업로드</li><li><b>인쇄 샘플 제작 / 승인</b>확정된 아트웍으로 인쇄 샘플 제작 및 승인</li><li><b>결제 / 주문</b>결제 후 양산 진행</li></ol><div class="bt"><button type="button" class="btn p" data-act="close">확인</button></div>`);
 else if(a==='reselect')modal(`<h5>제형을 다시 선택할까요?</h5><p class="sub" style="font-size:14px">선택한 옵션이 모두 초기화됩니다.</p><div class="bt"><button type="button" class="btn" data-act="close">취소</button><button type="button" class="btn p" data-act="restart">재선택</button></div>`);
 else if(a==='close')closeM();
 else if(a==='restart'){closeM();init();view()}
 else if(a==='sigclr'){S.signed=false;S.sigImg=null;view()}
 else if(a==='card'){modal(`<h5>카드 결제 (데모)</h5><p class="sub" style="font-size:14px">실제 결제는 일어나지 않습니다. 인쇄 샘플 비용 ${won(FEE_SAMPLE+(S.art==='yes'?FEE_ART:0))}원</p><div class="bt"><button type="button" class="btn" data-act="close">취소</button><button type="button" class="btn p" data-act="paid">결제 완료 처리</button></div>`)}
 else if(a==='paid'){S.cardPaid=true;closeM();view();toast('인쇄 샘플 비용이 결제되었습니다.')}
});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeM()});
demo.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='qty')S.qty=+t.value;
 else if(['f1','f2','agree','bank'].includes(t.id))S[t.id]=t.checked;
 else if(t.id==='sigf'&&t.files[0]){const fr=new FileReader();fr.onload=()=>{S.signed=true;S.sigImg=fr.result;view();toast('서명 파일이 업로드되었습니다.')};fr.readAsDataURL(t.files[0]);return}
 else return;
 bar();
});
demo.addEventListener('input',e=>{const k=e.target.dataset.co;if(k){S.co[k]=e.target.value.trim();bar()}});
$('#next').addEventListener('click',()=>{
 if(!canNext()){S.tried=true;view();toast(S.pg===7?'필수 항목을 확인해주세요.':S.pg===8?'결제 단계를 완료해주세요.':'필수 항목을 선택해주세요.');return}
 S.tried=false;if(S.pg===6)S.fees=true;
 if(S.pg===8)toast('주문이 완료되었습니다.');
 S.pg++;view();demo.scrollIntoView({behavior:'smooth',block:'start'});
});
$('#prev').addEventListener('click',()=>{if(S.pg>0){S.tried=false;S.pg--;view()}});
$('#estTg').addEventListener('click',e=>{const on=$('#est').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',on);e.currentTarget.textContent='견적내역 '+(on?'▾':'▴')});
init();view();


renderCards('all');route();
}
