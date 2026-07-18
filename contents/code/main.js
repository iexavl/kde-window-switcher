const I32_MAX = 0x7FFFFFFF;     // 2147483647
const I32_MIN = -0x80000000;    // -2147483648

function win_info(win) {
  return {
    "resourceName": win.resourceName,
    "resourceClass: ": win.resourceClass,
    "windowRole: ": win.windowRole
  }
}
function max_by_key(list, fn) {
  let max = -Infinity
  let ret = null
  for (const window of list) {
    let [res, filter] = fn(window)
    if (res > max && !filter) {
      ret = window
      max = res
    }
  }
  return ret

}
function min_by_key(list, fn) {
  let min = Infinity
  let ret = null
  for (const window of list) {
    let [res, filter] = fn(window)
    if (res < min && !filter) {
      ret = window
      min = res
    }
  }
  return ret

}
function choose(dir, currentWin, windowList) {
  const cg = currentWin.frameGeometry
  switch (dir) {
    case "up": {
      return max_by_key(windowList, (window) => {
        const other = window.frameGeometry
        const other_y_h = other.y + other.height
        const delta = cg.y - other_y_h
        if (delta >= 0) {
          return [I32_MAX - delta, false]
        }

        if (other_y_h >= cg.y) {
          return [NaN, true]
        }

        return [delta, false]
      })
    }
    case "down": {
      return min_by_key(windowList, (window) => {
        const other = window.frameGeometry
        const current_y_h = cg.y + cg.height
        const delta = current_y_h - other.y
        if (delta <= 0) {
          return [I32_MIN - delta, false]
        }

        if (current_y_h >= other.y) {
          return [NaN, true]
        }
        return [delta, false]
      })
    }

    case "left": {
      return max_by_key(windowList, (window) => {
        const other = window.frameGeometry
        const other_x_w = other.x + other.width
        const delta = cg.x - other_x_w
        if (delta >= 0) {
          return [I32_MAX - delta, false]
        }

        if (other_x_w >= cg.x) {
          return [NaN, true]
        }

        return [delta, false]
      })
    }

    case "right": {
      return min_by_key(windowList, (window) => {
        const other = window.frameGeometry
        const current_x_w = cg.x + cg.width
        const delta = current_x_w - other.x
        if (delta <= 0) {
          return [I32_MIN - delta, false]
        }
        const other_window_x_w = other.x + other.width

        if (other_window_x_w <= current_x_w) {
          return [NaN, true]
        }

        return [delta, false]
      })
    }
    default: {
      print("Unknown direction: " + dir)
    }

  }
  return null
}

function onCurrentDesktop(win) {
  if (win.onAllDesktops) return true;
  const cur = workspace.currentDesktop;
  // KWin 6+: win.desktops is an array of VirtualDesktop objects
  if (win.desktops !== undefined) {
    return win.desktops.indexOf(cur) !== -1;
  }
  // Older KWin: win.desktop is a number, -1 means all desktops
  return win.desktop === cur || win.desktop === -1;
}

function focusDirection(dir) {
  const cur = workspace.activeWindow

  if (!cur) {
    return;
  }

  const windows = workspace.stackingOrder.filter(w =>
    w !== cur
    && w.normalWindow
    && !w.deleted
    && !w.minimized
    && onCurrentDesktop(w)
  ).reverse();

  const window = choose(dir, cur, windows)

  print("Current window:" + JSON.stringify(win_info(window)))

  if (window) {
    print("Focusing:" + JSON.stringify(win_info(window)))
    workspace.activeWindow = window
  } else {
    print("Could not find window for direction " + dir)
  }



}
registerShortcut(
  "SensibleFocusRight",
  "Sensible Focus: Window to the Right",
  "Meta+l",
  () => focusDirection("right")
);

registerShortcut(
  "SensibleFocusLeft",
  "Sensible Focus: Window to the Left",
  "Meta+h",
  () => focusDirection("left")
);

registerShortcut(
  "SensibleFocusDown",
  "Sensible Focus: Window Below",
  "Meta+j",
  () => focusDirection("down")
);

registerShortcut(
  "SensibleFocusUp",
  "Sensible Focus: Window Above",
  "Meta+k",
  () => focusDirection("up")
);
