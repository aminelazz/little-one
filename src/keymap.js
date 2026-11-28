(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.LittleOneKeymap = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  // Compact 60% mechanical keyboard layout (5 rows)
  // Positioned from the CAT'S perspective (cat faces +Z toward viewer):
  //   - Row 4 (Spacebar, modifiers) is closest to the cat (smallest z)
  //   - Row 0 (Number row, Backspace) is furthest from the cat / closest to viewer (largest z)
  //   - Left-hand keys (Q,W,E,A,S,D...) are on viewer +X (cat's left paw, viewerSide 'R')
  //   - Right-hand keys (Y,U,I,O,P,Enter...) & Mouse are on viewer -X (cat's right paw, viewerSide 'L')
  const RAW_ROWS = [
    [
      { code: 'Backquote', label: '`', w: 1.0, hand: 'R' },
      { code: 'Digit1', label: '1', w: 1.0, hand: 'R' },
      { code: 'Digit2', label: '2', w: 1.0, hand: 'R' },
      { code: 'Digit3', label: '3', w: 1.0, hand: 'R' },
      { code: 'Digit4', label: '4', w: 1.0, hand: 'R' },
      { code: 'Digit5', label: '5', w: 1.0, hand: 'R' },
      { code: 'Digit6', label: '6', w: 1.0, hand: 'L' },
      { code: 'Digit7', label: '7', w: 1.0, hand: 'L' },
      { code: 'Digit8', label: '8', w: 1.0, hand: 'L' },
      { code: 'Digit9', label: '9', w: 1.0, hand: 'L' },
      { code: 'Digit0', label: '0', w: 1.0, hand: 'L' },
      { code: 'Minus', label: '-', w: 1.0, hand: 'L' },
      { code: 'Equal', label: '=', w: 1.0, hand: 'L' },
      { code: 'Backspace', label: '⌫', w: 2.0, hand: 'L' }
    ],
    [
      { code: 'Tab', label: '⇥', w: 1.5, hand: 'R' },
      { code: 'KeyQ', label: 'Q', w: 1.0, hand: 'R' },
      { code: 'KeyW', label: 'W', w: 1.0, hand: 'R' },
      { code: 'KeyE', label: 'E', w: 1.0, hand: 'R' },
      { code: 'KeyR', label: 'R', w: 1.0, hand: 'R' },
      { code: 'KeyT', label: 'T', w: 1.0, hand: 'R' },
      { code: 'KeyY', label: 'Y', w: 1.0, hand: 'L' },
      { code: 'KeyU', label: 'U', w: 1.0, hand: 'L' },
      { code: 'KeyI', label: 'I', w: 1.0, hand: 'L' },
      { code: 'KeyO', label: 'O', w: 1.0, hand: 'L' },
      { code: 'KeyP', label: 'P', w: 1.0, hand: 'L' },
      { code: 'BracketLeft', label: '[', w: 1.0, hand: 'L' },
      { code: 'BracketRight', label: ']', w: 1.0, hand: 'L' },
      { code: 'Backslash', label: '\\', w: 1.5, hand: 'L' }
    ],
    [
      { code: 'CapsLock', label: '⇪', w: 1.75, hand: 'R' },
      { code: 'KeyA', label: 'A', w: 1.0, hand: 'R' },
      { code: 'KeyS', label: 'S', w: 1.0, hand: 'R' },
      { code: 'KeyD', label: 'D', w: 1.0, hand: 'R' },
      { code: 'KeyF', label: 'F', w: 1.0, hand: 'R' },
      { code: 'KeyG', label: 'G', w: 1.0, hand: 'R' },
      { code: 'KeyH', label: 'H', w: 1.0, hand: 'L' },
      { code: 'KeyJ', label: 'J', w: 1.0, hand: 'L' },
      { code: 'KeyK', label: 'K', w: 1.0, hand: 'L' },
      { code: 'KeyL', label: 'L', w: 1.0, hand: 'L' },
      { code: 'Semicolon', label: ';', w: 1.0, hand: 'L' },
      { code: 'Quote', label: "'", w: 1.0, hand: 'L' },
      { code: 'Enter', label: '⏎', w: 2.25, hand: 'L' }
    ],
    [
      { code: 'ShiftLeft', label: '⇧', w: 2.25, hand: 'R' },
      { code: 'KeyZ', label: 'Z', w: 1.0, hand: 'R' },
      { code: 'KeyX', label: 'X', w: 1.0, hand: 'R' },
      { code: 'KeyC', label: 'C', w: 1.0, hand: 'R' },
      { code: 'KeyV', label: 'V', w: 1.0, hand: 'R' },
      { code: 'KeyB', label: 'B', w: 1.0, hand: 'R' },
      { code: 'KeyN', label: 'N', w: 1.0, hand: 'L' },
      { code: 'KeyM', label: 'M', w: 1.0, hand: 'L' },
      { code: 'Comma', label: ',', w: 1.0, hand: 'L' },
      { code: 'Period', label: '.', w: 1.0, hand: 'L' },
      { code: 'Slash', label: '/', w: 1.0, hand: 'L' },
      { code: 'ShiftRight', label: '⇧', w: 2.75, hand: 'L' }
    ],
    [
      { code: 'ControlLeft', label: 'ctrl', w: 1.25, hand: 'R' },
      { code: 'MetaLeft', label: 'win', w: 1.25, hand: 'R' },
      { code: 'AltLeft', label: 'alt', w: 1.25, hand: 'R' },
      { code: 'Space', label: 'space', w: 7.5, hand: 'R' },
      { code: 'AltRight', label: 'alt', w: 1.25, hand: 'L' },
      { code: 'MetaRight', label: 'win', w: 1.25, hand: 'L' },
      { code: 'ControlRight', label: 'ctrl', w: 1.25, hand: 'L' }
    ]
  ];

  const UNIT = 0.18;
  const Z0 = 0.92;
  const BOARD_OFFSET_X = 0.2825;

  const KEYS = [];
  const KEY_BY_CODE = {};

  RAW_ROWS.forEach((row, rowIdx) => {
    let cursorUnits = 0;
    const z = Z0 + (4 - rowIdx + 0.5) * UNIT;

    row.forEach((k) => {
      const ox = (7.5 - (cursorUnits + k.w / 2)) * UNIT;
      const x = BOARD_OFFSET_X + ox;
      const keyObj = {
        code: k.code,
        label: k.label,
        wUnits: k.w,
        width: k.w * UNIT - 0.03,
        depth: UNIT - 0.03,
        ox,
        x,
        z,
        row: rowIdx,
        hand: k.hand
      };
      KEYS.push(keyObj);
      KEY_BY_CODE[k.code] = keyObj;
      cursorUnits += k.w;
    });
  });

  const CODE_ALIASES = {
    Escape: 'Backquote',
    Delete: 'Backspace',
    Insert: 'Backspace',
    Home: 'Backspace',
    End: 'Enter',
    PageUp: 'Equal',
    PageDown: 'Minus',
    ArrowUp: 'AltRight',
    ArrowDown: 'MetaRight',
    ArrowLeft: 'Slash',
    ArrowRight: 'ControlRight',
    Numpad0: 'Digit0',
    Numpad1: 'Digit1',
    Numpad2: 'Digit2',
    Numpad3: 'Digit3',
    Numpad4: 'Digit4',
    Numpad5: 'Digit5',
    Numpad6: 'Digit6',
    Numpad7: 'Digit7',
    Numpad8: 'Digit8',
    Numpad9: 'Digit9',
    NumpadEnter: 'Enter',
    NumpadAdd: 'Equal',
    NumpadSubtract: 'Minus',
    NumpadMultiply: 'Digit8',
    NumpadDivide: 'Slash',
    NumpadDecimal: 'Period',
    F1: 'Digit1',
    F2: 'Digit2',
    F3: 'Digit3',
    F4: 'Digit4',
    F5: 'Digit5',
    F6: 'Digit6',
    F7: 'Digit7',
    F8: 'Digit8',
    F9: 'Digit9',
    F10: 'Digit0',
    F11: 'Minus',
    F12: 'Equal',
    PrintScreen: 'Backspace',
    ScrollLock: 'Backspace',
    NumLock: 'Backspace'
  };

  const UIOHOOK_TO_CODE = {
    1: 'Escape',
    2: 'Digit1',
    3: 'Digit2',
    4: 'Digit3',
    5: 'Digit4',
    6: 'Digit5',
    7: 'Digit6',
    8: 'Digit7',
    9: 'Digit8',
    10: 'Digit9',
    11: 'Digit0',
    12: 'Minus',
    13: 'Equal',
    14: 'Backspace',
    15: 'Tab',
    16: 'KeyQ',
    17: 'KeyW',
    18: 'KeyE',
    19: 'KeyR',
    20: 'KeyT',
    21: 'KeyY',
    22: 'KeyU',
    23: 'KeyI',
    24: 'KeyO',
    25: 'KeyP',
    26: 'BracketLeft',
    27: 'BracketRight',
    28: 'Enter',
    29: 'ControlLeft',
    30: 'KeyA',
    31: 'KeyS',
    32: 'KeyD',
    33: 'KeyF',
    34: 'KeyG',
    35: 'KeyH',
    36: 'KeyJ',
    37: 'KeyK',
    38: 'KeyL',
    39: 'Semicolon',
    40: 'Quote',
    41: 'Backquote',
    42: 'ShiftLeft',
    43: 'Backslash',
    44: 'KeyZ',
    45: 'KeyX',
    46: 'KeyC',
    47: 'KeyV',
    48: 'KeyB',
    49: 'KeyN',
    50: 'KeyM',
    51: 'Comma',
    52: 'Period',
    53: 'Slash',
    54: 'ShiftRight',
    55: 'NumpadMultiply',
    56: 'AltLeft',
    57: 'Space',
    58: 'CapsLock',
    59: 'F1',
    60: 'F2',
    61: 'F3',
    62: 'F4',
    63: 'F5',
    64: 'F6',
    65: 'F7',
    66: 'F8',
    67: 'F9',
    68: 'F10',
    69: 'NumLock',
    70: 'ScrollLock',
    71: 'Numpad7',
    72: 'Numpad8',
    73: 'Numpad9',
    74: 'NumpadSubtract',
    75: 'Numpad4',
    76: 'Numpad5',
    77: 'Numpad6',
    78: 'NumpadAdd',
    79: 'Numpad1',
    80: 'Numpad2',
    81: 'Numpad3',
    82: 'Numpad0',
    83: 'NumpadDecimal',
    87: 'F11',
    88: 'F12',
    3612: 'NumpadEnter',
    3613: 'ControlRight',
    3637: 'NumpadDivide',
    3639: 'PrintScreen',
    3640: 'AltRight',
    3655: 'Home',
    3657: 'PageUp',
    3663: 'End',
    3665: 'PageDown',
    3666: 'Insert',
    3667: 'Delete',
    3675: 'MetaLeft',
    3676: 'MetaRight',
    57416: 'ArrowUp',
    57419: 'ArrowLeft',
    57421: 'ArrowRight',
    57424: 'ArrowDown',
    60999: 'Home',
    61000: 'ArrowUp',
    61001: 'PageUp',
    61003: 'ArrowLeft',
    61005: 'ArrowRight',
    61007: 'End',
    61008: 'ArrowDown',
    61009: 'PageDown',
    61010: 'Insert',
    61011: 'Delete'
  };

  function resolveKeyCode(rawCode) {
    if (!rawCode) return null;
    if (KEY_BY_CODE[rawCode]) return rawCode;
    if (CODE_ALIASES[rawCode] && KEY_BY_CODE[CODE_ALIASES[rawCode]]) {
      return CODE_ALIASES[rawCode];
    }
    return null;
  }

  function uiohookKeycodeToCode(keycode) {
    const raw = UIOHOOK_TO_CODE[keycode];
    return resolveKeyCode(raw) || raw || null;
  }

  // Returns 'L' (viewer -X, cat's right paw) or 'R' (viewer +X, cat's left paw)
  function getHandForCode(code) {
    const resolved = resolveKeyCode(code);
    if (resolved && KEY_BY_CODE[resolved]) {
      return KEY_BY_CODE[resolved].hand;
    }
    return 'R';
  }

  function getGenericHandTarget(side) {
    return side === 'L'
      ? { x: -0.45, z: Z0 + 2.5 * UNIT, hand: 'L', code: null }
      : { x: 0.78, z: Z0 + 2.5 * UNIT, hand: 'R', code: null };
  }

  return {
    KEYS,
    KEY_BY_CODE,
    UNIT,
    Z0,
    BOARD_OFFSET_X,
    UIOHOOK_TO_CODE,
    resolveKeyCode,
    uiohookKeycodeToCode,
    getHandForCode,
    getGenericHandTarget
  };
});
