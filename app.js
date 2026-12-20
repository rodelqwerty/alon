const $ = id => document.getElementById(id);
const socket = io();

const FILTERS = {
  Original: { css: '', temperature: 0, tint: 0, fade: 0, grain: 0, vignette: 0 },
  'Dirty Flash': { css: 'brightness(1.14) contrast(1.22) saturate(1.16)', temperature: 7, tint: 0, grain: 8, vignette: 12, fade: 0 },
  'Y2K Digicam': { css: 'brightness(1.04) contrast(1.12) saturate(.88) hue-rotate(8deg)', temperature: -5, tint: 0, grain: 18, fade: 0, vignette: 0 },
  'Instagram Vintage': { css: 'brightness(1.06) contrast(.9) saturate(.84) sepia(.12)', temperature: 0, tint: 0, grain: 10, fade: 12, vignette: 0 },
  'Soft Girl': { css: 'brightness(1.1) contrast(.9) saturate(.93) sepia(.06)', temperature: 5, tint: 6, grain: 0, fade: 0, vignette: 0 },
  'Old Money': { css: 'brightness(1.03) contrast(.96) saturate(.8) sepia(.12)', temperature: 7, tint: 0, grain: 0, fade: 6, vignette: 0 },
  'Pinterest Aesthetic': { css: 'brightness(1.04) contrast(.96) saturate(.91)', temperature: 0, tint: 0, grain: 0, fade: 5, vignette: 0 },
  'Tumblr Vintage': { css: 'brightness(1.04) contrast(.84) saturate(.8) sepia(.1) hue-rotate(8deg)', temperature: 0, tint: 0, grain: 20, fade: 13, vignette: 0 },
  'VSCO Film': { css: 'brightness(1.02) contrast(.94) saturate(.88)', temperature: 2, tint: 0, grain: 9, fade: 5, vignette: 0 },
  'Kodak Portra': { css: 'brightness(1.05) contrast(.93) saturate(.91) sepia(.09)', temperature: 7, tint: 0, grain: 8, fade: 5, vignette: 0 },
  Fujifilm: { css: 'brightness(1.03) contrast(1.02) saturate(1.04) hue-rotate(-3deg)', temperature: -2, tint: 0, grain: 7, fade: 0, vignette: 0 },
  'Kodak Gold 200': { css: 'brightness(1.06) contrast(.95) saturate(1.12) sepia(.16)', temperature: 12, tint: 0, grain: 16, fade: 0, vignette: 0 },
  'Disposable Camera': { css: 'brightness(1.1) contrast(1.17) saturate(1.12)', temperature: 5, tint: 0, grain: 24, fade: 0, vignette: 16 },
  'Expired Film': { css: 'brightness(1.08) contrast(.83) saturate(.88) sepia(.2) hue-rotate(-8deg)', temperature: -5, tint: 9, grain: 24, fade: 17, vignette: 0 },
  Polaroid: { css: 'brightness(1.08) contrast(.88) saturate(.82) sepia(.12)', temperature: 5, tint: 0, grain: 8, fade: 14, vignette: 0 },
  'Cool Vintage': { css: 'brightness(1.04) contrast(.86) saturate(.78) hue-rotate(10deg)', temperature: -12, tint: 0, grain: 12, fade: 12, vignette: 0 },
  'Faded Cool Film': { css: 'brightness(1.06) contrast(.82) saturate(.72) hue-rotate(9deg)', temperature: -15, tint: 0, grain: 14, fade: 18, vignette: 0 },
  'Creamy Film': { css: 'brightness(1.06) contrast(.9) saturate(.82) sepia(.16)', temperature: 10, tint: 0, grain: 0, fade: 9, vignette: 0 }
};

const TEMPLATES = [
  { id: 'filmWedding', name: 'Film wedding', style: 'film-dark', background: '#101112', foreground: '#fff', accent: '#e4dfd5', border: '#fff' },
  { id: 'filmNames', name: 'Film names & date', style: 'film-mono', background: '#191a1b', foreground: '#f5f4f1', accent: '#d8d2c8', border: '#ddd' },
  { id: 'doodleWhite', name: 'Doodle memory, white', style: 'doodle-light', background: '#fff', foreground: '#262626', accent: '#222', border: '#222' },
  { id: 'doodleBlack', name: 'Doodle memory, black', style: 'doodle-dark', background: '#171717', foreground: '#fff', accent: '#fff', border: '#fff' },
  { id: 'redPlaid', name: 'Red plaid stamps', style: 'plaid', background: '#8f1d27', foreground: '#f7ecd9', accent: '#f7ecd9', border: '#f7ecd9' },
  { id: 'lovelyMoments', name: 'Lovely moments', style: 'lovely', background: '#ece4d9', foreground: '#a3202c', accent: '#a3202c', border: '#a3202c' },
  { id: 'littleFrames', name: 'Little frames', style: 'red-frame', background: '#8e1f26', foreground: '#f4e6d4', accent: '#f4e6d4', border: '#f4e6d4' },
  { id: 'stampDuo', name: 'Stamp duo', style: 'stamp', background: '#efe7dc', foreground: '#9e1b25', accent: '#a3202c', border: '#a3202c' },
  { id: 'forever', name: 'You and me forever', style: 'forever', background: '#850d12', foreground: '#f6e7dc', accent: '#f6e7dc', border: '#f6e7dc' },
  { id: 'musicPlayer', name: 'Music player', style: 'player', background: '#2a2a2a', foreground: '#fff', accent: '#fff', border: '#fff' },
  { id: 'gingham', name: 'Red gingham, strawberry', style: 'gingham', background: '#fff4e8', foreground: '#c92d38', accent: '#c92d38', border: '#fff' },
  { id: 'blueStripes', name: 'Blue stripes', style: 'blue-stripe', background: '#e8f3f8', foreground: '#6655a5', accent: '#6655a5', border: '#fff' },
  { id: 'memoryReceipt', name: 'Memory receipt', style: 'receipt', background: '#fff', foreground: '#222', accent: '#222', border: '#eee' },
  { id: 'classicReceipt', name: 'Classic receipt', style: 'receipt-classic', background: '#fff', foreground: '#222', accent: '#222', border: '#eee' },
  { id: 'bridesmaid', name: 'Bridesmaid proposal', style: 'bridesmaid', background: '#4b1521', foreground: '#f1e3d5', accent: '#f1e3d5', border: '#f1e3d5' }
];
const TEMPLATE_COPY = {
  filmWedding: ['THE WEDDING OF', 'A DAY TO REMEMBER'],
  filmNames: ['A LITTLE MOMENT', 'CAPTURED ON FILM'],
  doodleWhite: ['GOOD DAYS', 'KEEP THIS ONE'],
  doodleBlack: ['THE NIGHT IS YOUNG', 'MEMORIES IN MOTION'],
  redPlaid: ['MADE OF MOMENTS', 'LOVE, LAUGHTER, REPEAT'],
  lovelyMoments: ['LOVELY MOMENTS', 'TOGETHER IS A GOOD PLACE'],
  littleFrames: ['THE LITTLE THINGS', 'HAPPINESS LOOKS GOOD ON US'],
  stampDuo: ['POSTCARD FROM US', 'SENT WITH LOVE'],
  forever: ['YOU + ME', 'OUR FAVORITE STORY'],
  musicPlayer: ['NOW PLAYING', 'A GOOD DAY ON REPEAT'],
  gingham: ['SWEET MOMENTS', 'SWEET ON THE MOMENT'],
  blueStripes: ['GOOD TIMES CLUB', 'A MOMENT TO KEEP'],
  memoryReceipt: ['MEMORY RECEIPT', 'THANK YOU FOR BEING HERE'],
  classicReceipt: ['PHOTO BOOTH', 'COME BACK SOON'],
  bridesmaid: ['CLAIRE', 'WILL YOU BE MY BRIDESMAID?']
};

const S = {
  pc: null, stream: null, host: false, code: '', name: '', facing: 'user', solo: false, homeMode: 'partner', captureRun: 0,
  filter: 'Original', template: 'filmWedding', shotCount: 4, shots: [], who: 'together', editorWho: 'together', printSize: '2x6',
  queued: [], ice: [], busy: false, remoteSet: false, stickers: [],
  selectedSticker: -1, backgroundImage: null, customBackground: false,
  customBorder: false,
  adjustments: { brightness: 100, contrast: 100, saturation: 100, exposure: 0, temperature: 0, tint: 0, grain: 0, vignette: 0, blur: 0, sharpness: 0, fade: 0 }
};

const toast = message => {
  const element = $('toast');
  element.textContent = message;
  element.classList.add('show');
  setTimeout(() => element.classList.remove('show'), 2600);
};
const show = id => document.querySelectorAll('.view').forEach(element => element.classList.toggle('active', element.id === id));
document.querySelectorAll('[data-go]').forEach(link => link.onclick = event => {
  event.preventDefault();
  if (S.code) return toast('Leave your booth before navigating.');
  show(link.dataset.go);
});
document.querySelectorAll('[data-fs]').forEach(button => button.onclick = () => document.fullscreenElement ? document.exitFullscreen() : $(button.dataset.fs).requestFullscreen());
const status = (text, state) => {
  $('sTxt').textContent = text;
  $('sDot').className = 'status-dot ' + (state || '');
  $('d2').className = 'status-dot ' + (state || '');
};
const fail = message => {
  $('errH').textContent = $('errJ').textContent = message;
  return false;
};
const nameFrom = id => $(id).value.trim() || 'Guest';
function setMediaStatus(message) {
  $('permissionStatus').textContent = $('permissionStatusJ').textContent = message;
}

async function media() {
  if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setMediaStatus('Camera access needs a secure HTTPS connection on phones.');
    return fail('Your browser blocks camera and microphone access on this address. On another device, open Alondra using its HTTPS link (not a local IP address).');
  }
  const readyStream = S.stream &&
    S.stream.getVideoTracks().some(track => track.readyState === 'live') &&
    S.stream.getAudioTracks().some(track => track.readyState === 'live');
  if (readyStream) {
    $('v1').srcObject = S.stream;
    $('v1').style.transform = S.facing === 'user' ? 'scaleX(-1)' : 'none';
    $('permissionPreview').srcObject = $('permissionPreviewJ').srcObject = S.stream;
    $('permissionPreview').hidden = $('permissionPreviewJ').hidden = false;
    $('permissionPreview').style.transform = $('permissionPreviewJ').style.transform = S.facing === 'user' ? 'scaleX(-1)' : 'none';
    setMediaStatus('Camera and microphone are on. Start or join the booth when ready.');
    return true;
  }
  try {
    const previousStream = S.stream;
    S.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: S.facing, width: 1280, height: 720 }, audio: true });
    if (previousStream) previousStream.getTracks().forEach(track => track.stop());
    $('v1').srcObject = S.stream;
    $('v1').style.transform = S.facing === 'user' ? 'scaleX(-1)' : 'none';
    $('permissionPreview').srcObject = $('permissionPreviewJ').srcObject = S.stream;
    $('permissionPreview').hidden = $('permissionPreviewJ').hidden = false;
    $('permissionPreview').style.transform = $('permissionPreviewJ').style.transform = S.facing === 'user' ? 'scaleX(-1)' : 'none';
    setMediaStatus('Camera and microphone are on. Start or join the booth when ready.');
    return true;
  } catch (error) {
    const message = error.name === 'NotAllowedError'
      ? 'Camera or microphone permission was blocked. Allow both in your browser or phone site settings, then try again.'
      : error.name === 'NotFoundError'
        ? 'No camera or microphone was found on this device.'
        : error.name === 'NotReadableError'
          ? 'The camera or microphone is busy in another app. Close that app and try again.'
          : 'Could not start camera and microphone: ' + error.message;
    setMediaStatus('Access is off. Check browser permissions and try again.');
    return fail(message);
  }
}
async function enableMedia() {
  $('errH').textContent = $('errJ').textContent = '';
  if (await media()) toast('Camera and microphone are ready on this device.');
}
$('enableMedia').onclick = enableMedia;
$('enableMediaJ').onclick = enableMedia;

function updateModeButtons() {
  document.querySelectorAll('[data-home-mode]').forEach(button => {
    const selected = button.dataset.homeMode === S.homeMode;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  $('createBtn').querySelector('span').textContent = S.homeMode === 'solo' ? 'Start solo booth' : 'Create room';
  $('navCreate').textContent = S.homeMode === 'solo' ? 'Start solo booth' : 'Create room';
}
document.querySelectorAll('[data-home-mode]').forEach(button => button.onclick = () => {
  S.homeMode = button.dataset.homeMode;
  updateModeButtons();
});
updateModeButtons();

async function enter(code, partner, solo) {
  S.code = code;
  S.solo = !!solo;
  $('rc').textContent = $('bigCode').textContent = code || 'SOLO';
  $('n1').textContent = S.name;
  $('n2').textContent = partner || 'Partner';
  $('roomPill').hidden = S.solo;
  $('booth').classList.toggle('solo-mode', S.solo);
  $('boothTitle').textContent = S.solo ? 'Your solo booth' : 'Take your photos';
  if (S.solo) {
    $('whoChoices').querySelector('[data-who="partner"]').disabled = true;
    $('whoChoices').querySelector('[data-who="together"]').disabled = true;
    $('editorWho').querySelector('[data-who="partner"]').disabled = true;
    $('editorWho').querySelector('[data-who="together"]').disabled = true;
    S.who = 'me';
    S.editorWho = 'me';
    setWho('me', $('whoChoices'));
    setWho('me', $('editorWho'));
  } else {
    $('whoChoices').querySelector('[data-who="partner"]').disabled = false;
    $('whoChoices').querySelector('[data-who="together"]').disabled = false;
    $('editorWho').querySelector('[data-who="partner"]').disabled = false;
    $('editorWho').querySelector('[data-who="together"]').disabled = false;
    S.who = 'together';
    S.editorWho = 'together';
    setWho('together', $('whoChoices'));
    setWho('together', $('editorWho'));
  }
  $('previewWho').textContent = S.editorWho === 'together' ? 'TOGETHER' : 'JUST ME';
  updateCountLabels();
  populateCameraSources();
  renderProgress();
  show('booth');
  updateCropGuides();
  status(S.solo ? 'Solo booth' : partner ? 'Connecting' : 'Waiting', S.solo ? 'connected' : '');
  $('o2').hidden = !!partner || S.solo;
  if (!S.solo) {
    S.ice = await (await fetch('/ice')).json();
    makePC();
  }
}

$('createBtn').onclick = $('navCreate').onclick = async () => {
  if (S.code) return;
  S.name = nameFrom('nameH');
  $('errH').textContent = '';
  if (!(await media())) return;
  if (S.homeMode === 'solo') {
    S.host = true;
    await enter('', '', true);
    return;
  }
  socket.emit('create', S.name, result => { S.host = true; enter(result.code); });
};
async function joinRoom(code, nameInput) {
  S.name = nameFrom(nameInput);
  code = code.trim().toUpperCase();
  $('errH').textContent = $('errJ').textContent = '';
  if (code.length !== 6) return fail('Enter the six-character room code.');
  if (!(await media())) return;
  socket.emit('join', code, S.name, result => {
    if (result.error) {
      return fail(result.error);
    }
    S.host = false;
    enter(result.code, result.partner, false);
  });
}
$('joinBtn').onclick = async () => {
  joinRoom($('codeJ').value, 'nameJ');
};
$('homeJoin').onclick = () => {
  S.homeMode = 'partner';
  updateModeButtons();
  joinRoom($('homeCode').value, 'nameH');
};

function makePC() {
  if (S.pc) S.pc.close();
  S.remoteSet = false;
  S.queued = [];
  const pc = S.pc = new RTCPeerConnection({ iceServers: S.ice });
  S.stream.getTracks().forEach(track => pc.addTrack(track, S.stream));
  pc.ontrack = event => { $('v2').srcObject = event.streams[0]; };
  pc.onicecandidate = event => event.candidate && socket.emit('signal', { candidate: event.candidate });
  pc.onconnectionstatechange = () => {
    const state = pc.connectionState;
    if (state === 'connected') { status('Connected', 'connected'); $('o2').hidden = true; }
    else if (state === 'disconnected') status('Reconnecting', '');
    else if (state === 'failed') { status('Connection lost', 'error'); if (S.host) offer(true); }
  };
}
async function offer(restart) {
  await S.pc.setLocalDescription(await S.pc.createOffer({ iceRestart: !!restart }));
  socket.emit('signal', { sdp: S.pc.localDescription });
}
socket.on('partner-joined', name => {
  $('n2').textContent = name;
  $('o2').hidden = true;
  status('Connecting', '');
  makePC();
  if (S.host) offer();
  toast(name + ' joined the room.');
});
socket.on('partner-left', () => {
  $('v2').srcObject = null;
  $('o2').hidden = false;
  $('n2').textContent = 'Partner';
  status('Partner disconnected', 'error');
  $('o2').querySelector('b').textContent = 'Waiting for your partner to rejoin';
  S.host = true;
  makePC();
});
socket.on('signal', async data => {
  const pc = S.pc;
  if (!pc) return;
  if (data.sdp) {
    await pc.setRemoteDescription(data.sdp);
    S.remoteSet = true;
    for (const candidate of S.queued) await pc.addIceCandidate(candidate);
    S.queued = [];
    if (data.sdp.type === 'offer') {
      await pc.setLocalDescription(await pc.createAnswer());
      socket.emit('signal', { sdp: pc.localDescription });
    }
  } else if (data.candidate) {
    if (S.remoteSet) pc.addIceCandidate(data.candidate).catch(() => {});
    else S.queued.push(data.candidate);
  }
});
socket.on('disconnect', () => {
  if (S.code) { status('Server connection lost', 'error'); toast('Connection lost. Leave and rejoin the room.'); }
});

function leave() {
  S.captureRun++;
  S.busy = false;
  $('bSnap').disabled = false;
  $('count').textContent = '';
  socket.emit('leave');
  if (S.pc) S.pc.close();
  S.pc = null;
  if (S.stream) S.stream.getTracks().forEach(track => track.stop());
  S.stream = null;
  $('v1').srcObject = $('v2').srcObject = $('permissionPreview').srcObject = $('permissionPreviewJ').srcObject = null;
  $('permissionPreview').hidden = $('permissionPreviewJ').hidden = true;
  setMediaStatus('Camera and microphone are off.');
  S.code = '';
  S.solo = false;
  $('editorWho').querySelector('[data-who="partner"]').disabled = false;
  $('editorWho').querySelector('[data-who="together"]').disabled = false;
  $('roomPill').hidden = false;
  $('booth').classList.remove('solo-mode');
  $('editor').hidden = true;
  $('captureView').hidden = false;
  S.shots = [];
  renderProgress();
  show('home');
  $('o2').querySelector('b').textContent = 'Waiting for your partner';
}
$('leave').onclick = leave;
$('copy').onclick = () => navigator.clipboard.writeText(S.code).then(() => toast('Room code copied.'), () => toast('Room code: ' + S.code));

$('bCam').onclick = event => {
  const track = S.stream.getVideoTracks()[0];
  track.enabled = !track.enabled;
  event.currentTarget.classList.toggle('selected', !track.enabled);
  $('o1').hidden = track.enabled;
  $('o1').innerHTML = '<b>Camera is off</b>';
  event.currentTarget.innerHTML = track.enabled
    ? '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg>Camera on'
    : '<svg viewBox="0 0 24 24"><path d="M3 3l18 18"/><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg>Camera off';
};
$('bMic').onclick = event => {
  const track = S.stream && S.stream.getAudioTracks()[0];
  if (!track) return toast('No microphone is available.');
  track.enabled = !track.enabled;
  event.currentTarget.classList.toggle('selected', !track.enabled);
  event.currentTarget.innerHTML = track.enabled
    ? '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-4 0h8"/></svg>Mute mic'
    : '<svg viewBox="0 0 24 24"><path d="M9 9v6a3 3 0 0 0 5.2 2M15 9V6a3 3 0 0 0-5.8-1M5 11a7 7 0 0 0 11.6 5.3M19 11a7 7 0 0 1-.7 3M12 18v3m-4 0h8M3 3l18 18"/></svg>Unmute mic';
};
async function setCameraSource(deviceId) {
  try {
    const video = deviceId ? { deviceId: { exact: deviceId }, width: 1280, height: 720 } : { facingMode: S.facing, width: 1280, height: 720 };
    const stream = await navigator.mediaDevices.getUserMedia({ video, audio: false });
    const newTrack = stream.getVideoTracks()[0];
    const oldTrack = S.stream.getVideoTracks()[0];
    const sender = S.pc && S.pc.getSenders().find(item => item.track && item.track.kind === 'video');
    if (sender) await sender.replaceTrack(newTrack);
    S.stream.removeTrack(oldTrack);
    oldTrack.stop();
    S.stream.addTrack(newTrack);
    $('v1').srcObject = S.stream;
    S.facing = newTrack.getSettings().facingMode || S.facing;
    $('v1').style.transform = S.facing === 'user' ? 'scaleX(-1)' : 'none';
    $('permissionPreview').style.transform = $('permissionPreviewJ').style.transform = S.facing === 'user' ? 'scaleX(-1)' : 'none';
    await populateCameraSources(newTrack.getSettings().deviceId || deviceId);
  } catch (error) {
    toast('Could not switch camera: ' + error.message);
  }
}
async function populateCameraSources(selectedId) {
  const select = $('cameraSource');
  if (!navigator.mediaDevices.enumerateDevices) {
    select.innerHTML = '<option value="">Current camera</option>';
    return;
  }
  try {
    const cameras = (await navigator.mediaDevices.enumerateDevices()).filter(device => device.kind === 'videoinput');
    select.replaceChildren();
    cameras.forEach((camera, index) => {
      const option = document.createElement('option');
      option.value = camera.deviceId;
      option.textContent = camera.label || `Camera ${index + 1}`;
      select.append(option);
    });
    if (!cameras.length) {
      const option = document.createElement('option');
      option.textContent = 'Current camera';
      select.append(option);
    }
    if (selectedId && Array.from(select.options).some(option => option.value === selectedId)) select.value = selectedId;
  } catch (error) {
    console.error('Could not list camera sources.', error);
    toast('Could not list available cameras.');
  }
}
$('cameraSource').onchange = () => setCameraSource($('cameraSource').value);
$('bSw').onclick = async () => {
  const select = $('cameraSource');
  if (select.options.length < 2) return toast('No other camera is available.');
  const index = (select.selectedIndex + 1) % select.options.length;
  select.selectedIndex = index;
  await setCameraSource(select.value);
};

const filterMarkup = Object.keys(FILTERS).map((name, index) =>
  `<button class="chip${index === 0 ? ' active' : ''}" type="button" aria-pressed="${index === 0}">${name}</button>`
).join('');
$('editorChips').innerHTML = filterMarkup;
$('cameraLook').innerHTML = Object.keys(FILTERS).map(name => `<option value="${name}">${name}</option>`).join('');
function selectFilter(name) {
  if (!FILTERS[name]) return;
  S.filter = name;
  $('cameraLook').value = name;
  document.querySelectorAll('.chip').forEach(button => {
    const selected = button.textContent === name;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  applyFilter();
  render();
}
$('editorChips').onclick = event => {
  if (event.target.classList.contains('chip')) selectFilter(event.target.textContent);
};
$('cameraLook').onchange = () => selectFilter($('cameraLook').value);
function cssFilter() {
  const adjustment = S.adjustments;
  const look = FILTERS[S.filter];
  const brightness = adjustment.brightness / 100 * Math.pow(2, adjustment.exposure / 50);
  const contrast = adjustment.contrast / 100 * (1 + adjustment.sharpness / 200);
  const saturation = adjustment.saturation / 100;
  return `${look.css} brightness(${brightness}) contrast(${contrast}) saturate(${saturation}) blur(${adjustment.blur / 2}px)`;
}
function applyFilter() { $('v1').style.filter = $('v2').style.filter = cssFilter(); }

function updateCountLabels() {
  const text = `${S.shotCount} ${S.shotCount === 1 ? 'photo' : 'photos'}`;
  $('snapCountLabel').textContent = text;
  $('previewPhotoCount').textContent = text.toUpperCase();
  updateCropGuides();
  renderProgress();
}
document.querySelectorAll('[data-count]').forEach(button => button.onclick = () => {
  S.shotCount = Number(button.dataset.count);
  document.querySelectorAll('[data-count]').forEach(option => {
    const selected = option === button;
    option.classList.toggle('selected', selected);
    option.setAttribute('aria-pressed', String(selected));
  });
  updateCountLabels();
});
function setWho(who, container) {
  if (!['me', 'partner', 'together'].includes(who)) return;
  const buttons = container.querySelectorAll('[data-who]');
  buttons.forEach(button => {
    const selected = button.dataset.who === who;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}
document.querySelectorAll('#whoChoices [data-who]').forEach(button => button.onclick = () => {
  if (button.disabled) return;
  S.who = button.dataset.who;
  setWho(S.who, $('whoChoices'));
  updateCropGuides();
});
document.querySelectorAll('#editorWho [data-who]').forEach(button => button.onclick = () => {
  if (button.disabled) return;
  S.editorWho = button.dataset.who;
  S.who = S.editorWho;
  setWho(S.editorWho, $('editorWho'));
  setWho(S.who, $('whoChoices'));
  $('previewWho').textContent = S.editorWho === 'me' ? 'JUST ME' : S.editorWho === 'partner' ? 'PARTNER' : 'TOGETHER';
  updateCropGuides();
  renderProgress();
  render();
});
const sleep = duration => new Promise(resolve => setTimeout(resolve, duration));
function normalizeWho(who, isHost) {
  if (who === 'together') return 'together';
  return who === 'me' ? (isHost ? 'host' : 'guest') : (isHost ? 'guest' : 'host');
}
function editorWhoForCapture(who) {
  if (who === 'together') return 'together';
  return who === (S.host ? 'host' : 'guest') ? 'me' : 'partner';
}
async function runCapture({ timer, n, filter, who }) {
  if (S.busy) return;
  S.busy = true;
  const run = ++S.captureRun;
  $('bSnap').disabled = true;
  selectFilter(FILTERS[filter] ? filter : 'Original');
  S.shotCount = Math.min(6, Math.max(1, Number(n) || 1));
  document.querySelectorAll('[data-count]').forEach(button => {
    const selected = Number(button.dataset.count) === S.shotCount;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  S.editorWho = editorWhoForCapture(who);
  S.who = S.editorWho;
  setWho(S.who, $('whoChoices'));
  setWho(S.editorWho, $('editorWho'));
  $('previewWho').textContent = S.editorWho === 'me' ? 'JUST ME' : S.editorWho === 'partner' ? 'PARTNER' : 'TOGETHER';
  updateCountLabels();
  $('editor').hidden = true;
  $('captureView').hidden = false;
  S.shots = [];
  S.stickers = [];
  S.selectedSticker = -1;
  renderProgress();
  const countdown = Math.min(30, Math.max(0, Number(timer) || 0));
  for (let index = 0; index < S.shotCount; index++) {
    for (let seconds = countdown; seconds > 0; seconds--) {
      $('count').innerHTML = `<span>${seconds}</span>`;
      await sleep(1000);
      if (run !== S.captureRun) return;
    }
    if (run !== S.captureRun) return;
    $('count').innerHTML = '';
    $('flash').classList.add('on');
    S.shots.push(capture());
    renderProgress();
    await sleep(60);
    if (run !== S.captureRun) return;
    $('flash').classList.remove('on');
    if (index < S.shotCount - 1) {
      $('count').innerHTML = '<span class="next-pose">Next pose</span>';
      await sleep(1200);
      if (run !== S.captureRun) return;
    }
  }
  $('count').innerHTML = '';
  S.busy = false;
  $('bSnap').disabled = false;
  render();
  $('captureView').hidden = true;
  $('editor').hidden = false;
  selectTab('templatesTab');
  $('editor').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function startCapture() {
  if (S.busy) return;
  if (!S.solo && S.who !== 'me' && $('v2').readyState < 2) {
    toast('Wait until your partner’s camera is connected, or choose Just me.');
    return;
  }
  const request = {
    timer: Number($('timer').value),
    n: S.shotCount,
    filter: S.filter,
    who: normalizeWho(S.who, S.host)
  };
  if (S.solo) runCapture(request);
  else socket.emit('snap', request);
}
$('bSnap').onclick = startCapture;
socket.on('snap', runCapture);

function cover(context, video, x, y, width, height, mirror) {
  if (!video.videoWidth) return;
  const scale = Math.max(width / video.videoWidth, height / video.videoHeight);
  const sourceWidth = width / scale, sourceHeight = height / scale;
  const sourceX = (video.videoWidth - sourceWidth) / 2, sourceY = (video.videoHeight - sourceHeight) / 2;
  context.save();
  if (mirror) {
    context.translate(x + width, y);
    context.scale(-1, 1);
    context.drawImage(video, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, width, height);
  } else context.drawImage(video, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
  context.restore();
}
function capture() {
  const makeFrame = (video, mirror) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const context = canvas.getContext('2d');
    context.fillStyle = '#272333';
    context.fillRect(0, 0, 1280, 720);
    cover(context, video, 0, 0, 1280, 720, mirror);
    return canvas;
  };
  const local = makeFrame($('v1'), S.facing === 'user');
  if (S.solo) return { host: local, guest: null };
  const remote = makeFrame($('v2'), false);
  return S.host ? { host: local, guest: remote } : { host: remote, guest: local };
}

function getTemplate() { return TEMPLATES.find(template => template.id === S.template) || TEMPLATES[0]; }
function drawBackground(context, width, height, template) {
  context.fillStyle = S.customBackground ? $('bgColor').value : template.background;
  context.fillRect(0, 0, width, height);
  if (template.style === 'plaid' || template.style === 'gingham') {
    context.save();
    context.globalAlpha = template.style === 'plaid' ? .13 : .18;
    context.fillStyle = template.style === 'plaid' ? '#fff' : '#d72b3b';
    for (let x = 0; x < width; x += 22) context.fillRect(x, 0, 8, height);
    for (let y = 0; y < height; y += 22) context.fillRect(0, y, width, 8);
    context.restore();
  }
  if (template.style === 'blue-stripe') {
    context.save(); context.globalAlpha = .23; context.fillStyle = '#8dbed6';
    for (let x = 0; x < width; x += 28) context.fillRect(x, 0, 13, height);
    context.restore();
  }
  if (S.backgroundImage && S.backgroundImage.complete) {
    const image = S.backgroundImage, scale = Math.max(width / image.width, height / image.height);
    const imageWidth = image.width * scale, imageHeight = image.height * scale;
    context.drawImage(image, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight);
    context.fillStyle = template.background;
    context.globalAlpha = .24;
    context.fillRect(0, 0, width, height);
    context.globalAlpha = 1;
  }
}
function drawImageEffects(context, x, y, width, height, template) {
  const adjustment = S.adjustments, look = FILTERS[S.filter];
  const temperature = adjustment.temperature + look.temperature;
  const tint = adjustment.tint + look.tint;
  const colorWash = (amount, positive, negative) => {
    if (!amount) return;
    context.fillStyle = amount > 0 ? positive : negative;
    context.globalAlpha = Math.min(.25, Math.abs(amount) / 180);
    context.fillRect(x, y, width, height);
    context.globalAlpha = 1;
  };
  colorWash(temperature, '#ff9b50', '#72bde8');
  colorWash(tint, '#ec66a7', '#68bd91');
  const fade = Math.min(75, adjustment.fade + look.fade);
  if (fade) {
    context.fillStyle = '#fff';
    context.globalAlpha = fade / 250;
    context.fillRect(x, y, width, height);
    context.globalAlpha = 1;
  }
  const vignette = Math.min(85, adjustment.vignette + look.vignette);
  if (vignette) {
    const gradient = context.createRadialGradient(x + width / 2, y + height / 2, Math.min(width, height) * .2, x + width / 2, y + height / 2, Math.max(width, height) * .72);
    gradient.addColorStop(0, 'rgba(0,0,0,0)');
    gradient.addColorStop(1, `rgba(20,8,18,${vignette / 100})`);
    context.fillStyle = gradient;
    context.fillRect(x, y, width, height);
  }
  const grain = Math.min(70, adjustment.grain + look.grain);
  if (grain) {
    context.save();
    context.globalAlpha = grain / 130;
    context.globalCompositeOperation = 'soft-light';
    for (let gy = y; gy < y + height; gy += 10) {
      for (let gx = x; gx < x + width; gx += 10) {
        context.fillStyle = Math.random() > .5 ? '#fff' : '#503848';
        context.fillRect(gx, gy, 2, 2);
      }
    }
    context.restore();
  }
  if (template.style === 'bridesmaid') {
    context.fillStyle = 'rgba(111,36,35,.18)';
    context.fillRect(x, y, width, height);
  }
}
function drawSharpenedPhoto(context, shot, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height) {
  const strength = S.adjustments.sharpness / 100 * .32;
  if (!strength || width < 3 || height < 3) {
    context.drawImage(shot, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
    return;
  }
  const image = document.createElement('canvas');
  image.width = Math.max(1, Math.round(width));
  image.height = Math.max(1, Math.round(height));
  const imageContext = image.getContext('2d', { willReadFrequently: true });
  imageContext.filter = cssFilter();
  imageContext.drawImage(shot, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, image.width, image.height);
  imageContext.filter = 'none';
  const pixels = imageContext.getImageData(0, 0, image.width, image.height);
  const source = pixels.data, sharpened = new Uint8ClampedArray(source), stride = image.width * 4;
  for (let py = 1; py < image.height - 1; py++) {
    for (let px = 1; px < image.width - 1; px++) {
      const index = (py * image.width + px) * 4;
      for (let channel = 0; channel < 3; channel++) {
        const neighbors = source[index - 4 + channel] + source[index + 4 + channel] +
          source[index - stride + channel] + source[index + stride + channel];
        sharpened[index + channel] = source[index + channel] +
          (source[index + channel] * 4 - neighbors) * strength;
      }
    }
  }
  pixels.data.set(sharpened);
  imageContext.putImageData(pixels, 0, 0);
  context.filter = 'none';
  context.drawImage(image, x, y, width, height);
}
function drawPhoto(context, shot, x, y, width, height, template, film = false) {
  const frame = Math.max(0, Number($('borderWidth').value));
  context.fillStyle = S.customBorder ? $('borderColor').value : template.border;
  context.fillRect(x, y, width, height);
  if (template.style === 'doodle-light' || template.style === 'doodle-dark') {
    context.save();
    context.strokeStyle = template.accent;
    context.lineWidth = 2;
    context.setLineDash([6, 4]);
    context.strokeRect(x + 2, y + 2, width - 4, height - 4);
    context.restore();
  }
  if (template.style === 'stamp' || template.style === 'red-frame') {
    context.save();
    context.strokeStyle = template.accent;
    context.lineWidth = template.style === 'stamp' ? 8 : 5;
    context.setLineDash(template.style === 'stamp' ? [2, 6] : []);
    context.strokeRect(x + 4, y + 4, width - 8, height - 8);
    context.restore();
  }
  if (template.style === 'lovely') {
    context.save(); context.strokeStyle = template.accent; context.lineWidth = 2;
    context.beginPath(); context.roundRect(x + 2, y + 2, width - 4, height - 4, 12); context.stroke(); context.restore();
  }
  if (template.style === 'gingham') {
    context.save(); context.strokeStyle = '#fff'; context.lineWidth = 5; context.strokeRect(x + 2, y + 2, width - 4, height - 4); context.restore();
  }
  if (template.style === 'film-mono' || template.style === 'film-dark') {
    context.fillStyle = template.background;
    context.fillRect(x, y, 13, height);
    context.fillRect(x + width - 13, y, 13, height);
    for (let hole = y + 7; hole < y + height; hole += 19) {
      context.fillStyle = template.accent;
      context.fillRect(x + 3, hole, 7, 10);
      context.fillRect(x + width - 10, hole, 7, 10);
    }
  }
  const inset = frame + (film ? 12 : 0);
  const imageX = x + inset, imageY = y + inset, imageWidth = Math.max(1, width - inset * 2), imageHeight = Math.max(1, height - inset * 2);
  const sources = S.editorWho === 'together' && shot.guest
    ? [shot.host, shot.guest]
    : [shotForWho(shot, S.editorWho)];
  sources.forEach((source, index) => {
    const pieceX = imageX + index * imageWidth / sources.length;
    const pieceWidth = imageWidth / sources.length;
    const scale = Math.max(pieceWidth / source.width, imageHeight / source.height);
    const sourceWidth = pieceWidth / scale, sourceHeight = imageHeight / scale;
    context.save();
    if (S.adjustments.sharpness) {
      drawSharpenedPhoto(context, source, (source.width - sourceWidth) / 2, (source.height - sourceHeight) / 2, sourceWidth, sourceHeight, pieceX, imageY, pieceWidth, imageHeight);
    } else {
      context.filter = cssFilter();
      context.drawImage(source, (source.width - sourceWidth) / 2, (source.height - sourceHeight) / 2, sourceWidth, sourceHeight, pieceX, imageY, pieceWidth, imageHeight);
    }
    context.restore();
  });
  if (sources.length === 2) {
    context.strokeStyle = S.customBorder ? $('borderColor').value : template.border;
    context.lineWidth = Math.max(1, frame / 3);
    context.beginPath();
    context.moveTo(imageX + imageWidth / 2, imageY);
    context.lineTo(imageX + imageWidth / 2, imageY + imageHeight);
    context.stroke();
  }
  drawImageEffects(context, imageX, imageY, imageWidth, imageHeight, template);
}
function shotForWho(shot, who) {
  const selected = who === 'me'
    ? (S.host ? shot.host : shot.guest)
    : who === 'partner'
      ? (S.host ? shot.guest : shot.host)
      : null;
  if (selected) return selected;
  if (who !== 'together' || !shot.guest) return shot.host || shot.guest;
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 640;
  const context = canvas.getContext('2d');
  cover(context, shot.host, 0, 0, 640, 640, false);
  cover(context, shot.guest, 640, 0, 640, 640, false);
  return canvas;
}
function fontFamily() {
  const style = $('fontStyle').value;
  return style === 'serif' ? 'Georgia,serif' : style === 'script' ? '"Segoe Script",cursive' : style === 'mono' ? '"Courier New",monospace' : 'system-ui,sans-serif';
}
function drawHeader(context, template, width, y) {
  const title = $('topText').value.trim() || $('eventTitle').value.trim() || $('names').value.trim() || TEMPLATE_COPY[template.id][0];
  context.fillStyle = template.foreground;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  const mono = template.style.startsWith('receipt') || template.style === 'film-mono';
  const serif = ['lovely', 'stamp', 'bridesmaid', 'forever'].includes(template.style);
  context.font = `${serif ? 'italic ' : ''}600 ${mono ? 24 : 28}px ${serif && $('fontStyle').value === 'sans' ? 'Georgia,serif' : fontFamily()}`;
  context.fillText(title, width / 2, y, width - 62);
}
function drawFooter(context, template, width, y) {
  const details = [];
  const customBottom = $('bottomText').value.trim();
  if (customBottom) details.push(customBottom);
  else details.push(TEMPLATE_COPY[template.id][1]);
  if ($('names').value.trim() && !$('topText').value.trim()) details.push($('names').value.trim());
  if ($('showDate').checked) details.push(new Date().toLocaleDateString(undefined, { dateStyle: 'medium' }));
  if ($('showTime').checked) details.push(new Date().toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }));
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = template.foreground;
  const mono = template.style.startsWith('receipt');
  context.font = `${mono ? '15px "Courier New",monospace' : `500 17px ${fontFamily()}`}`;
  context.fillText(details.join('  ·  '), width / 2, y, width - 58);
  if (template.style === 'player') {
    context.fillStyle = '#858585';
    context.fillRect(width * .18, y + 25, width * .64, 2);
    context.fillStyle = template.accent;
    context.beginPath(); context.arc(width / 2, y + 43, 9, 0, Math.PI * 2); context.fill();
    context.fillStyle = template.background;
    context.beginPath(); context.moveTo(width / 2 - 2, y + 38); context.lineTo(width / 2 + 4, y + 43); context.lineTo(width / 2 - 2, y + 48); context.fill();
  }
  if (template.style.startsWith('receipt')) {
    context.save(); context.setLineDash([4, 4]); context.strokeStyle = template.foreground; context.beginPath(); context.moveTo(36, y - 22); context.lineTo(width - 36, y - 22); context.stroke(); context.restore();
    if (template.style === 'receipt') {
      context.fillStyle = template.foreground;
      context.fillRect(width - 78, y + 3, 38, 38);
      context.fillStyle = template.background;
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          if ((row * 3 + col * 2) % 4 < 2) context.fillRect(width - 75 + col * 7, y + 6 + row * 7, 5, 5);
        }
      }
    } else {
      context.fillStyle = template.foreground;
      for (let bar = 0; bar < 18; bar++) {
        const x = 38 + bar * 5;
        if (bar % 3 !== 1) context.fillRect(x, y + 4, bar % 2 ? 2 : 3, 20);
      }
    }
  }
  if (template.style === 'gingham') {
    const centerX = width - 53, centerY = y - 12;
    context.save();
    context.fillStyle = '#c92d38';
    context.beginPath();
    context.moveTo(centerX, centerY + 13);
    context.bezierCurveTo(centerX - 29, centerY - 5, centerX - 18, centerY - 23, centerX, centerY - 13);
    context.bezierCurveTo(centerX + 18, centerY - 23, centerX + 29, centerY - 5, centerX, centerY + 13);
    context.fill();
    context.fillStyle = '#527b45';
    context.beginPath();
    context.ellipse(centerX, centerY - 15, 5, 11, 0, 0, Math.PI * 2);
    context.ellipse(centerX - 8, centerY - 12, 4, 8, -.8, 0, Math.PI * 2);
    context.ellipse(centerX + 8, centerY - 12, 4, 8, .8, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
}
function drawStickers(context, width, height) {
  S.stickers.forEach((sticker, index) => {
    const size = sticker.size * width / 560, x = sticker.x * width, y = sticker.y * height;
    context.save();
    context.translate(x, y);
    context.rotate(sticker.rotation * Math.PI / 180);
    if (sticker.image && sticker.image.complete) context.drawImage(sticker.image, -size / 2, -size / 2, size, size);
    else {
      context.font = `${size}px "Segoe UI Symbol",serif`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = '#b33d6e';
      context.fillText(sticker.text, 0, 0);
    }
    if (index === S.selectedSticker) {
      context.strokeStyle = '#bb4776';
      context.lineWidth = 2;
      context.setLineDash([5, 4]);
      context.strokeRect(-size * .58, -size * .58, size * 1.16, size * 1.16);
    }
    context.restore();
  });
}
function drawStrip(context, x, width, height, template) {
  context.save();
  context.translate(x, 0);
  context.scale(width / 600, height / 1800);
  drawBackground(context, 600, 1800, template);
  const side = 40, headerHeight = 146, footerHeight = 94;
  const gap = Math.max(0, Number($('spacing').value));
  const film = template.style === 'film-dark' || template.style === 'film-mono';
  const slotHeight = (1800 - side * 2 - headerHeight - footerHeight - gap * (S.shots.length - 1)) / S.shots.length;
  if (film) {
    context.fillStyle = template.foreground;
    context.font = '12px system-ui,sans-serif';
    context.fillText('▪', 18, 24);
    context.fillText('▪', 576, 24);
  }
  if (template.style === 'receipt' || template.style === 'receipt-classic') {
    context.save(); context.setLineDash([5, 4]); context.strokeStyle = template.foreground; context.beginPath(); context.moveTo(side, side + 39); context.lineTo(600 - side, side + 39); context.stroke(); context.restore();
  }
  drawHeader(context, template, 600, side + 53);
  S.shots.forEach((shot, index) => {
    const y = side + headerHeight + index * (slotHeight + gap);
    drawPhoto(context, shot, side, y, 600 - side * 2, slotHeight, template, film);
  });
  drawFooter(context, template, 600, 1800 - side - 27);
  drawStickers(context, 600, 1800);
  context.restore();
}
function render() {
  if (!S.shots.length) return;
  const canvas = $('result'), context = canvas.getContext('2d'), template = getTemplate();
  const copies = S.printSize === '4x6' ? 2 : 1;
  canvas.width = 600 * copies;
  canvas.height = 1800;
  $('printIndicator').textContent = S.printSize === '4x6' ? '4 × 6 IN · 2 STRIPS' : '2 × 6 IN';
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  for (let index = 0; index < copies; index++) drawStrip(context, index * 600, 600, 1800, template);
}
function renderProgress() {
  const holder = $('shotProgress');
  if (!holder) return;
  holder.replaceChildren();
  for (let index = 0; index < S.shotCount; index++) {
    const frame = document.createElement('div');
    frame.className = 'progress-shot' + (S.shots[index] ? ' complete' : '');
    const label = document.createElement('span');
    label.textContent = String(index + 1).padStart(2, '0');
    frame.append(label);
    if (S.shots[index]) {
      const canvas = document.createElement('canvas');
      canvas.width = 120;
      canvas.height = 68;
      const context = canvas.getContext('2d');
      const image = shotForWho(S.shots[index], S.editorWho);
      const scale = Math.max(canvas.width / image.width, canvas.height / image.height);
      const sourceWidth = canvas.width / scale;
      const sourceHeight = canvas.height / scale;
      context.drawImage(image, (image.width - sourceWidth) / 2, (image.height - sourceHeight) / 2, sourceWidth, sourceHeight, 0, 0, canvas.width, canvas.height);
      frame.append(canvas);
      frame.append(label);
    }
    holder.append(frame);
  }
  const completed = Math.min(S.shots.length, S.shotCount);
  $('progressText').textContent = `${completed} of ${S.shotCount} ${S.shotCount === 1 ? 'shot' : 'shots'} cropped`;
}
function updateCropGuides() {
  const slotHeight = (1800 - 80 - 146 - 94 - 16 * (S.shotCount - 1)) / S.shotCount;
  const together = S.who === 'together';
  const aspect = 520 / slotHeight / (together ? 2 : 1);
  document.querySelectorAll('.camera-tile').forEach(tile => {
    const bounds = tile.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const tileAspect = bounds.width / bounds.height;
    let width = aspect * .84 / tileAspect;
    let height = .84;
    if (width > .94) {
      width = .94;
      height = width * tileAspect / aspect;
    }
    tile.style.setProperty('--crop-width', `${Math.min(.94, width) * 100}%`);
    tile.style.setProperty('--crop-height', `${Math.min(.94, height) * 100}%`);
  });
}

function renderTemplateCards() {
  $('templateGrid').innerHTML = TEMPLATES.map(template =>
    `<button class="template-card${template.id === S.template ? ' selected' : ''}" type="button" data-template="${template.id}" aria-pressed="${template.id === S.template}">
      <span class="template-swatch" data-style="${template.style}" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="template-name">${template.name}</span>
    </button>`
  ).join('');
}
renderTemplateCards();
$('templateGrid').onclick = event => {
  const card = event.target.closest('[data-template]');
  if (!card) return;
  S.template = card.dataset.template;
  $('topText').placeholder = TEMPLATE_COPY[S.template][0];
  $('bottomText').placeholder = TEMPLATE_COPY[S.template][1];
  document.querySelectorAll('.template-card').forEach(button => {
    const selected = button === card;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  render();
};

function selectTab(id) {
  document.querySelectorAll('.editor-tab').forEach(button => {
    const active = button.dataset.tab === id;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.editor-panel').forEach(panel => {
    const active = panel.id === id;
    panel.hidden = !active;
    panel.classList.toggle('active', active);
  });
}
document.querySelectorAll('.editor-tab').forEach(button => button.onclick = () => selectTab(button.dataset.tab));

document.querySelectorAll('[data-adjust]').forEach(input => input.addEventListener('input', () => {
  S.adjustments[input.id] = Number(input.value);
  $(`${input.id}Out`).textContent = ['brightness', 'contrast', 'saturation'].includes(input.id) ? `${input.value}%` : input.value;
  applyFilter();
  render();
}));
['topText', 'bottomText', 'eventTitle', 'names', 'fontStyle', 'bgColor', 'borderColor', 'spacing', 'borderWidth', 'showDate', 'showTime'].forEach(id => {
  $(id).addEventListener('input', () => {
    if (id === 'bgColor') S.customBackground = true;
    if (id === 'borderColor') S.customBorder = true;
    if (id === 'spacing') $('spacingOut').textContent = $(id).value;
    if (id === 'borderWidth') $('borderOut').textContent = $(id).value;
    render();
  });
});
$('printSize').onchange = () => {
  S.printSize = $('printSize').value;
  render();
};
$('bgUpload').onchange = event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) return toast('Choose a JPG, PNG, or WebP under 10 MB.');
  const image = new Image();
  image.onload = () => { S.backgroundImage = image; S.customBackground = true; render(); };
  image.onerror = () => toast('That background image could not be opened.');
  image.src = URL.createObjectURL(file);
};
function addSticker(text, image) {
  S.stickers.push({ text: text || '', image: image || null, x: .5, y: .5, size: Number($('stickerSize').value), rotation: Number($('stickerRotate').value) });
  S.selectedSticker = S.stickers.length - 1;
  render();
}
$('addSticker').onclick = () => addSticker($('stickerChoice').value);
$('stickerUpload').onchange = event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  if (!['image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) return toast('Choose a PNG or WebP under 5 MB.');
  const image = new Image();
  image.onload = () => addSticker('', image);
  image.onerror = () => toast('That sticker image could not be opened.');
  image.src = URL.createObjectURL(file);
};
function updateSticker() {
  const sticker = S.stickers[S.selectedSticker];
  if (!sticker) return;
  sticker.size = Number($('stickerSize').value);
  sticker.rotation = Number($('stickerRotate').value);
  render();
}
$('stickerSize').oninput = updateSticker;
$('stickerRotate').oninput = updateSticker;
$('deleteSticker').onclick = () => {
  if (S.selectedSticker < 0) return;
  S.stickers.splice(S.selectedSticker, 1);
  S.selectedSticker = -1;
  render();
};

const resultCanvas = $('result');
let draggingSticker = false;
resultCanvas.addEventListener('pointerdown', event => {
  const bounds = resultCanvas.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width * resultCanvas.width;
  const localX = S.printSize === '4x6' ? x % 600 : x;
  const y = (event.clientY - bounds.top) / bounds.height * resultCanvas.height;
  S.selectedSticker = -1;
  for (let index = S.stickers.length - 1; index >= 0; index--) {
    const sticker = S.stickers[index];
    const radius = sticker.size * resultCanvas.width / 560 * .7;
    if (Math.abs(localX - sticker.x * 600) <= radius && Math.abs(y - sticker.y * resultCanvas.height) <= radius) {
      S.selectedSticker = index;
      draggingSticker = true;
      resultCanvas.setPointerCapture(event.pointerId);
      $('stickerSize').value = sticker.size;
      $('stickerRotate').value = sticker.rotation;
      break;
    }
  }
  render();
});
resultCanvas.addEventListener('pointermove', event => {
  if (!draggingSticker || !S.stickers[S.selectedSticker]) return;
  const bounds = resultCanvas.getBoundingClientRect(), sticker = S.stickers[S.selectedSticker];
  const x = (event.clientX - bounds.left) / bounds.width * resultCanvas.width;
  sticker.x = Math.min(1, Math.max(0, (S.printSize === '4x6' ? x % 600 : x) / 600));
  sticker.y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
  render();
});
resultCanvas.addEventListener('pointerup', () => { draggingSticker = false; });
resultCanvas.addEventListener('pointercancel', () => { draggingSticker = false; });

$('closeM').onclick = () => {
  $('editor').hidden = true;
  $('captureView').hidden = false;
  updateCropGuides();
  $('captureView').scrollIntoView({ behavior: 'smooth', block: 'start' });
};
$('retake').onclick = () => {
  $('editor').hidden = true;
  $('captureView').hidden = false;
  updateCropGuides();
  $('captureView').scrollIntoView({ behavior: 'smooth', block: 'start' });
};
function download(type, extension) {
  const selected = S.selectedSticker;
  if (selected >= 0) {
    S.selectedSticker = -1;
    render();
  }
  $('result').toBlob(blob => {
    S.selectedSticker = selected;
    render();
    if (!blob) return toast('Could not export this image.');
    const link = document.createElement('a'), url = URL.createObjectURL(blob);
    link.href = url;
    link.download = `alondra-${Date.now()}.${extension}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }, type, .95);
}
$('dlPng').onclick = () => download('image/png', 'png');
$('dlJpg').onclick = () => download('image/jpeg', 'jpg');
updateCountLabels();
applyFilter();
window.addEventListener('resize', updateCropGuides);
