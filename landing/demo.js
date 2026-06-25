const state = { step: 1, venue: 'Pulse Arena', distance: 24, guiding: false, timer: null, avatar: '⚡' };
const $ = (id) => document.getElementById(id);

function showScreen(id, step) {
  document.querySelectorAll('.screen').forEach((screen) => screen.classList.toggle('active', screen.id === id));
  if (step) {
    state.step = step;
    document.querySelectorAll('#steps li').forEach((item) => {
      const number = Number(item.dataset.step);
      item.classList.toggle('active', number === step);
      item.classList.toggle('done', number < step);
    });
  }
}

document.querySelectorAll('#avatars button').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('#avatars button').forEach((item) => item.classList.remove('selected'));
  button.classList.add('selected'); state.avatar = button.textContent;
}));

document.querySelectorAll('.venue').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('.venue').forEach((item) => { item.classList.remove('selected'); item.querySelector('i').textContent = ''; });
  button.classList.add('selected'); button.querySelector('i').textContent = '✓'; state.venue = button.dataset.venue;
}));

document.querySelectorAll('[data-back]').forEach((button) => button.addEventListener('click', () => showScreen(button.dataset.back, button.dataset.back === 'screenGroup' ? 1 : 3)));

$('createGroup').addEventListener('click', () => {
  $('groupLabel').textContent = $('groupName').value.trim() || 'Fosse Crew';
  showScreen('screenVenue', 2);
});

$('enterVenue').addEventListener('click', () => {
  $('venueLabel').textContent = state.venue.toUpperCase();
  showScreen('screenMap', 3);
});

function updateGuidance() {
  const d = state.distance;
  $('guideDistance').textContent = d;
  $('distanceLabel').textContent = d <= 2 ? 'You found your friends' : `Friends are ${d} m away`;
  $('progressBar').style.width = `${Math.min(100, ((24 - d) / 22) * 100)}%`;
  const progress = (24 - d) / 22;
  $('userDot').style.left = `${76 + progress * 95}px`;
  $('userDot').style.bottom = `${35 + progress * 100}px`;

  if (d > 16) {
    $('bigArrow').textContent = '↖'; $('guideInstruction').textContent = 'Turn left toward the screen';
    $('landmarkCopy').textContent = 'Use the left screen as your landmark. Keep the sound booth behind you.';
  } else if (d > 8) {
    $('bigArrow').textContent = '↑'; $('guideInstruction').textContent = 'Walk straight past the sound booth';
    $('landmarkCopy').textContent = 'The crowd is easier along this route. Continue forward for a few meters.';
  } else if (d > 2) {
    $('bigArrow').textContent = '↗'; $('guideInstruction').textContent = 'Your friends are just ahead';
    $('landmarkCopy').textContent = 'Look for three flashing phones near the left side of the stage.';
  } else {
    $('bigArrow').textContent = '✓'; $('guideInstruction').textContent = 'You found your crew';
    $('landmarkCopy').textContent = 'Back together. Your temporary navigation session is now complete.';
    clearInterval(state.timer); state.guiding = false;
    setTimeout(() => openModal('🎉', 'Crew found', 'Alex made it back to Mia, Noah, and Léa in 22 simulated meters.'), 600);
  }
}

$('guideButton').addEventListener('click', () => {
  showScreen('screenGuide', 3); state.guiding = true; updateGuidance();
  clearInterval(state.timer);
  state.timer = setInterval(() => { if (state.distance > 2) { state.distance -= 2; updateGuidance(); } }, 1150);
});

function openModal(icon, title, text) {
  $('modalIcon').textContent = icon; $('modalTitle').textContent = title; $('modalText').textContent = text; $('overlay').classList.add('open');
}

$('closeModal').addEventListener('click', () => $('overlay').classList.remove('open'));
$('beaconButton').addEventListener('click', () => openModal('◎', 'Beacon sent', 'Mia, Noah, and Léa receive a flashing avatar, vibration, and your direction.'));
$('guideBeacon').addEventListener('click', () => openModal('◎', 'Beacon sent', 'Your crew’s phones are now flashing so you can spot them above the crowd.'));
$('arButton').addEventListener('click', () => openModal('⌁', 'AR preview', 'Camera guidance would place the live arrow and friend avatars over the crowd.'));
$('sosButton').addEventListener('click', () => openModal('SOS', 'Emergency shared', 'Your group received your position, direction, 82% battery, and last movement.'));
$('resetDemo').addEventListener('click', () => {
  clearInterval(state.timer); Object.assign(state, { step: 1, venue: 'Pulse Arena', distance: 24, guiding: false, timer: null, avatar: '⚡' });
  $('progressBar').style.width = '0'; $('userDot').style.left = '76px'; $('userDot').style.bottom = '35px';
  updateGuidance(); showScreen('screenGroup', 1);
});
