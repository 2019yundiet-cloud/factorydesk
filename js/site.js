/* FACTORY DESK 사이트 동작: 모바일 메뉴 닫기 · 시간 가치 계산 · 셀프 진단 · 인건비 비교 · 템플릿 분류 */
(function(){
  function $(id){return document.getElementById(id)}
  function won(man){
    man=Math.round(man);
    if(man>=10000){var e=Math.floor(man/10000),r=man%10000;return e+'억'+(r?' '+r.toLocaleString('ko-KR')+'만':'')+' 원'}
    return man.toLocaleString('ko-KR')+'만 원';
  }

  // 모바일 메뉴: 항목을 누르면 닫힘
  document.querySelectorAll('.mnav .panel a').forEach(function(a){
    a.addEventListener('click',function(){var d=a.closest('details');if(d)d.open=false});
  });

  // 대표님 시간 가치
  if($('tv-v')){
    var tv=function(){
      var v=parseFloat($('tv-v').value)||0,h=parseFloat($('tv-h').value)||0,d=v*h;
      $('tv-d').textContent=won(d);$('tv-m').textContent=won(d*22);$('tv-y').textContent=won(d*22*12);
    };
    ['tv-v','tv-h'].forEach(function(id){$(id).addEventListener('input',tv)});tv();
  }

  // 셀프 진단
  if($('diag')){
    var boxes=document.querySelectorAll('#diag input');
    var dg=function(){
      var n=0;boxes.forEach(function(b){if(b.checked)n++});
      $('d-n').textContent=n+' / 15';
      $('d-t').textContent=n<=3?'양호':n<=7?'관찰 필요':'맡기실 때';
      $('d-s').textContent=n<=3?'아직은 괜찮습니다. 사람이 바뀔 때를 미리 대비해 두세요.'
        :n<=7?'운영 일이 대표님 시간을 먹기 시작했습니다. 한 파트부터 맡겨 보셔도 좋습니다.'
        :'대표님이 운영 일에 묶여 있습니다. 30분 상담으로 맡길 범위를 정해 드립니다.';
    };
    boxes.forEach(function(b){b.addEventListener('change',dg)});dg();
  }

  // 인건비 비교(항목별 표)
  if($('n')){
    var R=0.0475+0.03595+0.004724+0.0115+0.010,EQ=150;
    var val=function(id,d){var v=parseFloat($(id).value);return isFinite(v)&&v>=0?v:d};
    var put=function(id,v){var e=$(id);if(e)e.textContent=won(v)};
    var all=function(cls,t){document.querySelectorAll('.'+cls).forEach(function(e){e.textContent=t})};
    var calc=function(){
      var n=val('n',3),sal=val('sal',2800),meal=val('meal',20),bon=val('bon',60),plan=val('plan',2900);
      var p={sal:sal,meal:meal*12,ins:sal*R,sev:sal/12,eq:EQ,bon:bon};
      var one=0;for(var k in p){one+=p[k];put('c-'+k+'1',p[k]);put('c-'+k+'N',p[k]*n)}
      var t=one*n,save=t-plan;
      put('c-tot1',one);put('c-totN',t);put('c-us',plan);
      $('c-save').textContent=save>0?won(save):'차이 없음';
      $('h-n').textContent=n;all('js-n',n);
      $('c-meal-b').textContent='월 '+meal+'만 원 × 12개월';
      $('c-plan-b').textContent=(plan===2900?'연간 구독':'월 구독 × 12개월')+' · VAT 별도 · '+n+'명분 업무를 한 번에';
      $('s-year').textContent=save>0?won(save):'비용 차이 없음';
      $('s-month').textContent=save>0?'한 달 약 '+won(save/12):'';
      $('s-them').textContent=won(t);$('s-us').textContent=won(plan);
      $('e-rev').textContent=save>0?won(save/0.1):'—';
      var t3=one*3;all('js-them3',won(t3));
      all('js-save-man',Math.round(t3-2900).toLocaleString('ko-KR'));
    };
    ['n','sal','meal','bon','plan'].forEach(function(id){$(id).addEventListener('input',calc);$(id).addEventListener('change',calc)});calc();
  }

  // 템플릿 분류
  var chips=document.querySelectorAll('.chips button');
  chips.forEach(function(c){
    c.addEventListener('click',function(){
      chips.forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');
      var f=c.dataset.f;
      document.querySelectorAll('.items .item').forEach(function(it){it.hidden=!(f==='all'||it.dataset.k.indexOf(f)>=0)});
    });
  });
})();

// 스크롤하면 부드럽게 나타나기(지원 안 되는 브라우저는 바로 보임)
(function(){
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  els.forEach(function(e,i){e.style.transitionDelay=(i%4)*60+'ms';io.observe(e)});
})();
