(() => {
  const sections = [...document.querySelectorAll('.print-series')];
  if (!sections.length || !CSS.supports('perspective', '900px')) return;
  const viewport = document.querySelector('.gallery-room');
  const world = document.querySelector('.room-world');
  const architecture = document.querySelector('.room-architecture');
  const keys = new Set();
  const touchQuery = matchMedia('(pointer: coarse)');
  const touchPreview = new URLSearchParams(location.search).get('preview') === 'mobile';
  let touchMode = touchPreview || touchQuery.matches;
  const controls = document.querySelector('.room-controls');
  const roomNavigation = document.querySelector('.room-navigation');
  const roomButtons = [...roomNavigation.querySelectorAll('[data-room-step]')];
  let journey = null;
  const transitionCover = document.querySelector('.room-transition');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const hint = document.querySelector('.room-view-hint');
  const camera = { x: 0, z: 200, yaw: 0, pitch: 0 };
  let perspective = 900, previous = 0, selectedSeries = 0;
  let buildingRoom = 0;
  const roomSurfaces = sections.map(() => []);
  function surface(kind, width, height, x, y, z, rotation) {
    const el = document.createElement('div');
    el.className = `room-surface room-${kind}`;
    Object.assign(el.style, { width: `${width}px`, height: `${height}px`, transform: `translate3d(${x}px,${y}px,${z}px) ${rotation} translate(-50%,-50%)` });
    architecture.append(el);
    roomSurfaces[buildingRoom].push(el);
    return el;
  }
  let halfWidth = 1680, backZ = -1300;
  const rooms = [];
  function roomName(number) {
    const small = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    if (number < 20) return small[number];
    if (number < 100) return ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'][Math.floor(number / 10)] + (number % 10 ? '-' + small[number % 10] : '');
    return roomName(Math.floor(number / 100)) + ' hundred' + (number % 100 ? ' ' + roomName(number % 100) : '');
  }
  const doorX = 0, doorHalfWidth = 300;
  const gap = 80, doorMargin = 60, printScale = .85;
  const scaleFor = print => Number(print.dataset.hangScale) || printScale;
  const printWidth = print => print.offsetWidth * scaleFor(print);
  let roomDepth = 2500;
  sections.forEach((section, i) => {
    world.append(section);
    section.querySelectorAll('.print-open, .work-read').forEach(link => {
      link.addEventListener('focus', () => {
        if (touchMode || !link.matches(':focus-visible')) return;
        setActiveRoom(i);
        const room = rooms[i];
        const print = link.closest('.print');
        const x = +print.dataset.x, z = +print.dataset.z, angle = +print.dataset.angle;
        if (angle === 0) { camera.x = x; camera.z = backZ + 1250; camera.yaw = 0; }
        else if (angle === 180) { camera.x = x; camera.z = room.rearZ - 1250; camera.yaw = Math.PI; }
        else { camera.x = room.x + (angle === 90 ? -halfWidth + 1250 : halfWidth - 1250); camera.z = z; camera.yaw = angle === 90 ? -Math.PI / 2 : Math.PI / 2; }
        camera.pitch = 0; render();
      });
    });
  });
  function measure(section, index) {
    const prints = [...section.querySelectorAll('.print')];
    const walls = ['front', 'left', 'right', 'rear'];
    const automatic = prints.filter(print => !walls.includes(print.dataset.wall));
    const onWall = wall => prints.filter(print => print.dataset.wall === wall);
    const back = Math.ceil(automatic.length / 3);
    const left = Math.ceil((automatic.length - back) / 2);
    const groups = [
      [[...onWall('front'), ...automatic.slice(0, back)], 0],
      [[...onWall('left'), ...automatic.slice(back, back + left)], 90],
      [[...onWall('right'), ...automatic.slice(back + left)], -90],
      [onWall('rear'), 180]
    ];

    // Reserve the same central doorway bay on both end walls in every room.
    const banks = groups.map(([works], group) => {
      if (group !== 0 && group !== 3) return [];
      const split = Math.ceil(works.length / 2);
      return [works.slice(0, split), works.slice(split)];
    });
    // Fit the hanging to fixed walls instead of enlarging the architecture.
    const fit = (works, available) => {
      const total = works.reduce((sum, print) => sum + printWidth(print), 0);
      const factor = Math.min(1, (available - Math.max(0, works.length - 1) * gap) / (total || 1));
      works.forEach(print => { print.dataset.hangScale = scaleFor(print) * factor; });
    };
    groups.forEach(([works], group) => {
      if (group === 0 && index === sections.length - 1) fit(works, halfWidth * 2 - 360);
      else if (group === 0 || group === 3) banks[group].forEach(bank => fit(bank, halfWidth - doorHalfWidth - doorMargin - 80));
      else fit(works, roomDepth - 360);
    });
    const totals = groups.map(([works]) => works.reduce((sum, print) => sum + printWidth(print), 0) + Math.max(0, works.length - 1) * gap);
    return { prints, groups, totals, banks };
  }
  function arrange(layout, index) {
    buildingRoom = index;
    const { prints, groups, totals, banks } = layout;
    const depth = roomDepth;
    const rearZ = 1200 - index * depth;
    const frontZ = rearZ - depth;
    const centerZ = (frontZ + rearZ) / 2;
    rooms.push({ x: 0, halfWidth, backZ: frontZ, rearZ });
    // Hang frame centres at eye level, independently of captions and wall text.
    const centreHeight = print => (print.querySelector('.print-open')?.offsetHeight || print.offsetHeight) / 2;
    const floorY = 720;
    const topY = -650;
    // Rooms repeat along the viewing direction; shared walls have aligned openings.
    function endWall(z, rear, doorway) {
      const rotation = rear ? 'rotateY(180deg)' : '';
      if (!doorway) {
        surface('wall', halfWidth * 2, floorY - topY, 0, (floorY + topY) / 2, z, rotation);
        return;
      }
      const wingWidth = halfWidth - doorHalfWidth;
      [-1, 1].forEach(side => surface('wall', wingWidth, floorY - topY,
        side * (doorHalfWidth + wingWidth / 2), (floorY + topY) / 2, z, rotation).classList.add('room-door-wing'));
      [-1, 1].forEach(side => surface('door-jamb', 1, floorY + 300,
        side * doorHalfWidth, (floorY - 300) / 2, z, rotation));
      surface('lintel', doorHalfWidth * 2, -300 - topY, doorX, (topY - 300) / 2, z, rotation);
      const label = surface('door-label', 560, 88, doorX, -370, z + (rear ? -5 : 5), rotation);
      label.textContent = roomName(index + (rear ? 0 : 2));
    }
    endWall(frontZ, false, index < sections.length - 1);
    endWall(rearZ, true, index > 0);
    surface('wall', depth, floorY - topY, -halfWidth, (floorY + topY) / 2, centerZ, 'rotateY(90deg)');
    surface('wall', depth, floorY - topY, halfWidth, (floorY + topY) / 2, centerZ, 'rotateY(-90deg)');
    surface('floor', halfWidth * 2, depth, 0, floorY, centerZ, 'rotateX(90deg)');
    groups.forEach(([works, angle], group) => {
      let offset = -totals[group] / 2;
      works.forEach(print => {
        let center = offset + printWidth(print) / 2;
        if ((angle === 0 && index < sections.length - 1) || angle === 180) {
          const bankIndex = banks[group][0].includes(print) ? 0 : 1;
          const bank = banks[group][bankIndex];
          const before = bank.slice(0, bank.indexOf(print)).reduce((sum, work) => sum + printWidth(work) + gap, 0);
          center = (bankIndex === 0 ? -1 : 1) * (doorHalfWidth + doorMargin + before + printWidth(print) / 2);
        }
        const isStatement = print.classList.contains('frame-statement');
        const x = isStatement ? 0 : angle === 0 ? center : angle === 180 ? -center : angle === 90 ? -halfWidth + 4 : halfWidth - 4;
        const z = angle === 0 ? frontZ + 4 : angle === 180 ? rearZ - 4 : centerZ + (angle === 90 ? -center : center);
        Object.assign(print.dataset, { x, z, angle });
        const hangingScale = scaleFor(print);
        const y = isStatement ? (topY + floorY) / 2 : -45 + hangingScale * (print.offsetHeight / 2 - centreHeight(print));
        print.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateY(${angle}deg) scale(${hangingScale}) translate(-50%,-50%)`;
        offset += printWidth(print) + gap;
      });
    });
  }

  function reset() { Object.assign(camera, { x: rooms[selectedSeries].x, z: touchMode ? (backZ + rooms[selectedSeries].rearZ) / 2 : rooms[selectedSeries].rearZ - 1000, yaw: 0, pitch: 0 }); keys.clear(); render(); }
  function setActiveRoom(i) {
    selectedSeries = i;
    ({ halfWidth, backZ } = rooms[i]);
    updateRoomNavigation();
    updateVisibleRooms();
  }
  function updateVisibleRooms() {
    const visibleRoom = journey?.unloaded ? -1 : selectedSeries;
    // Release the outgoing room before mounting the destination, in either direction.
    sections.forEach((section, index) => {
      if (!touchMode || index === visibleRoom) return;
      section.hidden = true;
      roomSurfaces[index].forEach(surface => { surface.hidden = true; });
      section.querySelectorAll('img').forEach(image => {
        image.dataset.desktopSrc ||= image.getAttribute('src');
        image.removeAttribute('src');
      });
    });
    sections.forEach((section, index) => {
      if (touchMode && index !== visibleRoom) return;
      section.hidden = false;
      roomSurfaces[index].forEach(surface => { surface.hidden = false; });
      section.querySelectorAll('img').forEach(image => {
        image.dataset.desktopSrc ||= image.getAttribute('src');
        const source = touchMode ? image.dataset.mobileSrc : image.dataset.desktopSrc;
        if (source && image.getAttribute('src') !== source) image.setAttribute('src', source);
      });
    });
  }
  function updateRoomNavigation() {
    roomButtons.forEach(button => {
      const target = selectedSeries + Number(button.dataset.roomStep);
      button.hidden = target < 0 || target >= rooms.length;
      button.textContent = button.hidden ? '' : `go to ${roomName(target + 1)}`;
      button.disabled = !!journey;
    });
  }
  function goToRoom(direction) {
    const target = selectedSeries + direction;
    if (!touchMode || journey || inViewer() || target < 0 || target >= rooms.length) return;
    gesture = null;
    keys.clear();
    if (reducedMotion.matches) { select(target); return; }
    const yaw = direction > 0 ? 0 : Math.PI;
    const turn = Math.atan2(Math.sin(yaw - camera.yaw), Math.cos(yaw - camera.yaw));
    journey = { target, direction, elapsed: 0, fromZ: camera.z, toZ: (rooms[target].backZ + rooms[target].rearZ) / 2,
      fromYaw: camera.yaw, toYaw: camera.yaw + turn, fromPitch: camera.pitch };
    updateRoomNavigation();
    updateVisibleRooms();
  }
  roomButtons.forEach(button => button.addEventListener('click', () => goToRoom(Number(button.dataset.roomStep))));
  function advanceJourney(dt) {
    journey.elapsed += dt;
    const turn = Math.min(1, journey.elapsed / 1.2);
    const easedTurn = turn * turn * (3 - 2 * turn);
    camera.yaw = journey.fromYaw + (journey.toYaw - journey.fromYaw) * easedTurn;
    camera.pitch = journey.fromPitch * (1 - easedTurn);
    const walk = Math.max(0, Math.min(1, (journey.elapsed - 1.2) / 3));
    // Keep the camera safely away from wall planes. Fade through a brief
    // unloaded interval instead of moving through enormous near-camera layers.
    camera.x = 0;
    if (walk < .45) {
      camera.z = journey.fromZ - journey.direction * 180 * (walk / .45);
      transitionCover.style.opacity = String(Math.min(1, walk / .4));
    } else if (walk < .55) {
      transitionCover.style.opacity = '1';
      if (!journey.unloaded) { journey.unloaded = true; updateVisibleRooms(); }
    } else {
      if (selectedSeries !== journey.target) {
        journey.unloaded = false;
        camera.z = journey.toZ + journey.direction * 180;
        setActiveRoom(journey.target);
      }
      const arrival = (walk - .55) / .45;
      camera.z = journey.toZ + journey.direction * 180 * (1 - arrival);
      transitionCover.style.opacity = String(1 - arrival);
    }
    if (walk === 1) {
      const target = journey.target;
      journey = null;
      setActiveRoom(target);
    }
    render();
  }
  function select(i) { setActiveRoom(i); reset(); }
  function render() {
    world.style.transform = `translateZ(${perspective}px) rotateX(${camera.pitch}rad) rotateY(${camera.yaw}rad) translate3d(${-camera.x}px,0px,${-camera.z}px)`;
  }
  function resize() {
    // A wider, consistent vertical field of view makes nearby walls easier to read.
    perspective = viewport.clientHeight / (2 * Math.tan(70 * Math.PI / 360));
    viewport.style.perspective = `${perspective}px`;
    render();
  }
  window.addEventListener('resize', resize);
  const movement = new Set(['w', 'a', 's', 'd', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown']);
  const physicalKeys = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd' };
  const keyFor = event => physicalKeys[event.code] || event.key.toLowerCase();
  function inViewer() { return document.body.classList.contains('viewing-print'); }
  window.addEventListener('keydown', event => {
    if (touchMode || inViewer() || event.metaKey || event.ctrlKey || event.altKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName) || event.target.isContentEditable) return;
    const key = keyFor(event);
    if (movement.has(key)) { event.preventDefault(); keys.add(key); }
  });
  window.addEventListener('keyup', event => keys.delete(keyFor(event)));
  window.addEventListener('blur', () => keys.clear());
  document.addEventListener('visibilitychange', () => keys.clear());
  function updateTouchMode() {
    document.body.classList.toggle('room-touch', touchMode);
    controls.hidden = touchMode;
    roomNavigation.hidden = !touchMode;
    updateRoomNavigation();
    updateVisibleRooms();
    hint.textContent = touchMode ? 'swipe to look' : 'click a work to view';
  }
  touchQuery.addEventListener('change', event => {
    touchMode = touchPreview || event.matches; gesture = null; journey = null; keys.clear();
    transitionCover.style.opacity = '0';
    updateTouchMode(); reset(); resize();
  });
  let gesture = null, suppressClickUntil = 0;
  viewport.addEventListener('pointerdown', event => {
    if (journey || inViewer() || gesture || !event.isPrimary || (!['touch', 'pen'].includes(event.pointerType) && !(touchPreview && event.pointerType === 'mouse'))) return;
    // A finger still selects touch mode when a tablet has a trackpad attached.
    if (!touchMode) { touchMode = true; updateTouchMode(); reset(); resize(); }
    gesture = { id: event.pointerId, startX: event.clientX, startY: event.clientY, lastX: event.clientX, lastY: event.clientY, moved: false };
    suppressClickUntil = 0;
  });
  viewport.addEventListener('pointermove', event => {
    if (!gesture || event.pointerId !== gesture.id) return;
    if (!gesture.moved) {
      if (Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) < 8) return;
      gesture.moved = true;
      viewport.setPointerCapture(event.pointerId);
    }
    event.preventDefault();
    camera.yaw -= (event.clientX - gesture.lastX) * .004;
    camera.pitch = Math.max(-.7, Math.min(.7, camera.pitch + (event.clientY - gesture.lastY) * .004));
    gesture.lastX = event.clientX; gesture.lastY = event.clientY;
    render();
  });
  function finishGesture(event) {
    if (!gesture || event.pointerId !== gesture.id) return;
    if (gesture.moved) suppressClickUntil = performance.now() + 500;
    gesture = null;
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
  }
  viewport.addEventListener('pointerup', finishGesture);
  viewport.addEventListener('pointercancel', finishGesture);
  viewport.addEventListener('lostpointercapture', event => {
    if (event.target === viewport) finishGesture(event);
  });
  viewport.addEventListener('click', event => {
    if (journey || (event.detail !== 0 && performance.now() < suppressClickUntil)) {
      event.preventDefault(); event.stopImmediatePropagation();
    }
  }, true);
  window.addEventListener('blur', () => { gesture = null; });
  document.querySelectorAll('[data-move]').forEach(button => {
    button.addEventListener('pointerdown', event => { event.preventDefault(); keys.add(button.dataset.move); button.setPointerCapture(event.pointerId); });
    const stop = () => keys.delete(button.dataset.move);
    button.addEventListener('pointerup', stop); button.addEventListener('pointercancel', stop);
    button.addEventListener('click', event => { if (event.detail === 0) { keys.add(button.dataset.move); step(.12); keys.delete(button.dataset.move); render(); } });
  });
  function step(dt) {
    if (touchMode || inViewer()) { keys.clear(); return; }
    const has = (...values) => values.some(value => keys.has(value)) ? 1 : 0;
    camera.yaw += (has('arrowright') - has('arrowleft')) * dt * 1.2;
    camera.pitch = Math.max(-1.15, Math.min(1.15, camera.pitch + (has('arrowup') - has('arrowdown')) * dt * 1.2));
    let forward = has('w') - has('s');
    let side = has('d') - has('a');
    const length = Math.hypot(forward, side) || 1;
    forward /= length; side /= length;
    const speed = 1120;
    camera.x += (Math.sin(camera.yaw) * forward + Math.cos(camera.yaw) * side) * dt * speed;
    camera.z += (-Math.cos(camera.yaw) * forward + Math.sin(camera.yaw) * side) * dt * speed;
    const room = rooms[selectedSeries];
    camera.x = Math.max(-halfWidth + 240, Math.min(halfWidth - 240, camera.x));
    const inDoor = Math.abs(camera.x - doorX) < doorHalfWidth - 80;
    const canForward = inDoor && selectedSeries < rooms.length - 1;
    const canBack = inDoor && selectedSeries > 0;
    camera.z = Math.max(room.backZ + (canForward ? -80 : 260), Math.min(room.rearZ - (canBack ? -80 : 240), camera.z));
    if (camera.z < room.backZ && canForward) setActiveRoom(selectedSeries + 1);
    else if (camera.z > room.rearZ && canBack) setActiveRoom(selectedSeries - 1);
  }
  const stateKey = 'irreality-view:front-doors:' + location.pathname;
  window.addEventListener('gallery:save-view', () => {
    try { sessionStorage.setItem(stateKey, JSON.stringify({ series: selectedSeries, camera })); } catch (_) {}
  });
  document.body.classList.add('room-ready');
  architecture.replaceChildren();
  sections.forEach(section => { section.hidden = false; });
  document.querySelectorAll('.print').forEach(print => {
    const centre = (print.querySelector('.print-open')?.offsetHeight || print.offsetHeight) / 2;
    print.dataset.hangScale = Math.min(printScale, 525 / centre, 685 / Math.max(1, print.offsetHeight - centre));
  });
  const layouts = sections.map(measure);
  layouts.forEach(arrange);
  updateTouchMode(); resize(); select(0);
  try {
    const saved = JSON.parse(sessionStorage.getItem(stateKey));
    if (saved && Number.isInteger(saved.series) && sections[saved.series]) {
      select(saved.series);
      if (Number.isFinite(saved.camera.yaw) && Number.isFinite(saved.camera.pitch)) {
        const room = rooms[selectedSeries];
        if (!touchMode && Number.isFinite(saved.camera.x) && Number.isFinite(saved.camera.z)) {
          camera.x = Math.max(room.x - halfWidth + 80, Math.min(room.x + halfWidth - 80, saved.camera.x));
          camera.z = Math.max(backZ + 260, Math.min(room.rearZ - 240, saved.camera.z));
        }
        camera.yaw = saved.camera.yaw;
        camera.pitch = Math.max(-.7, Math.min(.7, saved.camera.pitch));
        render();
      }
    }
    sessionStorage.removeItem(stateKey);
  } catch (_) {}
  function tick(time) {
    const dt = Math.min((time - previous) / 1000, .04); previous = time;
    if (journey && !document.hidden) advanceJourney(dt);
    else if (keys.size) { step(dt); render(); }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
