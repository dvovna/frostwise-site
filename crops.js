// The page of all crops: a name typed into the field leaves the packets that have it, or
// another word for it. Every word comes
// from the page; without this file the field stays hidden and all the packets are there.
const field = document.querySelector('.find');
const input = field.querySelector('input');
const status = field.querySelector('[role="status"]');
const jumps = document.querySelector('.groups');
const plain = (name) => name.toLowerCase().replaceAll('ё', 'е').trim();
const groups = [...document.querySelectorAll('main section')].map((section) => ({
  section,
  packets: [...section.querySelectorAll('li')].map((packet) => ({ packet, names: plain(`${packet.dataset.names} ${section.querySelector('h2').textContent}`) })),
}));

input.addEventListener('input', () => {
  const asked = plain(input.value).split(/\s+/).filter(Boolean);
  jumps.hidden = asked.length > 0;
  let count = 0;
  for (const { section, packets } of groups) {
    let left = 0;
    for (const { packet, names } of packets) {
      packet.hidden = !asked.every((word) => names.includes(word));
      left += packet.hidden ? 0 : 1;
    }
    section.hidden = left === 0;
    count += left;
  }
  if (asked.length === 0) status.textContent = '';
  else status.textContent = count > 0 ? field.dataset.found.replace('{n}', count) : field.dataset.nothing;
});
field.hidden = false;
