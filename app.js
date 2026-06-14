const cards = [
  {
    front: 'Das ist unser Balkon. Auf dem Balkon stehen viele Blumen.',
    marked: 'Auf dem Balkon',
    answer: 'Das ist unser Balkon. Darauf stehen viele Blumen.',
    ru: 'Это наш балкон. На нём стоит много цветов.',
    adv: 'darauf'
  },
  {
    front: 'Wir haben eine neue Küche. In der Küche gibt es eine Kaffeemaschine.',
    marked: 'In der Küche',
    answer: 'Wir haben eine neue Küche. Darin gibt es eine Kaffeemaschine.',
    ru: 'У нас новая кухня. В ней есть кофемашина.',
    adv: 'darin'
  },
  {
    front: 'Dort steht ein großer Schrank. Neben dem Schrank steht ein Spiegel.',
    marked: 'Neben dem Schrank',
    answer: 'Dort steht ein großer Schrank. Daneben steht ein Spiegel.',
    ru: 'Там стоит большой шкаф. Рядом с ним стоит зеркало.',
    adv: 'daneben'
  },
  {
    front: 'Das ist mein Bett. Unter dem Bett liegt meine Sporttasche.',
    marked: 'Unter dem Bett',
    answer: 'Das ist mein Bett. Darunter liegt meine Sporttasche.',
    ru: 'Это моя кровать. Под ней лежит моя спортивная сумка.',
    adv: 'darunter'
  },
  {
    front: 'Hier ist ein kleiner See. Um den See führt ein schöner Weg.',
    marked: 'Um den See',
    answer: 'Hier ist ein kleiner See. Darum führt ein schöner Weg.',
    ru: 'Здесь маленькое озеро. Вокруг него ведёт красивая дорожка.',
    adv: 'darum'
  },
  {
    front: 'Ich habe einen Karton gefunden. In dem Karton sind alte Fotos.',
    marked: 'In dem Karton',
    answer: 'Ich habe einen Karton gefunden. Darin sind alte Fotos.',
    ru: 'Я нашла коробку. В ней старые фотографии.',
    adv: 'darin'
  },
  {
    front: 'Das ist die Tür zum Garten. Durch diese Tür kommt man nach draußen.',
    marked: 'Durch diese Tür',
    answer: 'Das ist die Tür zum Garten. Dadurch kommt man nach draußen.',
    ru: 'Это дверь в сад. Через неё можно выйти наружу.',
    adv: 'dadurch'
  },
  {
    front: 'An der Wand hängt ein Bild. Über dem Bild ist eine kleine Lampe.',
    marked: 'Über dem Bild',
    answer: 'An der Wand hängt ein Bild. Darüber ist eine kleine Lampe.',
    ru: 'На стене висит картина. Над ней маленькая лампа.',
    adv: 'darüber'
  },
  {
    front: 'Wir haben einen neuen Tisch gekauft. Stell bitte die Vase auf den Tisch.',
    marked: 'auf den Tisch',
    answer: 'Wir haben einen neuen Tisch gekauft. Stell bitte die Vase darauf.',
    ru: 'Мы купили новый стол. Поставь, пожалуйста, вазу на него.',
    adv: 'darauf'
  },
  {
    front: 'Da ist ein Sofa. Ich möchte den Teppich vor das Sofa legen.',
    marked: 'vor das Sofa',
    answer: 'Da ist ein Sofa. Ich möchte den Teppich davor legen.',
    ru: 'Там диван. Я хочу положить ковёр перед ним.',
    adv: 'davor'
  },
  {
    front: 'Hier stehen zwei Regale. Stell die Pflanze bitte zwischen die Regale.',
    marked: 'zwischen die Regale',
    answer: 'Hier stehen zwei Regale. Stell die Pflanze bitte dazwischen.',
    ru: 'Здесь стоят две полки. Поставь, пожалуйста, растение между ними.',
    adv: 'dazwischen'
  },
  {
    front: 'Das ist ein alter Brief. In dem Brief erzählt meine Großmutter von ihrer Kindheit.',
    marked: 'In dem Brief',
    answer: 'Das ist ein alter Brief. Darin erzählt meine Großmutter von ihrer Kindheit.',
    ru: 'Это старое письмо. В нём моя бабушка рассказывает о своём детстве.',
    adv: 'darin'
  },
  {
    front: 'Wir sprechen heute über Umweltschutz. Über dieses Thema gibt es viele Meinungen.',
    marked: 'Über dieses Thema',
    answer: 'Wir sprechen heute über Umweltschutz. Darüber gibt es viele Meinungen.',
    ru: 'Сегодня мы говорим об охране окружающей среды. Об этой теме есть много мнений.',
    adv: 'darüber'
  },
  {
    front: 'Zuerst machen wir die Grammatikübung. Nach der Grammatikübung schreiben wir einen kurzen Text.',
    marked: 'Nach der Grammatikübung',
    answer: 'Zuerst machen wir die Grammatikübung. Danach schreiben wir einen kurzen Text.',
    ru: 'Сначала мы делаем грамматическое упражнение. После этого пишем короткий текст.',
    adv: 'danach'
  },
  {
    front: 'Ich habe eine Nachricht bekommen. Auf diese Nachricht muss ich sofort antworten.',
    marked: 'Auf diese Nachricht',
    answer: 'Ich habe eine Nachricht bekommen. Darauf muss ich sofort antworten.',
    ru: 'Я получила сообщение. На него я должна сразу ответить.',
    adv: 'darauf'
  }
];

let order = [...cards.keys()];
let index = 0;
let mode = 'replace';
let deferredPrompt = null;

const $ = (id) => document.getElementById(id);
const menu = $('menu');
const trainer = $('trainer');
const card = $('card');
const choices = $('choices');

function markText(text, phrase) {
  return text.replace(phrase, `<span class="mark">${phrase}</span>`);
}

function currentCard() { return cards[order[index]]; }

function render() {
  const c = currentCard();
  card.classList.remove('flipped');
  $('current').textContent = index + 1;
  $('total').textContent = order.length;
  $('progressBar').style.width = `${((index + 1) / order.length) * 100}%`;
  choices.innerHTML = '';
  choices.classList.add('hidden');

  if (mode === 'replace') {
    $('modeTitle').textContent = 'Замените выделенную группу';
    $('frontText').innerHTML = markText(c.front, c.marked);
    $('backText').innerHTML = c.answer + `<small>${c.ru}</small>`;
    $('note').textContent = 'Правило: da(r) + Präposition. Перед гласной часто добавляется -r-: darauf, darin, darüber.';
  }

  if (mode === 'translate') {
    $('modeTitle').textContent = 'Переведите на русский';
    $('frontText').textContent = c.answer;
    $('backText').textContent = c.ru;
    $('note').textContent = 'Обратите внимание: немецкое местоименное наречие часто переводится русским местоимением: в нём, на него, перед ним.';
  }

  if (mode === 'choose') {
    $('modeTitle').textContent = 'Выберите правильное наречие';
    $('frontText').innerHTML = c.answer.replace(new RegExp(c.adv, 'i'), '_____');
    $('backText').innerHTML = c.answer + `<small>${c.ru}</small>`;
    $('note').textContent = '';
    renderChoices(c.adv);
  }
}

function renderChoices(correct) {
  const all = [...new Set(cards.map(c => c.adv))];
  const wrong = all.filter(a => a !== correct).sort(() => Math.random() - 0.5).slice(0, 3);
  const opts = [correct, ...wrong].sort(() => Math.random() - 0.5);
  choices.classList.remove('hidden');
  opts.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'choice';
    btn.textContent = opt;
    btn.onclick = (e) => {
      e.stopPropagation();
      document.querySelectorAll('.choice').forEach(b => {
        b.disabled = true;
        if (b.textContent === correct) b.classList.add('correct');
      });
      if (opt !== correct) btn.classList.add('wrong');
      card.classList.add('flipped');
    };
    choices.appendChild(btn);
  });
}

function start(selectedMode) {
  mode = selectedMode;
  index = 0;
  menu.classList.add('hidden');
  trainer.classList.remove('hidden');
  render();
}

function shuffle() {
  order = order.sort(() => Math.random() - 0.5);
  index = 0;
  render();
}

document.querySelectorAll('.mode').forEach(btn => btn.addEventListener('click', () => start(btn.dataset.mode)));
$('backBtn').onclick = () => { trainer.classList.add('hidden'); menu.classList.remove('hidden'); };
$('nextBtn').onclick = () => { index = (index + 1) % order.length; render(); };
$('prevBtn').onclick = () => { index = (index - 1 + order.length) % order.length; render(); };
$('shuffleBtn').onclick = shuffle;
card.addEventListener('click', () => card.classList.toggle('flipped'));
card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') card.classList.toggle('flipped'); });

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  $('installBtn').classList.remove('hidden');
});
$('installBtn').onclick = async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  $('installBtn').classList.add('hidden');
};

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
}
