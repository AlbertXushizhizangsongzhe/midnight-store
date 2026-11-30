const scenes = [
  {
    title: '接班人', time: '00:00', label: '开场',
    text: [
      '你把工服外套搭在椅背上，顺手设了一个早上六点的闹钟。闹钟备注写着：「下班，去赶头班车。」',
      '柜台上压着店长留的纸条。',
      ['六点有人来接班。交钥匙前，让对方在值班簿上签名。'],
      '你翻开值班簿，想看看早班是谁。「接班人」那一栏已经签好了。是你的名字。最后一笔拖得很长，跟你刚才在到岗栏签的一模一样。',
      '你拿起手机，给店长发消息：「早上是谁来接我？」屏幕上弹出「发送失败」。'
    ],
    options: [['抬头看向店门']]
  },
  {
    title:'买伞的人', time:'00:12',
    text:['门铃响了。一个男人把一把透明伞放上柜台。门外明明没有下雨。他的肩膀却是湿的。',['能先把钟拨快五分钟吗？拨完我再付钱。']],
    options:[
      ['卖','你照他说的拨钟。墙钟从 00:12 跳到 00:17，手机仍显示 00:12。门外立刻传来雨声。','clock','墙钟拨快后，雨立刻下了。'],
      ['拒绝','他放下伞，走到门边等着。五分钟后，外面下起雨，他顶着雨走了。'],
      ['追问','他说：「昨晚你也帮我拨过。你还说，反正五分钟而已。」然后他指了指柜台边缘。那里有一道划痕，你刚才踮脚够钟时，钥匙正好会擦过那个位置。','scratch','男人记得你昨晚也拨过钟。']
    ]
  },
  {
    title:'来退牛奶的人', time:'01:08',
    text: state => [
      '一个女人提着一盒牛奶进来。',
      [state.clock ? '你昨晚也把钟拨快了。害我来的时候，你已经在关门了。' : '昨天买的，我想退掉。'],
      '她递来一张小票。购买时间是 11 月 30 日 05:58。你现在刚过一点，这笔交易按理说还要等四个多小时才会发生。'
    ],
    options:[
      ['办理退货','收银机显示「该笔交易尚未发生」。女人离开后，小票留在柜台上。','receipt','牛奶小票还在柜台上，购买时间是 05:58。'],
      ['拒绝退货','她把牛奶和小票一起带走。'],
      ['追问','她告诉你，昨晚收银的是你。打出小票后，你看了一眼值班簿，对她说：「他要来了。」她当时以为你在说店长。','warning','她记得你看着值班簿说「他要来了」。']
    ]
  },
  {
    title:'来领失物的学生', time:'03:26',
    text:[
      '一个学生来领寄存在店里的帆布袋。她从袋子里拿出一本练习册，说夹层里的纸条是店员寄存时塞进去的，应该是忘了拿。',
      ['把钥匙交出去以后，我又站在门外了。\n这次我记得。只要进了门，我就只能说那句交班的话。\n如果你比我先看到这张纸，六点前把写着我们名字的那一页撕下来。'],
      '你认得这个字迹。尤其是那个总少写一点的「钥」字，你自己也经常写错。'
    ],
    options:[
      ['归还失物','学生把纸条夹回练习册，带着袋子离开。'],
      ['拒绝归还','学生当面说出了袋子里几样物品的样子。你把袋子还给她，把纸条留下。','note','纸条写着，六点前撕下写着你名字的那一页。'],
      ['追问','她告诉你，塞纸条的店员当时站在玻璃门外。隔着玻璃，她还看见柜台后坐着一个穿同样工服的人。','double','学生隔着玻璃看到了两个穿同样工服的人。']
    ]
  },
  {
    title:'送早餐的司机', time:'05:46',
    text:['快六点时，送货司机推着装满面包的箱子进来，要你签收。你顺手拿起值班簿，司机立刻按住本子。',['签送货单。上次我就是看你们俩都在这上头签了字，才以为你知道他是谁。']],
    options:[
      ['签收','司机放下面包。临走前，他指了指玻璃门外：「今天他来得挺早。」'],
      ['拒绝签收','司机把货推走。你从玻璃门的反光里看见有人站在门边。'],
      ['追问','司机说，上次他亲眼看见接班人签字、拿钥匙。墙钟刚跳到六点，店里闪了一下。再抬头时，柜台后只剩一个店员，墙钟回到了零点。','handover','上次接班人签名、拿了钥匙，墙钟就回到了零点。']
    ]
  },
  {
    title:'来接班的人', time:'05:58',
    text: state => [
      '玻璃门外站着一个穿便利店工服的人，袖口湿了一截。你低头看看自己的袖口。刚才清理柜台时，你也把同一处弄湿了。',
      '他推门进来。那张脸和你一模一样，看起来只是比你更困。',
      ['我来接班。钥匙给我吧。'],
      '你问他外面发生了什么。他张了张嘴，又说了一遍：「我来接班。钥匙给我吧。」',
      '他看向值班簿。你顺着他的目光看过去，开场时见过的那个签名还在那里。现在你知道是谁签的了。他就是上一轮把钥匙交出去的你。',
      ...(state.receipt ? ['你把小票推给他看。他看了一眼 05:58，抬手按住值班簿的封面。'] : [])
    ],
    options:[['交出钥匙'],['撕下值班页']]
  }
];

const endings = [
  {
    title:'照常交班', time:'00:00', label:'结局',
    text:[
      '你把钥匙放进他的手心。他在已经签好的名字旁边补上时间：06:00。灯灭了一下。',
      '你站在便利店外。玻璃门锁着，街上还下着雨。你低头，发现自己手里有一张从练习册上撕下来的空白纸。',
      '隔着玻璃，你看见柜台后坐着另一个自己。他翻开值班簿，看见接班栏上的签名，立刻拿起手机给店长发消息。',
      '你拍了拍玻璃。他没听见。你试着喊他别交钥匙，出口的却是：「我来接班。钥匙给我吧。」',
      '柜台上的手机亮了。「下班，去赶头班车」将在六小时后响起。收银机上的日期依然是 11 月 30 日。'
    ]
  },
  {
    title:'天亮了', time:'06:01', label:'结局',
    text:[
      '你按住值班簿，沿着装订线撕下那一页。接班栏连同你的签名一起落在柜台上，钥匙还在你手里。',
      '墙钟跳到 06:00。你盯着秒针，它又走了一格。手机上的六点闹钟响了。第一班公交正从玻璃窗外驶过。',
      '收银机打印出一张空白小票。上面的日期变成了 12 月 1 日。',
      '对面的人终于能说出别的话了。他看着外面，说：「原来这条街早上这么吵。」',
      '你转身把「营业中」的牌子翻过来。再回头时，店里只剩你一个人。开场那条发给店长的消息刚刚送达。',
      ['今天辛苦了。钥匙锁进柜台，回去睡吧。'],
      '你把钥匙锁好，走出店门。门铃在你身后响了一声。这次是你出门。'
    ]
  }
];

const byId = id => document.getElementById(id);
const controls = byId('choices');
let state;
let notes;
let target = null;
let onInteract = null;
const wallClock = {x:193,y:76};
const near = point => Math.hypot(world.player.x - point.x, world.player.y - point.y) < 23;
const keys = new Set();
const dialogue = byId('dialogue');
const interactButton = byId('interact');
const objective = byId('objective');

function setClock(time, dawn = false) {
  byId('date').textContent = dawn ? '12 月 1 日' : '11 月 30 日';
  byId('time').textContent = time;
}

function explore(point, label, action) {
  target = point;
  onInteract = action;
  world.point(point);
  dialogue.hidden = true;
  if (dialogue.contains(document.activeElement)) byId('store').focus();
  objective.textContent = label;
}

function nearTarget() {
  return target && (target !== world.guest || world.guest.x < 320) && near(target);
}

function interact() {
  if (nearTarget()) {
    onInteract();
  } else if (target && byId('date').textContent === '11 月 30 日' && near(wallClock)) {
    const resume = [target, objective.textContent, onInteract];
    const time = byId('time').textContent;
    const text = [`墙上的钟显示 ${time}。你设的闹钟是早上六点。`];
    if (state.clock) text.push('这只钟比手机快五分钟。');
    show({title:'墙钟', label:'查看', time, text}, [['继续值班', () => explore(...resume)]]);
  }
}

function show(scene, options, dawn = false) {
  target = null;
  keys.clear();
  world.point(null);
  world.lighting(dawn);
  setClock(scene.time, dawn);
  interactButton.disabled = true;
  objective.textContent = '';
  dialogue.hidden = false;
  dialogue.scrollTop = 0;
  byId('label').textContent = scene.label ?? '夜班 · 来客';
  byId('title').textContent = scene.title;
  const lines = typeof scene.text === 'function' ? scene.text(state) : scene.text;
  byId('copy').replaceChildren(...lines.map(line => {
    const element = document.createElement(Array.isArray(line) ? 'blockquote' : 'p');
    element.textContent = Array.isArray(line) ? line[0] : line;
    return element;
  }));
  byId('notebook').hidden = notes.length === 0;
  byId('count').textContent = notes.length;
  byId('notes').replaceChildren(...notes.map(note => {
    const li = document.createElement('li');
    li.textContent = note;
    return li;
  }));
  controls.replaceChildren(...options.map(([label, action], index) => {
    const button = document.createElement('button');
    const key = document.createElement('kbd');
    button.type = 'button';
    button.setAttribute('aria-keyshortcuts', String(index + 1));
    key.setAttribute('aria-hidden', 'true');
    key.textContent = index + 1;
    button.append(key, label);
    button.addEventListener('click', action);
    return button;
  }));
  byId('title').focus();
}

function showScene(index) {
  const scene = scenes[index];
  show(scene, scene.options.map(([label, result, flag, note], option) => [
    label,
    () => {
      if (index === scenes.length - 1) {
        if (option === 0) {
          world.outside();
          show(endings[0], [['再值一次夜班', start]]);
        } else {
          world.lighting(true);
          world.unlock();
          world.leave();
          setClock('06:01', true);
          explore({x:361,y:155}, '天亮了 · 从右侧玻璃门出去', () => {
            show(endings[1], [['再值一次夜班', start]], true);
          });
        }
        return;
      }
      if (!result) {
        waitForGuest(index + 1);
        return;
      }
      if (flag) state[flag] = true;
      if (note) notes.push(note);
      let time = scene.time;
      if (index === 1 && option !== 2) time = '00:17';
      show({...scene, time, text:[result]}, [['继续值班', () => waitForGuest(index + 1)]]);
    }
  ]));
}

function waitForGuest(index) {
  world.arrive(index - 1);
  setClock(scenes[index].time);
  explore(world.guest, index === scenes.length - 1 ? '接班人到了 · 走近交谈' : '门铃响了 · 走近顾客交谈', () => showScene(index));
}

function start() {
  world.reset();
  keys.clear();
  byId('intro').hidden = true;
  setClock('00:00');
  state = {};
  notes = [];
  byId('notebook').open = false;
  byId('notebook').hidden = true;
  byId('reset').hidden = false;
  explore({x:105,y:141}, '先看看收银台上的值班簿', () => showScene(0));
}

byId('start').addEventListener('click', start);
byId('reset').addEventListener('click', () => {
  if (window.confirm('从午夜重新开始这个夜班？')) start();
});
document.addEventListener('keydown', event => {
  if (dialogue.hidden || !/^[1-3]$/.test(event.key) || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  const button = controls.children[Number(event.key) - 1];
  if (button) {
    event.preventDefault();
    button.click();
  }
});

const movementKeys = ['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'];
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  const key = event.key.toLowerCase();
  if (key === 'e' && !event.repeat) interact();
  if (!target || !movementKeys.includes(key)) return;
  event.preventDefault();
  keys.add(key);
});
document.addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));
window.addEventListener('blur', () => keys.clear());
interactButton.addEventListener('click', interact);
document.querySelectorAll('[data-move]').forEach(button => {
  const key = button.dataset.move;
  button.addEventListener('pointerdown', event => {
    button.setPointerCapture(event.pointerId);
    keys.add(key);
  });
  button.addEventListener('lostpointercapture', () => keys.delete(key));
  button.addEventListener('click', event => {
    if (event.detail !== 0 || !target) return;
    const dx = key === 'arrowleft' ? -8 : key === 'arrowright' ? 8 : 0;
    const dy = key === 'arrowup' ? -8 : key === 'arrowdown' ? 8 : 0;
    world.move(dx,dy);
  });
});

let lastFrame;
function tick(timestamp) {
  const elapsed = Math.min(timestamp - (lastFrame ?? timestamp), 32);
  lastFrame = timestamp;
  if (target) {
    const dx = Number(keys.has('d') || keys.has('arrowright')) - Number(keys.has('a') || keys.has('arrowleft'));
    const dy = Number(keys.has('s') || keys.has('arrowdown')) - Number(keys.has('w') || keys.has('arrowup'));
    const scale = elapsed * .115 / (Math.hypot(dx,dy) || 1);
    world.move(dx * scale,dy * scale);
  } else {
    world.move(0,0);
  }
  const atClock = target && byId('date').textContent === '11 月 30 日' && near(wallClock);
  interactButton.disabled = !nearTarget() && !atClock;
  const action = atClock ? '查看墙钟' : '交互';
  if (interactButton.textContent !== action) interactButton.textContent = action;
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
