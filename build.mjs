import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('dist');
const ORIGIN = 'https://max-inn.com';
const NAVER_SITE_VERIFICATION = 'c079af80a634de91155692a8906f2990fe6e1883';
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxjTzn-IRjeudomHwEOL-20MuwyNwsHAlGguMWTHpKx5XiITx-itA4R6y7ol_ABr3vG/exec';
const SITE_NAME = '김순철 박사 제조혁신·경영진단 컨설팅';

const categories = [
  {
    slug: 'smart-factory', title: '스마트공장·제조혁신', short: '현장 문제와 제조데이터를 연결해 실행 가능한 고도화 과제를 설계함',
    summary: '스마트공장 구축이나 고도화를 검토하는 제조기업을 대상으로 공정, 데이터, 시스템, 운영지표를 함께 진단함. 현장에 필요한 기능과 단계별 추진 로드맵을 먼저 정의함.',
    forWho: ['생산실적과 품질정보가 수기·엑셀로 흩어져 있는 기업', 'MES·스마트공장 도입 전 요구사항을 정리해야 하는 기업', '구축 시스템을 현장 업무와 KPI에 연결하려는 기업'],
    topics: ['스마트공장 수준진단 및 고도화 로드맵', '공정흐름·작업분석 및 생산성 개선', 'MES 도입 기획 및 ERP-MES 연계', '생산·품질 KPI와 대시보드 설계', '설비·IoT 데이터 수집 및 활용', '자동화·비전검사 적용성 검토'],
    outputs: ['현행 공정·데이터 진단표', '우선 구축기능과 요구사항 목록', '단계별 추진 로드맵 및 KPI 초안'],
    faqs: [['스마트공장 시스템을 이미 보유해도 진단이 가능한가요?', '가능함. 보유 시스템의 사용 범위, 현장 입력 흐름, 데이터 활용 수준을 확인하고 개선 우선순위를 정리함.'], ['MES를 바로 도입해야 하나요?', '먼저 공정과 데이터 요구사항을 정리하는 방식임. 구축 여부와 범위는 현장 여건과 투자 타당성을 검토한 뒤 판단함.']]
  },
  {
    slug: 'esg-carbon', title: 'ESG·탄소중립·공급망', short: '고객사 ESG 요구와 환경·에너지 데이터를 제조 현장의 관리과제로 전환함',
    summary: 'ESG 평가 대응을 문서 작성에만 한정하지 않고, 기업 현황과 고객사 요구를 확인해 환경·에너지·탄소·공급망 과제를 실행 로드맵으로 정리함.',
    forWho: ['고객사로부터 ESG 자료와 개선계획을 요청받은 협력사', '에너지·온실가스 데이터를 체계적으로 관리하려는 제조기업', 'CBAM·PCF·공급망 실사 준비 범위를 파악하려는 기업'],
    topics: ['제조기업 ESG 현황진단 및 실행 로드맵', '에너지 사용량·온실가스 데이터 관리체계', 'CBAM·PCF 대응을 위한 제품·공정 데이터 준비', '공급망 ESG 평가항목 및 증빙자료 정리', 'EcoVadis 등 고객사 요구 대응 과제 검토', '탄소중립·에너지 절감 개선과제 발굴'],
    outputs: ['ESG 현황·요구사항 매핑표', '환경·에너지 데이터 수집 항목', '우선 개선과제·담당·일정 로드맵'],
    faqs: [['ESG 보고서를 작성하지 않아도 상담할 수 있나요?', '가능함. 현재 고객사 요청, 보유 자료, 운영 체계를 확인한 뒤 필요한 대응 수준과 준비 순서를 정리함.'], ['CBAM 산정 결과까지 확정해 주나요?', '실제 산정 가능 범위는 제품 분류, 공급망 자료, 에너지·공정 데이터와 적용 기준 확인이 필요함. 먼저 데이터 준비 상태와 산정 절차를 진단함.']]
  },
  {
    slug: 'iso45001-safety', title: '안전보건·ISO 45001', short: '위험성평가와 안전보건 운영을 현장 실행 및 성과관리로 연결함',
    summary: '제조 현장의 유해·위험요인과 안전보건 운영자료를 확인해 위험성평가, 목표·지표, 내부심사, 경영검토의 연계 방향을 수립함.',
    forWho: ['위험성평가와 개선조치 이력을 체계화하려는 기업', 'ISO 45001 신규 구축 또는 운영 개선을 준비하는 기업', '현장 점검 결과를 경영층 의사결정과 연결하려는 기업'],
    topics: ['위험성평가 체계 및 개선조치 관리', 'ISO 45001 구축·운영 프로세스', '안전보건 목표·KPI 수립', '내부심사와 경영검토 준비', '작업장 안전 개선과 증빙 관리', '교육·점검·조치 이력의 관리체계'],
    outputs: ['안전보건 현황 및 갭 진단', '위험성평가·개선조치 관리방향', '목표·지표 및 운영 점검 일정'],
    faqs: [['인증 취득을 보장하나요?', '인증 결과는 심사기관의 심사와 기업의 운영 수준에 따라 결정됨. 컨설팅은 요구사항 이해, 체계 구축·운영 준비와 개선을 지원함.'], ['위험성평가 자료가 미흡해도 시작할 수 있나요?', '가능함. 현장 공정과 작업을 기준으로 현재 자료와 실행 수준을 확인하고 보완 순서를 정리함.']]
  },
  {
    slug: 'business-analysis', title: '경영분석·성과전략', short: '재무자료와 현장 운영지표를 함께 읽어 개선 우선순위와 실행계획을 제안함',
    summary: '재무제표, 원가·손익 자료, 생산·품질 지표를 함께 살펴 경영상태와 개선 과제를 정리함. 단일 수치로 결론을 내리기보다 자료의 기간, 비교 기준, 현장 맥락을 확인함.',
    forWho: ['최근 매출·이익·현금흐름의 변화를 설명해야 하는 기업', '원가·수익성 개선과 운영 KPI를 정비하려는 기업', '경영진단 결과를 사업계획과 실행과제로 전환하려는 기업'],
    topics: ['재무제표 기반 경영진단', '수익성·유동성·부채 구조 분석', '원가·손익 및 제품별 수익성 진단', '경영실적 이상징후와 변동요인 분석', '부서·공정 KPI와 목표관리', '개선전략 및 실행계획 수립'],
    outputs: ['경영지표 분석표와 주요 해석', '핵심 이슈·원인 가설·추가 확인자료', '우선 개선과제와 KPI 실행안'],
    faqs: [['재무자료가 일부만 있어도 분석할 수 있나요?', '가능 범위는 자료의 기간과 세부 수준에 따라 달라짐. 확보된 자료와 빠진 자료를 구분하고 해석의 한계를 함께 표시함.'], ['매출이 줄어든 원인도 확인할 수 있나요?', '매출·제품·고객·원가·생산 자료를 함께 비교해 설명 가능한 요인과 추가 확인이 필요한 가설을 구분함.']]
  },
  {
    slug: 'erp-mes-wms', title: 'ERP·MES·WMS·물류', short: '수주부터 생산·재고·출하까지 데이터 흐름과 기준정보를 정리함',
    summary: '시스템 도입이나 개선 전에 업무 흐름, 기준정보, 데이터 입력 지점, 사용자 역할을 정리함. ERP·MES·WMS의 기능 중복과 연계 요구사항을 현장 운영 관점에서 검토함.',
    forWho: ['재고·생산·출하 정보가 여러 파일과 시스템에 나뉜 기업', 'LOT·바코드·QR 추적성을 강화하려는 기업', 'ERP·MES·WMS 교체 또는 연계를 검토하는 기업'],
    topics: ['ERP·MES·WMS 현황진단 및 요구사항 정의', '수주-입고-생산-검사-재고-출하 프로세스', '품목·BOM·공정·거래처 기준정보 관리', 'LOT·바코드·QR 이력추적', 'WMS·FEFO·재고 운영체계', '현장 데이터와 시스템 연계 로드맵'],
    outputs: ['업무·데이터 흐름도', '기준정보 및 추적관리 항목', '시스템 요구사항·단계별 도입계획'],
    faqs: [['시스템 선정 전에 컨설팅을 받을 수 있나요?', '권장되는 접근임. 업무와 데이터 요구사항을 먼저 정리하면 솔루션 비교와 구축 범위 논의가 구체화됨.'], ['바코드 없이도 재고 흐름을 개선할 수 있나요?', '현행 입출고 방식과 품목 특성에 따라 단계적 개선이 가능함. 바코드 도입 전 기준정보와 업무 책임을 함께 확인함.']]
  },
  {
    slug: 'ai-training', title: 'AI·업무자동화·현장훈련', short: 'AI와 디지털 도구를 실제 제조·관리 업무의 작은 개선과제로 연결함',
    summary: '제조기업의 반복 업무와 데이터 활용 과제를 발굴하고, AI·업무자동화·PBL·S-OJT를 활용해 현장 적용을 위한 실습과 훈련 로드맵을 설계함.',
    forWho: ['AI를 도입하고 싶지만 현업 과제를 정하지 못한 기업', '수기 업무와 보고서 작성 시간을 줄이고 싶은 조직', '현장 직무훈련을 업무개선 프로젝트와 연결하려는 기업'],
    topics: ['제조기업 AI 활용과제 발굴', '업무자동화·바이브코딩 기초 실습', 'AI+PBL 기반 문제해결 교육', 'S-OJT 직무별 훈련로드맵', '작업표준·매뉴얼·교육자료 디지털화', '제조데이터 활용 PoC 기획'],
    outputs: ['AI·자동화 후보과제 및 우선순위', '실습 시나리오와 과제정의서', '직무별 훈련·현장 적용 계획'],
    faqs: [['코딩 경험이 없는 직원도 참여할 수 있나요?', '업무 문제와 사용 데이터를 설명하는 것부터 시작할 수 있도록 난이도와 실습 범위를 조정함.'], ['AI 도구를 도입해 주는 서비스인가요?', '현재 안내는 활용과제 발굴, 교육·훈련, PoC 기획 중심임. 실제 시스템 구축이나 도구 구독은 별도 범위 확인이 필요함.']]
  },
  {
    slug: 'government-programs', title: '정부지원사업 연계', short: '기업의 준비 수준과 개선과제를 바탕으로 후속 지원사업 검토자료를 정리함',
    summary: '지원사업 이름부터 찾기보다 기업의 문제, 데이터, 투자계획, 담당인력, 수행역량을 먼저 확인함. 사업 공고와 자격요건은 해당 연도 공식 공고로 별도 검증함.',
    forWho: ['스마트공장·에너지·데이터·인력양성 사업을 검토하는 기업', '사업 신청 전 과제 범위와 증빙자료를 정리하려는 기업', '컨설팅 결과를 후속 투자·지원사업 계획과 연결하려는 기업'],
    topics: ['기업 현황과 지원 필요성 진단', '스마트공장·제조혁신 과제 정리', '에너지·탄소·데이터 과제 검토', '인력양성·현장훈련 과제 검토', '사업 신청 전 요구자료 점검', '사업 공고·자격·일정 확인 체크리스트'],
    outputs: ['지원 필요성 및 과제정의 초안', '사업 준비자료 체크리스트', '공식 공고 확인 및 추진 일정표'],
    faqs: [['지원사업 선정 가능성을 보장하나요?', '선정 여부는 공고 요건과 평가 결과에 따라 달라짐. 신청 요건과 준비 수준을 확인하고 자료 정리를 지원함.'], ['어떤 지원사업이 현재 신청 가능한가요?', '모집 여부와 자격은 시점별 공식 공고 확인이 필요함. 상담 시 최신 공고 링크와 기업 상황을 함께 대조하는 방식임.']]
  }
];

const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slugUrl = slug => `${ORIGIN}/consulting/${slug}/`;
function baseHead(title, desc, canonical, image=`${ORIGIN}/assets/carbon-neutral-village.png`) {
  return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0b332c"><meta name="naver-site-verification" content="${NAVER_SITE_VERIFICATION}"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${esc(canonical)}"><meta property="og:type" content="website"><meta property="og:locale" content="ko_KR"><meta property="og:site_name" content="${esc(SITE_NAME)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${esc(image)}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/styles.css"><script defer src="/assets/main.js"></script>`;
}
const nav = `<a class="skip-link" href="#main">본문 바로가기</a><header class="site-header"><div class="container header-inner"><a class="brand" href="/" aria-label="김순철 박사 제조혁신 컨설팅 홈"><span class="brand-mark">K</span><span>김순철 박사 <small>제조혁신·경영진단 컨설팅</small></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="main-nav">메뉴</button><nav id="main-nav" class="main-nav" aria-label="주요 메뉴"><a href="/consulting/">컨설팅 분야</a><a href="/cases/">수행사례</a><a href="/insights/">실무자료</a><a href="/about/">컨설턴트 소개</a><a class="nav-cta" href="/contact/">상담 신청</a></nav></div></header>`;
const emailLink = '<a href="mailto:ksc7975@naver.com">ksc7975@naver.com</a>';
const phoneLink = '<a href="tel:+821042163143">+82 10-4216-3143</a>';
const officialBlogs = [
  {name:'네이버 제조AI 블로그',label:'제조 AI · 스마트공장',url:'https://blog.naver.com/ksc7975',brand:'NAVER'},
  {name:'티스토리 IT·AI 블로그',label:'IT · AI 도구 · 자동화',url:'https://insight231688.tistory.com/',brand:'TISTORY'},
  {name:'구글 블로거',label:'안전 · 제조 · ESG 아카이브',url:'https://safety-ready-note.blogspot.com',brand:'BLOGGER'}
];
const externalAttrs = 'target="_blank" rel="noopener noreferrer"';
const officialBlogBadges = officialBlogs.map(blog=>`<a class="official-blog-badge" href="${blog.url}" ${externalAttrs}><span class="blog-brand">${blog.brand}</span><span class="blog-badge-copy"><strong>${blog.name}</strong><small>${blog.label}</small></span><span class="blog-badge-cta">블로그 바로가기</span></a>`).join('');
const officialBlogSection = `<section class="section section-soft official-blog-section"><div class="container"><div class="section-heading"><div><p class="eyebrow">OFFICIAL BLOGS</p><h2>공식 블로그에서 심층 칼럼 보기</h2></div><p class="section-note">제조AI·스마트공장부터 IT·AI 도구와 안전·ESG까지 전문 주제를 이어서 확인할 수 있음</p></div><div class="official-blog-grid">${officialBlogBadges}</div></div></section>`;
const footer = `<footer class="site-footer"><div class="container footer-grid"><div><a class="brand footer-brand" href="/"><span class="brand-mark">K</span><span>김순철 박사 <small>제조혁신·경영진단 컨설팅</small></span></a><p>제조 현장의 데이터와 경영실적을 연결해 실행 가능한 개선과제를 설계함</p></div><div><strong>컨설팅 분야</strong><a href="/consulting/smart-factory/">스마트공장·제조혁신</a><a href="/consulting/esg-carbon/">ESG·탄소중립</a><a href="/consulting/iso45001-safety/">안전보건·ISO 45001</a></div><div><strong>정보</strong><a href="/about/">컨설턴트 소개</a><a href="/cases/">수행사례</a><a href="/insights/">실무자료</a><a href="/contact/">상담 신청</a></div><div><strong>공식 블로그</strong>${officialBlogs.map(blog=>`<a class="footer-blog-link" href="${blog.url}" ${externalAttrs}>${blog.name}</a>`).join('')}</div><div><strong>연락처</strong>${emailLink}${phoneLink}</div></div><div class="container footer-bottom"><span>© 김순철 박사 제조혁신·경영진단 컨설팅</span><a href="/privacy/">개인정보 처리 안내</a></div></footer>`;
function page({title,desc,canonical,body,extra='',schema='',scripts=''}) { return `<!doctype html><html lang="ko"><head>${baseHead(title,desc,canonical)}${extra}${schema}</head><body>${nav}<main id="main">${body}</main>${footer}${scripts}</body></html>`; }

fs.rmSync(ROOT, {recursive:true,force:true});
fs.mkdirSync(path.join(ROOT,'assets'),{recursive:true});
fs.copyFileSync(path.resolve('assets/carbon-neutral-village.png'),path.join(ROOT,'assets/carbon-neutral-village.png'));
fs.copyFileSync(path.resolve('assets/favicon.svg'),path.join(ROOT,'assets/favicon.svg'));
fs.copyFileSync(path.resolve('assets/styles.css'),path.join(ROOT,'assets/styles.css'));
fs.copyFileSync(path.resolve('assets/main.js'),path.join(ROOT,'assets/main.js'));
fs.copyFileSync(path.resolve('assets/contact.js'),path.join(ROOT,'assets/contact.js'));

const personSchema = `<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Person","name":"김순철","honorificSuffix":"박사","jobTitle":"제조혁신·경영진단 컨설턴트","description":"AI 스마트팩토리 융합공학박사. 중소기업의 스마트공장, 제조데이터, ESG·에너지, ISO 45001, ERP·MES·WMS, 공정개선 및 경영분석 분야 컨설팅을 수행함.","knowsAbout":["스마트공장","제조데이터","ESG 경영","탄소중립","ISO 45001","ERP","MES","WMS","경영분석","공정개선"],"sameAs":["https://blog.naver.com/ksc7975","https://insight231688.tistory.com/","https://safety-ready-note.blogspot.com"]})}</script>`;

const categoryCards = categories.map((c,i)=>`<a class="service-card" href="/consulting/${c.slug}/"><span class="service-index">0${i+1}</span><h3>${esc(c.title)}</h3><p>${esc(c.short)}</p><span class="card-link">상세 분야 보기</span></a>`).join('');
const homeBody = `<section class="hero"><div class="hero-image" role="img" aria-label="태양광 패널을 설치한 공장과 마을 주민이 나무를 심으며 탄소중립을 실천하는 모습"></div><div class="container hero-content"><p class="eyebrow">MANUFACTURING · DATA · ESG</p><h1>제조 현장의 문제를<br><em>데이터와 실행계획</em>으로 풀어갑니다</h1><p class="hero-lead">스마트공장·제조데이터·ESG·안전보건·경영분석을 기업 현장에 맞는 개선과제로 연결함</p><div class="hero-actions"><a class="button button-primary" href="/consulting/">컨설팅 분야 살펴보기</a><a class="button button-outline" href="/contact/">상담 요청하기</a></div><div class="hero-proof"><span>AI 스마트팩토리 융합공학박사</span><span>중소 제조기업 현장 중심</span><span>진단부터 실행 로드맵까지</span></div></div></section>
<section class="section section-intro"><div class="container two-col"><div><p class="eyebrow">WHO I WORK WITH</p><h2>기업마다 다른 현장 문제,<br>우선순위부터 함께 정리함</h2></div><div><p class="lead">고객사 요구, 생산·품질 데이터, 에너지·탄소, 안전보건, 경영실적을 따로 보지 않고 하나의 운영 흐름에서 살펴봄.</p><p>현재 수준을 확인하고, 먼저 해결할 문제와 필요한 데이터, 담당자, 실행 순서를 정리해 기업이 실제로 움직일 수 있는 계획으로 연결함.</p></div></div></section>
<section class="section section-dark" id="consulting"><div class="container"><div class="section-heading"><div><p class="eyebrow">CONSULTING CATEGORIES</p><h2>필요한 컨설팅 분야를 선택하세요</h2></div><a class="text-link light" href="/consulting/">전체 분야 보기</a></div><div class="service-grid">${categoryCards}</div></div></section>
<section class="section"><div class="container"><div class="section-heading"><div><p class="eyebrow">HOW WE WORK</p><h2>진단에서 실행 점검까지</h2></div><p class="section-note">기업의 상황과 자료 수준에 따라 범위와 단계는 조정함</p></div><div class="steps"><article><b>01</b><h3>사전 상담</h3><p>기업의 현안과 고객사 요구, 목표를 확인함</p></article><article><b>02</b><h3>현장·자료 진단</h3><p>공정·데이터·시스템·경영지표를 살펴봄</p></article><article><b>03</b><h3>우선과제 선정</h3><p>효과, 실행 가능성, 준비 수준을 기준으로 정리함</p></article><article><b>04</b><h3>로드맵·지표 수립</h3><p>과제, 담당, 일정, KPI, 증빙을 연결함</p></article><article><b>05</b><h3>후속 점검</h3><p>실행 진행상황과 보완 필요사항을 확인함</p></article></div></div></section>
<section class="section section-soft"><div class="container two-col"><div><p class="eyebrow">DELIVERABLES</p><h2>컨설팅 결과를<br>바로 활용할 수 있게</h2><p>기업의 기존 자료와 실제 확인 내용을 토대로 필요한 산출물을 구성함.</p></div><div class="deliverable-list"><div><b>현황 진단</b><span>업무·공정·데이터·시스템 점검</span></div><div><b>개선 로드맵</b><span>우선과제·담당·일정·투자 검토</span></div><div><b>성과관리</b><span>KPI 정의와 데이터 수집 기준</span></div><div><b>실행 증빙</b><span>체크리스트·회의자료·관리서식</span></div></div></div></section>
<section class="section"><div class="container"><div class="section-heading"><div><p class="eyebrow">FIELD NOTES</p><h2>현장에서 자주 다루는 질문</h2></div><a class="text-link" href="/insights/">실무자료 보기</a></div><div class="insight-grid"><a href="/insights/#smart-factory"><span>스마트공장</span><h3>MES 도입 전에 현장과 데이터에서 먼저 확인할 것</h3><p>시스템 선정 전 공정·입력·기준정보를 정리하는 접근</p></a><a href="/insights/#esg"><span>ESG·탄소</span><h3>고객사 ESG 요청에 제조기업이 준비할 자료</h3><p>요구항목을 담당자와 증빙자료에 연결하는 방법</p></a><a href="/insights/#management"><span>경영분석</span><h3>재무지표와 생산지표를 함께 읽는 이유</h3><p>경영실적 변화의 원인을 확인하는 분석 순서</p></a></div></div></section>
${officialBlogSection}
<section class="cta-band"><div class="container cta-inner"><div><p class="eyebrow">START WITH A CONVERSATION</p><h2>어떤 과제부터 시작할지<br>함께 정리해보세요</h2><p>현재 고민과 보유 자료를 알려주시면 필요한 진단 범위부터 검토함</p></div><a class="button button-light" href="/contact/">상담 요청하기</a></div></section>
<section class="section faq-section"><div class="container faq-layout"><div><p class="eyebrow">FAQ</p><h2>자주 묻는 질문</h2><p>상담 전 준비사항과 진행 범위를 안내함</p></div><div class="faq-list"><details><summary>소규모 제조기업도 컨설팅을 받을 수 있나요?</summary><p>가능함. 기업의 인력·시스템·자료 수준에 맞춰 필요한 과제와 단계를 조정함.</p></details><details><summary>자료가 충분하지 않아도 시작할 수 있나요?</summary><p>가능함. 보유 자료와 미확보 자료를 구분하고, 진단에 필요한 데이터부터 정리함.</p></details><details><summary>정부지원사업 신청이나 선정도 보장되나요?</summary><p>선정 여부는 공고 요건과 평가 결과에 따라 달라짐. 기업 현황과 공고를 대조해 준비자료와 과제정리를 지원함.</p></details></div></div></section>`;
fs.writeFileSync(path.join(ROOT,'index.html'),page({title:`${SITE_NAME} | 스마트공장·ESG·경영진단`,desc:'중소 제조기업의 스마트공장, 제조데이터, ESG·탄소중립, ISO 45001, ERP·MES·WMS, 경영분석 컨설팅. 현장 진단부터 실행 로드맵과 KPI까지 연결함.',canonical:`${ORIGIN}/`,body:homeBody,schema:personSchema}));

for (const c of categories) {
  const dir=path.join(ROOT,'consulting',c.slug); fs.mkdirSync(dir,{recursive:true});
  const items=c.topics.map(x=>`<li>${esc(x)}</li>`).join('');
  const who=c.forWho.map(x=>`<li>${esc(x)}</li>`).join('');
  const outs=c.outputs.map(x=>`<li>${esc(x)}</li>`).join('');
  const faqs=c.faqs.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  const body=`<section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="/">홈</a><span>›</span><a href="/consulting/">컨설팅 분야</a><span>›</span><span>${esc(c.title)}</span></div><p class="eyebrow">CONSULTING</p><h1>${esc(c.title)}</h1><p class="page-lead">${esc(c.short)}</p><a class="button button-primary" href="/contact/?topic=${encodeURIComponent(c.title)}">이 분야 상담 요청</a></div></section><section class="section"><div class="container content-narrow"><h2>${esc(c.title)} 컨설팅이란?</h2><p class="lead">${esc(c.summary)}</p><p>상담에서는 기업의 현재 운영방식과 해결하려는 문제를 먼저 확인함. 필요한 자료와 현장 확인 범위를 정한 뒤, 실행 가능성과 우선순위를 고려해 과제를 구체화함.</p></div></section><section class="section section-soft"><div class="container two-col"><div><p class="eyebrow">WHO IT'S FOR</p><h2>이런 기업에 적합함</h2></div><ul class="check-list">${who}</ul></div></section><section class="section"><div class="container"><p class="eyebrow">SCOPE</p><h2>주요 컨설팅 주제</h2><ul class="topic-grid">${items}</ul></div></section><section class="section section-dark"><div class="container two-col"><div><p class="eyebrow">OUTPUTS</p><h2>주요 산출물</h2></div><ul class="check-list light-list">${outs}</ul></div></section><section class="section"><div class="container faq-layout"><div><p class="eyebrow">FAQ</p><h2>${esc(c.title)} FAQ</h2></div><div class="faq-list">${faqs}</div></div></section><section class="cta-band"><div class="container cta-inner"><div><p class="eyebrow">NEXT STEP</p><h2>현재 상황과 필요한 과제를<br>먼저 확인해보세요</h2><p>${esc(c.title)} 관련 상담 요청을 남길 수 있음</p></div><a class="button button-light" href="/contact/?topic=${encodeURIComponent(c.title)}">상담 요청하기</a></div></section>`;
  const faqSchema=`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Service","name":c.title,"description":c.summary,"provider":{"@type":"Person","name":"김순철","honorificSuffix":"박사"},"areaServed":{"@type":"Country","name":"대한민국"}})}</script>`;
  fs.writeFileSync(path.join(dir,'index.html'),page({title:`${c.title} 컨설팅 | ${SITE_NAME}`,desc:c.summary,canonical:slugUrl(c.slug),body,schema:`${personSchema}${faqSchema}`}));
}

const consultingBody=`<section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="/">홈</a><span>›</span><span>컨설팅 분야</span></div><p class="eyebrow">CONSULTING</p><h1>제조기업의 핵심 과제를<br>분야별로 진단하고 연결함</h1><p class="page-lead">현장 문제와 경영 목표에 맞춰 필요한 컨설팅 범위를 살펴보세요.</p></div></section><section class="section"><div class="container"><div class="service-grid service-grid-light">${categoryCards}</div></div></section><section class="section section-soft"><div class="container content-narrow"><h2>한 분야의 진단을 실행 로드맵으로 연결</h2><p>스마트공장과 제조데이터, ESG·탄소, 안전보건, 경영성과는 현장에서 서로 영향을 주는 경우가 많음. 필요하면 여러 분야의 진단 결과를 통합해 우선순위와 실행 순서를 정리함.</p><a class="button button-primary" href="/contact/">우리 기업에 맞는 분야 문의</a></div></section>`;
fs.mkdirSync(path.join(ROOT,'consulting'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'consulting','index.html'),page({title:`컨설팅 분야 | ${SITE_NAME}`,desc:'스마트공장·제조혁신, ESG·탄소중립, 안전보건·ISO 45001, 경영분석, ERP·MES·WMS, AI·현장훈련 컨설팅 분야 안내.',canonical:`${ORIGIN}/consulting/`,body:consultingBody,schema:personSchema}));

const aboutBody=`<section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="/">홈</a><span>›</span><span>컨설턴트 소개</span></div><p class="eyebrow">ABOUT THE CONSULTANT</p><h1>제조 현장을 이해하고<br>데이터로 개선을 설계함</h1><p class="page-lead">김순철 박사 · AI 스마트팩토리 융합공학박사</p></div></section><section class="section"><div class="container two-col"><div><p class="eyebrow">PROFILE</p><h2>현장과 경영을<br>함께 보는 컨설팅</h2></div><div><p class="lead">중소기업의 제조혁신과 경영진단을 중심으로 스마트공장, 제조데이터, ESG·에너지, 안전보건, ERP·MES·WMS, 공정개선 및 AI 활용 과제를 다룸.</p><p>컨설팅은 기업의 실제 자료와 현장 확인 내용을 바탕으로 진행함. 확인된 사실과 추가 검토가 필요한 사항을 구분해 실행 가능한 개선방향을 제안함.</p></div></div></section><section class="section section-soft"><div class="container"><p class="eyebrow">AREAS OF PRACTICE</p><h2>주요 전문 분야</h2><div class="chips">${['스마트공장 고도화','제조데이터·KPI','ESG·탄소중립','CBAM·PCF 준비','ISO 45001·위험성평가','ERP·MES·WMS','경영실적 분석','AI+PBL·S-OJT'].map(x=>`<span>${x}</span>`).join('')}</div><p class="muted profile-note">상세 수행이력·자격·사례는 확인 가능한 자료를 반영해 업데이트 예정임</p></div></section><section class="cta-band"><div class="container cta-inner"><div><p class="eyebrow">CONTACT</p><h2>기업 상황에 맞는<br>진단 범위를 문의하세요</h2></div><a class="button button-light" href="/contact/">상담 요청하기</a></div></section>`;
fs.mkdirSync(path.join(ROOT,'about'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'about','index.html'),page({title:`컨설턴트 소개 | ${SITE_NAME}`,desc:'AI 스마트팩토리 융합공학박사 김순철의 제조혁신·경영진단 컨설팅 분야와 접근 방법을 안내함.',canonical:`${ORIGIN}/about/`,body:aboutBody,schema:personSchema}));

const casesBody=`<section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="/">홈</a><span>›</span><span>수행사례</span></div><p class="eyebrow">CASE STUDIES</p><h1>현장 과제와 실행 결과를<br>근거 중심으로 소개함</h1><p class="page-lead">기업명과 성과는 공개 동의 및 확인 자료가 확보된 사례에 한해 게시함.</p></div></section><section class="section"><div class="container"><div class="notice-card"><span class="eyebrow">CASE LIBRARY</span><h2>사례 공개 준비 중</h2><p>현재는 고객사 동의와 공개 가능한 증빙자료를 확인한 뒤 사례를 등록할 수 있도록 구조를 마련해 둠. 실제 확인 전의 기업명·성과·인증은 게시하지 않음.</p><ul class="check-list"><li>업종 및 기업 상황</li><li>진단 전 주요 과제</li><li>수행 활동과 산출물</li><li>확인 가능한 결과와 산출 기준</li></ul></div></div></section><section class="cta-band"><div class="container cta-inner"><div><p class="eyebrow">DISCUSS YOUR CASE</p><h2>유사한 현장 과제가 있는지<br>상담에서 확인하세요</h2></div><a class="button button-light" href="/contact/">상담 요청하기</a></div></section>`;
fs.mkdirSync(path.join(ROOT,'cases'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'cases','index.html'),page({title:`수행사례 | ${SITE_NAME}`,desc:'제조기업 컨설팅 수행사례와 현장 개선과제를 근거 중심으로 소개하는 영역임.',canonical:`${ORIGIN}/cases/`,body:casesBody}));

const insights = [
 ['smart-factory','스마트공장·MES','MES 도입 전 현장과 데이터에서 먼저 확인할 항목','공정 흐름, 생산실적 입력, 품목·공정 기준정보, 품질 데이터, 현장 사용자 역할을 먼저 점검하면 시스템 요구사항을 구체화하는 데 도움이 됨.'],
 ['ai-manufacturing','스마트공장·제조AI','스마트공장·AI비전·AI-SPC 심층 가이드','중소 제조기업의 스마트공장 지원사업 준비부터 AI 비전검사와 통계적 공정관리까지 실제 적용 순서를 살펴봄.'],
 ['esg','ESG·탄소','고객사 ESG 요청에 제조기업이 준비할 자료','요청기관과 제출기한, 평가항목, 증빙형식을 표로 정리하고 환경·에너지·안전·공급망 자료의 담당자와 갱신 주기를 지정하는 방식이 실무 출발점임.'],
 ['management','경영분석','재무지표와 생산지표를 함께 읽는 이유','매출과 영업이익 변화만으로 원인을 단정하기 어려움. 제품 구성, 원가, 가동률, 불량, 재고와 현금흐름을 같은 기간 기준으로 비교해 원인 후보를 좁혀야 함.'],
 ['safety','안전보건','위험성평가 결과를 개선조치 관리로 연결하는 방법','위험요인별 조치 책임자, 완료기한, 조치 후 확인방법을 기록하면 위험성평가와 현장 개선 이력을 연계하기 쉬움. 실제 법적 요구사항은 적용 시점의 공식 기준을 확인해야 함.'],
 ['data','제조데이터','KPI 대시보드 전에 데이터 정의가 필요한 이유','지표명, 산식, 데이터 원천, 집계주기, 담당자를 먼저 합의해야 같은 KPI를 부서마다 다르게 해석하는 문제를 줄일 수 있음.']
];
const deepLinks = {
  'smart-factory': [
    {label:'MES 도입 비용·구축 기간 총정리',url:'https://blog.naver.com/ksc7975/224528450012'}
  ],
  'ai-manufacturing': [
    {label:'2027 스마트공장 지원사업 신청방법',url:'https://blog.naver.com/ksc7975/224526981164'},
    {label:'AI-SPC 품질혁신 실무 가이드',url:'https://blog.naver.com/ksc7975/224525625633'},
    {label:'제조 AI·AI 비전검사 도입 가이드',url:'https://blog.naver.com/ksc7975/224525381948'}
  ]
};
const insightCards=insights.map(([id,cat,title,desc])=>`<article id="${id}" class="insight-article"><span>${cat}</span><h2>${title}</h2><p>${desc}</p><p class="muted">실무 안내 · 김순철 박사</p>${(deepLinks[id]||[]).map(link=>`<a class="deep-link" href="${link.url}" ${externalAttrs}>심층 칼럼 읽기 → <span>${link.label}</span></a>`).join('')}</article>`).join('');
const naverArticles = [
  ['공장관리','2027 산업안전보건법 개정 총정리 | 공장 법정의무교육·작업환경측정 체크리스트','https://blog.naver.com/ksc7975/224540828203'],
  ['10분경영','2027 스마트공장(1/6 마감)·AI 바우처 지원금액 총정리 & 사업계획서 PSST 체크리스트','https://blog.naver.com/ksc7975/224540112476'],
  ['생산혁신','스마트공장 공급기업 선정 실패 원인과 3사 비교·TCO 체크리스트 7항목','https://blog.naver.com/ksc7975/224540088507'],
  ['품질혁신','2027 품질경영기사 시험일정 총정리 | 응시자격·합격률·필기 실기 공부법','https://blog.naver.com/ksc7975/224539717849'],
  ['AI 경영','제조 AI 예지보전 도입 실패 원인과 데이터 정비 3원칙 총정리','https://blog.naver.com/ksc7975/224538971564'],
  ['AI 경영','중소기업 AI 교육 지원금 2027 신청방법 | 사업주훈련·AI훈련코치 총정리','https://blog.naver.com/ksc7975/224537173022'],
  ['공장관리','중소기업 탄소중립 설비투자 지원사업 신청방법과 자부담·체크리스트','https://blog.naver.com/ksc7975/224535801798'],
  ['생산혁신','경기TP 제조로봇 도입지원사업 총정리 | 2027 공고·고도화 현장평가 팁','https://blog.naver.com/ksc7975/224535152067'],
  ['품질혁신','KS 인증 비용과 절차 총정리 | 준비서류·지원금·유효기간 4년 개정','https://blog.naver.com/ksc7975/224534383644'],
  ['생산혁신','2027 중소기업 정책자금 신청방법 총정리 | 1월 접수 일정·금리·한도','https://blog.naver.com/ksc7975/224532915280'],
  ['AI 경영','중소기업 혁신바우처·AI바우처 신청방법과 지원금액·자부담 총정리','https://blog.naver.com/ksc7975/224531822839'],
  ['공장관리','50인 미만 위험성평가 체크리스트와 중대재해처벌법 준비서류 총정리','https://blog.naver.com/ksc7975/224530786044'],
  ['10분경영','ISO 9001·45001 인증 비용과 절차 총정리 | 중소기업 지원금·준비서류','https://blog.naver.com/ksc7975/224529767647'],
  ['생산혁신','MES 도입 비용·구축 기간 총정리 | 중소기업 실패 원인·정부지원 체크리스트','https://blog.naver.com/ksc7975/224528450012'],
  ['10분경영','에코바디스 준비서류 총정리 | EcoVadis 평가항목·메달 기준·점수 올리는 법','https://blog.naver.com/ksc7975/224530114659'],
  ['공장관리','2027 스마트공장 지원사업 신청방법 총정리 | 지원금·자부담 비율·공장관리 준비서류 체크리스트','https://blog.naver.com/ksc7975/224526981164'],
  ['품질혁신','AI-SPC 품질혁신 실무 가이드 | 통계적 공정관리로 제조 불량률 줄이는 법','https://blog.naver.com/ksc7975/224525625633'],
  ['AI 경영','중소 제조기업 제조 AI 도입 가이드 | AI 비전검사와 예지보전, 어디부터 시작할까?','https://blog.naver.com/ksc7975/224525381948']
];
const tistoryArticles = [
  ['업무 자동화','2027 스마트공장 vs AI 바우처 비교: 접수 전 PSST·TCO 체크 5가지','https://insight231688.tistory.com/26'],
  ['AI 도구 비교','구글 워크스페이스 Gemini vs Copilot 10인 팀 도입 비용·ROI 비교','https://insight231688.tistory.com/25'],
  ['IT·테크 트렌드','로컬 LLM VRAM 부족·속도 저하 오류 해결: Ollama·LM Studio 최적화 실측','https://insight231688.tistory.com/24'],
  ['업무 자동화','1원고 멀티채널(OSMU) 자동화 비용 실측: RSS·Make.com·Python 조합 vs 올인원 유료 툴','https://insight231688.tistory.com/23'],
  ['AI 도구 비교','노션 AI vs 옵시디언 vs 원노트 요금제·저장방식 실측 비교 (2027 의사결정 기준)','https://insight231688.tistory.com/22'],
  ['IT·테크 트렌드','Apps Script Gemini API 429 오류 해결법: 무료 한도·지수 백오프 코드·Gmail 배치 제한 실측','https://insight231688.tistory.com/21'],
  ['IT·테크 트렌드','2027년 기업용 AI 에이전트 보안·MCP 권한 관리 체크리스트 (유출·장애 예방 기준)','https://insight231688.tistory.com/20'],
  ['AI 도구 비교','Make.com vs Zapier vs n8n 요금제 실측: 과금 단위 차이와 선택 기준','https://insight231688.tistory.com/19'],
  ['업무 자동화','매트리쿨(Metricool) 무료 플랜 월 20건 한도 실측과 SNS 예약발행 툴 선택 기준','https://insight231688.tistory.com/18'],
  ['업무 자동화','PDF 견적서 엑셀 자동 입력 ROI: AI OCR·Copilot·파이썬 실측 비교','https://insight231688.tistory.com/17'],
  ['AI 도구 비교','Gamma·Canva·Copilot PPT 깨짐·한글 폰트 오류 해결법과 실무 선택 기준','https://insight231688.tistory.com/16'],
  ['업무 자동화','구글 시트 Gemini API 업무 자동화 구축기: Apps Script 실전 세팅','https://insight231688.tistory.com/15'],
  ['AI 도구 비교','AI 회의록 요약 툴 선택 기준: 클로바노트·다글로·노션 AI 실무 비교','https://insight231688.tistory.com/14'],
  ['IT·테크 트렌드','AI API 비용 절감 ROI 분석: LLM 라우팅·SLM 분업 도입 전후','https://insight231688.tistory.com/13'],
  ['IT·테크 트렌드','AI 사내 데이터 유출 방지, 학습 차단 설정의 함정과 해결법','https://insight231688.tistory.com/12'],
  ['IT·테크 트렌드','MCP 오류 해결: 인증·타임아웃·stdio 크래시 4가지 처방','https://insight231688.tistory.com/11'],
  ['업무 자동화','노트북LM 업무 자동화 실전 구축기: 주간 보고서·문서 요약 10분 세팅','https://insight231688.tistory.com/10'],
  ['AI 도구 비교','2026 AI 코딩 툴 비교: Cursor·Copilot·Windsurf·Claude Code 선택법','https://insight231688.tistory.com/8'],
  ['업무 자동화','MCP 업무 자동화 완벽 가이드 | 2026 AI 에이전트 연결 표준과 실무 도입법','https://insight231688.tistory.com/9'],
  ['AI 도구 비교','2026년 AI 검색엔진 완벽 비교: 퍼플렉시티 vs ChatGPT Search vs 구글 AI 모드 선택 가이드','https://insight231688.tistory.com/7'],
  ['IT·테크 트렌드','AI PC 온디바이스 AI 완벽 가이드 | 40+ TOPS NPU 기준과 인텔·AMD·퀄컴 비교','https://insight231688.tistory.com/6'],
  ['업무 자동화','2026년 업무 자동화 툴 완벽 비교: n8n vs Make vs Zapier, AI 에이전트 시대 실무 선택 가이드','https://insight231688.tistory.com/2'],
  ['AI 도구 비교','2026년 ChatGPT·Claude·Gemini 완벽 비교: 무료 기능 차이부터 요금제·실무 선택 가이드','https://insight231688.tistory.com/1']
];
const archiveCards = articles => articles.map(([category,title,url])=>`<a class="blog-article-card" href="${url}" ${externalAttrs}><span>${category}</span><h4>${title}</h4><b>심층 칼럼 읽기 →</b></a>`).join('');
const archiveSection = `<section class="section section-soft blog-archive-section"><div class="container"><div class="section-heading"><div><p class="eyebrow">TECHNICAL BLOG ARCHIVE</p><h2>공식 기술 블로그 · 심층 칼럼 아카이브</h2></div><p class="section-note">제조현장 적용 사례와 기술 선택 기준을 분야별로 모았음</p></div><div class="blog-archive-group"><h3>제조 AI · 스마트공장 · MES · 품질혁신 <a href="https://blog.naver.com/ksc7975" ${externalAttrs}>네이버 블로그 전체 보기</a></h3><div class="blog-article-grid">${archiveCards(naverArticles)}</div></div><div class="blog-archive-group"><h3>IT · AI 도구 · 업무 자동화 <a href="https://insight231688.tistory.com/" ${externalAttrs}>티스토리 전체 보기</a></h3><div class="blog-article-grid">${archiveCards(tistoryArticles)}</div></div><div class="blog-archive-group blogger-archive"><div><h3>안전 · 제조 · ESG 아카이브</h3><p>안전보건과 제조 현장, ESG 관련 실무 콘텐츠를 구글 블로거에서 확인할 수 있음</p></div><a class="button button-primary" href="https://safety-ready-note.blogspot.com" ${externalAttrs}>구글 블로거 바로가기</a></div></div></section>`;
const insightsBody=`<section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="/">홈</a><span>›</span><span>실무자료</span></div><p class="eyebrow">INSIGHTS</p><h1>제조기업이 바로 참고할<br>진단·데이터 실무자료</h1><p class="page-lead">현장 경험과 공식 기준을 바탕으로 주제를 확인·보완해 나가는 자료 허브임.</p></div></section><section class="section"><div class="container insight-list">${insightCards}</div></section>${archiveSection}<section class="section section-soft"><div class="container content-narrow"><h2>자료 활용 안내</h2><p>이 페이지는 일반적인 실무 방향을 안내함. 지원사업 자격, 법령·인증 기준, 탄소 산정 기준은 기업 업종·제품·시점에 따라 달라질 수 있으므로 최신 공식 원문과 개별 상황을 확인해야 함.</p><a class="button button-primary" href="/contact/">기업 상황 문의하기</a></div></section>`;
fs.mkdirSync(path.join(ROOT,'insights'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'insights','index.html'),page({title:`제조기업 실무자료 | ${SITE_NAME}`,desc:'스마트공장, ESG·탄소, 경영분석, 안전보건, 제조데이터에 관한 중소 제조기업 실무 안내 자료임.',canonical:`${ORIGIN}/insights/`,body:insightsBody}));

const contactBody=`<section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="/">홈</a><span>›</span><span>상담 신청</span></div><p class="eyebrow">CONTACT</p><h1>현재 상황과 고민을 알려주세요</h1><p class="page-lead">필요한 컨설팅 분야와 진단 범위를 확인하기 위한 상담 요청 페이지임.</p></div></section><section class="section"><div class="container contact-layout"><div class="contact-copy"><p class="eyebrow">BEFORE YOU CONTACT</p><h2>상담 전에 준비하면 좋은 내용</h2><ul class="check-list"><li>현재 가장 해결이 필요한 문제</li><li>고객사 요청 또는 내부 목표</li><li>보유 중인 자료와 시스템</li><li>희망하는 일정과 상담 방식</li></ul><div class="notice-card"><strong>직접 문의</strong><p>${emailLink}<br>${phoneLink}</p></div></div><form id="contact-form" class="contact-form" action="${APPS_SCRIPT_URL}" method="post"><label>기업명<input name="company" required autocomplete="organization"></label><label>담당자명<input name="name" required autocomplete="name"></label><label>연락처<input name="phone" required type="tel" autocomplete="tel"></label><label>이메일 <small>선택</small><input name="email" type="email" autocomplete="email"></label><label>업종<input name="industry" placeholder="예: 자동차부품, 식품, 금속가공"></label><label>관심 분야<select name="topic"><option value="">선택해 주세요</option>${categories.map(c=>`<option>${esc(c.title)}</option>`).join('')}<option>기타</option></select></label><label>문의 내용<textarea name="message" rows="5" placeholder="현재 상황과 확인하고 싶은 내용을 입력해 주세요"></textarea></label><label class="consent"><input type="checkbox" name="consent" value="동의" required><span><a href="/privacy/" target="_blank" rel="noopener">개인정보 수집·이용 안내</a>를 확인했으며 상담 신청에 동의함 <small>수집 항목: 기업명, 담당자명, 연락처, 이메일(선택), 업종, 관심 분야, 문의 내용 / 이용 목적: 상담 접수·연락·일정 조율·상담 답변 / 보유기간: 상담 종료 후 1년</small></span></label><div hidden><label>웹사이트<input name="website" tabindex="-1" autocomplete="off"></label></div><p id="form-message" class="form-message" role="status" aria-live="polite"></p><button class="button button-primary" type="submit">상담 요청하기</button></form></div></div></section>`;
fs.mkdirSync(path.join(ROOT,'contact'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'contact','index.html'),page({title:`상담 신청 | ${SITE_NAME}`,desc:'스마트공장, ESG·탄소, 안전보건, 경영분석 등 제조기업 컨설팅 상담 요청 안내임.',canonical:`${ORIGIN}/contact/`,body:contactBody,scripts:'<script src="/assets/contact.js"></script>'}));

const privacyBody=`<section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="/">홈</a><span>›</span><span>개인정보 처리 안내</span></div><p class="eyebrow">PRIVACY</p><h1>상담 신청 개인정보 수집·이용 안내</h1><p class="page-lead">상담 신청 접수와 답변을 위해 필요한 개인정보의 처리 내용을 안내함.</p></div></section><section class="section"><div class="container content-narrow"><h2>개인정보 수집·이용 안내</h2><div class="deliverable-list"><div><b>수집·이용 목적</b><span>상담 신청 접수, 신청 내용 확인, 담당자 연락, 상담 일정 조율 및 상담 답변</span></div><div><b>수집 항목</b><span>필수: 기업명, 담당자명, 연락처, 개인정보 수집·이용 동의 여부 / 선택: 이메일, 업종, 관심 분야, 문의 내용</span></div><div><b>보유·이용 기간</b><span>상담 종료 후 1년 보관 후 지체 없이 파기함. 관련 법령에 따라 별도 보존이 필요한 경우에는 해당 법령에서 정한 기간 동안 보관함.</span></div></div><h2>동의 거부 권리</h2><p>개인정보 수집·이용 동의를 거부할 권리가 있음. 필수항목에 동의하지 않으면 온라인 상담 신청이 제한될 수 있음. 선택항목에 동의하지 않아도 상담 신청은 가능함.</p><h2>문의</h2><p>개인정보 처리 관련 문의는 <a href="mailto:ksc7975@naver.com">ksc7975@naver.com</a>으로 연락하면 됨.</p></div></section>`;
fs.mkdirSync(path.join(ROOT,'privacy'),{recursive:true});
fs.writeFileSync(path.join(ROOT,'privacy','index.html'),page({title:`개인정보 처리 안내 | ${SITE_NAME}`,desc:'상담 신청 시 수집하는 개인정보 항목, 이용 목적, 보유기간과 동의 거부 권리를 안내함.',canonical:`${ORIGIN}/privacy/`,body:privacyBody}));

const urls=['/','/consulting/','/about/','/cases/','/insights/','/contact/','/privacy/',...categories.map(c=>`/consulting/${c.slug}/`)];
fs.writeFileSync(path.join(ROOT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${ORIGIN}${u}</loc></url>`).join('')}</urlset>\n`);
fs.writeFileSync(path.join(ROOT,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
fs.writeFileSync(path.join(ROOT,'ads.txt'),`google.com, pub-4025947007185209, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(ROOT,'llms.txt'),`# ${SITE_NAME}\n\n> 중소·중견 제조기업의 제조혁신·경영진단 컨설팅 안내임.\n\n## 주요 분야\n${categories.map(c=>`- [${c.title}](${slugUrl(c.slug)}): ${c.short}`).join('\n')}\n\n## 주요 페이지\n- [전체 컨설팅 분야](${ORIGIN}/consulting/)\n- [실무자료](${ORIGIN}/insights/)\n- [컨설턴트 소개](${ORIGIN}/about/)\n- [상담 요청](${ORIGIN}/contact/)\n\n정확한 범위와 최신 기준은 각 페이지와 공식 원문을 확인해야 함.\n`);
console.log(`Built ${urls.length} HTML pages in ${ROOT}`);
