(() => {
  const $ = id => document.getElementById(id);
  const words = {
    in:['内側にある','枠で囲まれた範囲の中。時間では「ある期間の中」と考えられる。','The key is |in| the box.','鍵は箱の中にある。','I was born |in| April.','私は4月に生まれた。'],
    on:['面に接している','上にあることより、面と接していることが大事。壁のように縦の面にも使える。','The picture is |on| the wall.','絵は壁に掛かっている。','The test is |on| Monday.','テストは月曜日にある。'],
    at:['一点を指す','中か外かを描かず、地図上のピンのように場所を指す。時刻にも使う。','Meet me |at| the station.','駅で会おう。','The class starts |at| nine.','授業は9時に始まる。'],
    above:['基準より高い','高さの比較。上にあっても真上である必要はない。','The lamp is |above| the desk.','ランプは机より上にある。','The temperature is |above| zero.','気温は0度より高い。'],
    below:['基準より低い','高さや数値が基準を下回ることに注目する。','The village is |below| the dam.','村はダムより低いところにある。','The temperature is |below| zero.','気温は0度を下回っている。'],
    under:['覆うものの下にある','上側のものとの位置関係に注目。「支配・影響の下」にも広がる。','The cat is |under| the table.','猫は机の下にいる。','The fire is |under| control.','火事は制御できている。'],
    between:['区別できるものの間','一つひとつを区別できる基準の間を示す。必ずしも相手は二つだけではない。','The café is |between| the bank and the park.','カフェは銀行と公園の間にある。','Choose |between| these three options.','この3つの選択肢から選んで。'],
    among:['まとまりの中にいる','個々の点の間というより、集団に囲まれている・含まれることに注目する。','I found a coin |among| the leaves.','落ち葉の中からコインを見つけた。','The game is popular |among| students.','そのゲームは学生の間で人気だ。'],
    to:['到達点を目指す','経路の終点に注目。toward は向きだけで、到達は表さない。','She walked |to| the gate.','彼女は門まで歩いた。','Count |to| ten.','10まで数えて。'],
    toward:['その方向に向かう','基準のほうを向いている。そこまで着いたかどうかは、この語だけでは分からない。','She walked |toward| the gate.','彼女は門の方へ歩いた。','We made progress |toward| our goal.','私たちは目標に向けて前進した。'],
    from:['出発点から離れる','経路の始まりを示す。「どこから」「いつから」に注目する。','The train left |from| platform two.','列車は2番ホームから出発した。','I work |from| nine to five.','私は9時から5時まで働く。'],
    into:['外から中へ入る','境界を越える動き。in は「中にいる」、into は「中に入る」。','The ball rolled |into| the box.','ボールが箱の中へ転がり込んだ。','The water turned |into| ice.','水が氷に変わった。'],
    'out of':['中から外へ出る','内側から境界を越えて外へ。材料を出発点として表すこともある。','The cat jumped |out of| the box.','猫が箱から飛び出した。','She made a bag |out of| an old shirt.','彼女は古いシャツでバッグを作った。'],
    across:['面の片側から反対側へ','道や橋、広がりのある場所を、一方の側から反対側まで横切る。','We walked |across| the bridge.','私たちは橋を渡った。','The news spread |across| the country.','そのニュースは国中に広がった。'],
    through:['内部を通り抜ける','トンネルのような空間の中を経由する。過程や時間を通り抜けるイメージにもつながる。','We walked |through| the tunnel.','私たちはトンネルを通り抜けた。','She worked |through| the night.','彼女は夜通し働いた。'],
    along:['線に沿って進む','道・川・壁などの延びる向きに沿う。across はそれを横切る動き。','We walked |along| the river.','私たちは川に沿って歩いた。','There are cafés |along| this street.','この通り沿いにカフェが何軒かある。'],
    over:['上を越える','動きの場面では、障害物の上を通って反対側へ。位置だけなら「上方に」の意味にもなる。','The dog jumped |over| the fence.','犬は柵を飛び越えた。','The lamp hangs |over| the table.','ランプがテーブルの上に下がっている。'],
    around:['周りを回る','基準のまわりに沿う。ぐるっと囲む配置を表すこともある。','We ran |around| the pond.','私たちは池の周りを走った。','They sat |around| the table.','彼らはテーブルを囲んで座った。'],
  };
  const groups = [['場所・接触','in','on','at'],['上下・間','above','below','under','between','among'],['向き・出入り','to','toward','from','into','out of'],['経路','across','through','along','over','around']];
  const r = (x,y,w,h) => `<rect class="geo" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>`;
  const dot = (x,y,s=8,k='geo') => `<circle class="${k}" cx="${x}" cy="${y}" r="${s}"/>`;
  const tx=(x,y,s)=>`<text x="${x}" y="${y}">${s}</text>`;
  const line=(d,k='open')=>`<path class="${k}" d="${d}"/>`;
  const box=r(111,43,118,93)+tx(170,151,'箱の境界');
  const gate=line('M247 127V60h24v67m-34 0h44')+tx(258,151,'門');
  const table=line('M86 87h168m-147 0v44m126-44v44')+tx(170,148,'机');
  const scene = {
    in:[box,170,91], on:[r(128,37,84,101)+tx(170,153,'壁の面'),221,80],
    at:[line('M51 90h238M170 25v126','trail dash')+dot(170,90,20,'goal')+tx(170,170,'駅の位置'),170,90],
    above:[line('M56 106h228')+tx(170,126,'基準の高さ'),215,60],
    below:[line('M56 68h228')+tx(170,59,'基準の高さ'),215,119],
    under:[table,169,113], between:[dot(82,82,21)+dot(258,82,21)+line('M108 82h124','trail dash'),170,82],
    among:[[[108,52],[151,42],[210,61],[233,111],[167,130],[119,117]].map(p=>dot(...p,13)).join(''),170,84],
    to:[gate,'M64 101L247 101'], toward:[gate,'M64 101L175 101','M175 101L239 101'],
    from:[gate,'M247 101L65 101'], into:[box,'M50 91L170 91'], 'out of':[box,'M170 91L285 91'],
    across:[r(103,62,134,60)+line('M103 52v80m134-80v80')+tx(170,149,'橋の面を横断'),'M53 92L286 92'],
    through:[line('M105 113V78Q105 49 131 49h78q26 0 26 29v35M105 113h130')+tx(170,148,'トンネルの中'),'M53 92L286 92'],
    along:[line('M50 105Q113 31 173 100T290 98M47 137Q113 63 173 132T293 130')+tx(170,170,'川に沿う'),'M50 86Q113 12 173 81T290 79'],
    over:[line('M134 128v-43h72v43m-54 0V85m18 43V85m18 43V85')+tx(170,151,'柵'),'M59 125Q170 -50 281 125'],
    around:[`<ellipse class="geo" cx="170" cy="88" rx="60" ry="30"/>`+tx(170,92,'池'),'M266 88A96 55 0 1 1 74 88A96 55 0 1 1 265.9 85'],
  };
  const grid=$('pp-grid'), compare=$('pp-compare'), other=$('pp-other'), wordGroup=$('pp-words');
  let selected='in', second='into', renderToken=0;
  wordGroup.innerHTML=groups.map(([label,...keys])=>`<div class="pp-group"><strong>${label}</strong>${keys.map(k=>`<button type="button" data-pp-word="${k}" aria-pressed="false">${k}</button>`).join('')}</div>`).join('');
  const examples=(en,ja,label)=>`<p class="pp-example"><small>${label}</small><strong lang="en">${en.replace(/\|([^|]+)\|/g,'<b>$1</b>')}</strong><span>${ja}</span></p>`;
  function card(k,i) {
    const [core,tip,en,ja,en2,ja2]=words[k], [ref,x,y]=scene[k], moving=typeof x==='string';
    const picture=moving
      ? `${y ? line(y,'trail dash') : ''}<path class="trail" data-route d="${x}" marker-end="url(#pp-arrow-${i})"/><circle class="focus" data-ball r="9"/>`
      : dot(x,y,9,'focus');
    return `<article class="pp-card" data-card="${k}">
      <div><h3 lang="en">${k}</h3><p class="pp-core">${core}</p>
      <svg class="pp-diagram" role="img" aria-label="${k}：${core}" viewBox="0 0 340 180">
      <defs><marker id="pp-arrow-${i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="var(--accent)"/></marker></defs>
      ${ref}${picture}</svg>
      ${moving ? `<div class="pp-transport"><button type="button" data-play aria-label="${k} の動きを再生">再生</button><input type="range" min="0" max="100" value="0" aria-label="${k} の進み具合"></div>` : ''}</div>
      <div><p class="pp-prompt">${tip}</p>${examples(en,ja,'場面の例')}${examples(en2,ja2,'広がる使い方')}</div>
      </article>`;
  }
  function bindMotion(el,token) {
    const range=el.querySelector('input'),button=el.querySelector('button');
    if(!range)return;
    const path=el.querySelector('[data-route]'), ball=el.querySelector('[data-ball]'), len=path.getTotalLength();
    let raf=0, active=false, last=0, progress=0;
    function draw(v) {
      const {x,y}=path.getPointAtLength(len*v/100);
      ball.setAttribute('cx',x);ball.setAttribute('cy',y);
    }
    function stop() {
      cancelAnimationFrame(raf); active=false; last=0;
      button.textContent='再生';button.setAttribute('aria-label',el.dataset.card+' の動きを再生');
    }
    function tick(now) {
      if(token!==renderToken || !$('tab-prepositions').classList.contains('active')){stop();return;}
      const v=progress=Math.min(100,progress+(last ? Math.min(50,now-last)/23 : 0));
      last=now;range.value=v;draw(v);
      if(v===100)stop();else raf=requestAnimationFrame(tick);
    }
    draw(0);
    range.addEventListener('input',()=>{stop();progress=+range.value;draw(progress)});
    button.addEventListener('click',()=>{
      if(active){stop();return;}
      if(progress>=100){progress=0;range.value=0;draw(0);}
      active=true;button.textContent='一時停止';button.setAttribute('aria-label',el.dataset.card+' の動きを一時停止');
      raf=requestAnimationFrame(tick);
    });
  }
  function render(){
    const token=++renderToken;
    for(const b of wordGroup.querySelectorAll('button')) b.setAttribute('aria-pressed',b.dataset.ppWord===selected);
    other.hidden=!compare.checked;
    other.innerHTML=Object.keys(words).filter(k=>k!==selected).map(k=>`<option value="${k}">${k}</option>`).join('');
    if(second===selected) second=selected==='in'?'into':'in';
    other.value=second;
    grid.classList.toggle('is-comparing',compare.checked);
    grid.innerHTML=card(selected,0)+(compare.checked?card(second,1):'');
    grid.querySelectorAll('.pp-card').forEach(e=>bindMotion(e,token));
  }
  wordGroup.addEventListener('click',e=>{
    const b=e.target.closest('button[data-pp-word]');if(!b)return;
    if (b.dataset.ppWord===second) second=selected;
    selected=b.dataset.ppWord;render();
  });
  $('pp-compare-controls').addEventListener('click',e=>{
    const b=e.target.closest('button[data-pp-pair]');if(!b)return;
    [selected,second]=b.dataset.ppPair.split(',');compare.checked=true;render();
  });
  compare.addEventListener('change',render);
  other.addEventListener('change',()=>{second=other.value;render();other.focus();});
  document.querySelector('[data-tab=prepositions]').addEventListener('click',render);
  if(location.hash==='#prepositions') document.querySelector('[data-tab=prepositions]').click();
  else render();
})();
