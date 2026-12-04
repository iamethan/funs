// 星星进度：存在浏览器的 localStorage 里。file:// 下有些浏览器不允许用，
// 那就退回只存在内存里（关掉页面就忘了，但不影响做题）。
const KEY = 'letter-math.v1';

export function createStore() {
  let data = {};
  let persistent = true;
  try {
    data = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
  } catch (err) {
    persistent = false;
    data = {};
  }

  function save() {
    if (!persistent) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (err) {
      persistent = false;
    }
  }

  return {
    // 只保留最好的成绩
    stars: (id) => data[id] || 0,
    setStars(id, n) {
      if (n > (data[id] || 0)) {
        data[id] = n;
        save();
      }
      return data[id] || 0;
    },
    total: (ids) => ids.reduce((sum, id) => sum + (data[id] || 0), 0),
    get persistent() {
      return persistent;
    },
  };
}
