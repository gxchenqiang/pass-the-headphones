const pairs = [
  ['Night train', 'Last ferry'], ['School gym', 'Outdoor festival'],
  ['Hotel lobby', 'Airport lounge'], ['Empty diner', 'Midnight kitchen'],
  ['First dance', 'Final rehearsal'], ['Rooftop garden', 'Forest clearing'],
  ['Beach bonfire', 'Winter cabin'], ['Museum after hours', 'Old cinema']
];
const panel = document.querySelector('#panel');
const reset = document.querySelector('#reset');
let count = 5, previous = -1;

function card(message, label, action) {
  panel.innerHTML = message;
  const button = document.createElement('button');
  button.textContent = label;
  button.onclick = action;
  panel.append(button);
  button.focus({preventScroll:true});
}

function setup() {
  reset.hidden = true;
  const options = Array.from({length:7}, (_,i) => i+4)
    .map(n => '<option '+(n===count?'selected':'')+'>'+n+'</option>').join('');
  card('<label>Players <select>'+options+'</select></label>', 'Deal scenes', start);
}

function start() {
  count = Number(panel.querySelector('select').value);
  reset.hidden = false;
  let id;
  do { id = Math.floor(Math.random()*pairs.length); } while (id === previous);
  previous = id;
  const scenes = pairs[id].slice();
  if (Math.random()<0.5) scenes.reverse();
  const odd = 1 + Math.floor(Math.random()*count);
  function pass(n) {
    if (n > count) {
      card('Name your objects and vote. Let the accused guess the common scene before the reveal.<br>', 'Reveal', () => {
        reset.hidden = true;
        card('Odd listener<strong>Player '+odd+' · '+scenes[1]+'</strong>Everyone else<strong>'+scenes[0]+'</strong>', 'New round', setup);
      });
      return;
    }
    card('<strong>Player '+n+' of '+count+'</strong>Look alone.<br>', 'Show my scene', () => {
      card('Remember this scene<strong>'+scenes[Number(n===odd)]+'</strong>', n===count?'Hide and vote':'Hide and pass', () => pass(n+1));
    });
  }
  pass(1);
}
reset.onclick = setup;
setup();
