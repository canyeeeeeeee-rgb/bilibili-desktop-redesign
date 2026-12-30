const videos = [
  {
    "id": 1,
    "category": "科技",
    "title": "科技改变生活：未来数码产品体验",
    "views": "12.8万播放",
    "cover": "desk"
  },
  {
    "id": 2,
    "category": "生活",
    "title": "周末治愈计划：制作一份精致甜点",
    "views": "8.6万播放",
    "cover": "food"
  },
  {
    "id": 3,
    "category": "游戏",
    "title": "本周值得体验的独立游戏推荐",
    "views": "20.1万播放",
    "cover": "world"
  },
  {
    "id": 4,
    "category": "知识",
    "title": "宇宙究竟有多大？带你探索星空",
    "views": "15.3万播放",
    "cover": "world"
  },
  {
    "id": 5,
    "category": "科技",
    "title": "摄影入门：如何拍出电影感画面",
    "views": "6.2万播放",
    "cover": "city"
  },
  {
    "id": 6,
    "category": "生活",
    "title": "城市漫游：记录街道里的日常",
    "views": "9.4万播放",
    "cover": "city"
  },
  {
    "id": 7,
    "category": "知识",
    "title": "设计思维：从观察到创造",
    "views": "4.7万播放",
    "cover": "desk"
  },
  {
    "id": 8,
    "category": "游戏",
    "title": "游戏世界中的美术与视觉设计",
    "views": "11.2万播放",
    "cover": "world"
  }
];

const grid = document.querySelector('.video-grid');
const statusLine = document.querySelector('[role=status]');
function linkFor(video, type) {
  const a = document.createElement('a');
  a.className = type;
  a.href = 'video.html?id=' + video.id;
  const image = new Image();
  image.src = video.cover + '.png';
  image.alt = '';
  image.className = type === 'recommend' ? 'thumb' : 'cover';
  const info = document.createElement('div');
  info.className = 'video-info';
  const title = document.createElement('h3');
  title.textContent = video.title;
  const meta = document.createElement('p');
  meta.textContent = video.category + '频道 · ' + video.views;
  info.append(title, meta);
  a.append(image, info);
  return a;
}

function toggle(button, key, labels) {
  let on = false;
  try { on = localStorage.getItem(key) === 'true'; } catch {}
  function paint() {
    button.setAttribute('aria-pressed', String(on));
    button.textContent = labels[Number(on)];
  }
  button.onclick = () => {
    on = !on;
    paint();
    try { localStorage.setItem(key, String(on)); } catch {}
  };
  paint();
}

if (document.querySelector('.search')) {
  const input = document.querySelector('#searchInput');
  const buttons = [...document.querySelectorAll('.category')];
  const refresh = document.querySelector('.refresh');
  let category = '全部';
  const order = videos.slice();
  function render() {
    const query = input.value.trim().toLowerCase();
    const results = order.filter(v => (category === '全部' || category === v.category)
      && (v.title + v.category + '频道').toLowerCase().includes(query));
    buttons.forEach(b => {
      b.classList.toggle('active', b.textContent === category);
      b.setAttribute('aria-pressed', String(b.textContent === category));
    });
    grid.replaceChildren(...results.map(v => linkFor(v, 'video-card')));
    refresh.disabled = results.length < 2;
    statusLine.textContent = !results.length ? '没有找到相关视频，请更换关键词或选择全部分类。'
      : query || category !== '全部' ? '找到 ' + results.length + ' 条视频' : '';
    return results;
  }
  function reveal() { document.querySelector('#results').scrollIntoView(); }
  document.querySelector('.search').onsubmit = e => { e.preventDefault(); render(); reveal(); };
  input.oninput = render;
  buttons.forEach(b => b.onclick = () => { category = b.textContent; render(); });
  document.querySelectorAll('nav a[href="#results"]').forEach(a => {
    a.onclick = () => { category = a.textContent; input.value = ''; render(); reveal(); };
  });
  refresh.onclick = () => {
    const shown = render();
    const first = order.indexOf(shown[0]);
    const next = order.indexOf(shown[1 + Math.floor(Math.random() * (shown.length - 1))]);
    [order[first], order[next]] = [order[next], order[first]];
    render();
  };
  [1,3,7].forEach((id,i) => {
    const a = linkFor(videos[id-1], 'pick');
    a.firstChild.replaceWith('0' + (i+1));
    document.querySelector('aside').append(a);
  });
  render();
} else if (grid) {
  [1,5,3].forEach(id => grid.append(linkFor(videos[id-1], 'video-card')));
  toggle(document.querySelector('.follow'), 'bili.follow', ['＋ 关注','✓ 已关注']);
} else {
  const id = new URLSearchParams(location.search).get('id');
  const current = videos.find(v => String(v.id) === id) || videos[0];
  document.title = current.title + ' · bilibili';
  document.querySelector('h1').textContent = current.title;
  document.querySelector('.meta').textContent = current.category + '频道 · ' + current.views;
  document.querySelector('.player').style.backgroundImage =
    'linear-gradient(#10182899,#101828cc),url(' + current.cover + '.png)';
  const [like, save, share] = document.querySelectorAll('.actions button');
  toggle(like, 'bili.like.' + current.id, ['👍 点赞','已点赞']);
  toggle(save, 'bili.save.' + current.id, ['⭐ 收藏','已收藏']);
  share.onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      statusLine.textContent = '视频链接已复制';
    } catch { statusLine.textContent = '请手动复制链接 ' + location.href; }
  };
  videos.filter(v => v !== current).slice(0,3).forEach(v =>
    document.querySelector('.side').append(linkFor(v, 'recommend')));
}
