// 车库：左右换车、买车、选颜色、选"开这辆"。3D 里转着展示的车由 game 负责换。
import { h, coinEl } from '../ui.js';
import { CARS } from '../data/cars.js';
import { COLORS, COLOR_NAMES } from '../config.js';

export function renderGarage({ store, index, onChange, onClose, onBuy }) {
  const car = CARS[index];
  const owned = store.owned(car.id);
  const selected = store.car() === car.id;
  const colorIdx = store.colorOf(car.id);
  const enough = store.coins() >= car.price;

  const el = h(
    'div',
    { id: 'garage', class: 'screen garage' },
    h(
      'div',
      { class: 'garage-top' },
      h('button', { class: 'btn', id: 'btn-garage-close', onclick: onClose }, '← 回地图'),
      h('div', { class: 'garage-title' }, h('b', null, '车库'), h('span', null, '攒金币换新车')),
      coinEl(store.coins(), 'coins big')
    ),
    h(
      'div',
      { class: 'garage-panel' },
      h('button', { class: 'arrow', id: 'car-prev', title: '上一辆', onclick: () => onChange((index + CARS.length - 1) % CARS.length) }, '◀'),
      h(
        'div',
        { class: 'car-info' },
        h('div', { class: 'car-name' }, car.name, selected && owned ? h('span', { class: 'tag' }, '正在开') : ''),
        h('div', { class: 'car-desc' }, car.desc),
        h(
          'div',
          { class: 'swatches' },
          COLORS.map((c, i) =>
            h('span', {
              class: 'swatch' + (i === colorIdx ? ' on' : '') + (owned ? '' : ' disabled'),
              style: `--c:${c}`,
              title: COLOR_NAMES[i],
              onclick: () => {
                if (!owned) return;
                store.setColor(car.id, i);
                onChange(index);
              },
            })
          )
        ),
        h(
          'div',
          { class: 'car-actions' },
          owned
            ? h(
                'button',
                {
                  class: 'btn primary',
                  id: 'btn-car-select',
                  disabled: selected,
                  onclick: () => {
                    store.setCar(car.id);
                    onChange(index);
                  },
                },
                selected ? '✓ 就开这辆' : '开这辆'
              )
            : h(
                'button',
                { class: 'btn primary', id: 'btn-car-buy', disabled: !enough, onclick: () => onBuy(car.id) },
                `🪙 ${car.price} 买下`,
                enough ? '' : h('small', { class: 'sub' }, `还差 ${car.price - store.coins()} 金币`)
              )
        )
      ),
      h('button', { class: 'arrow', id: 'car-next', title: '下一辆', onclick: () => onChange((index + 1) % CARS.length) }, '▶')
    ),
    h('div', { class: 'garage-dots' }, CARS.map((c, i) => h('span', { class: 'dot' + (i === index ? ' on' : '') + (store.owned(c.id) ? '' : ' locked'), title: c.name })))
  );
  return el;
}
