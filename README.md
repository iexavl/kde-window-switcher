# Window switcher

Recently switched to KDE and noticed that KWin's window switching via focus
left/right/up/down is pretty nonsensical. It seems to switch based entirely on
x and y positions. Meaning, for example, it determines if a window is to the
right by comparing the current window's x position and the other window's x
position. But the current window's x position is where the left border of the
current window is at. However, I would say that by definition, the window
that's to the right of the current one is the window whose left border is to
the right of the current windows right border.

## Default key binds

| Action                    | Shortcut |
|---------------------------|----------|
| Focus window to the right | `Meta+L` |
| Focus window to the left  | `Meta+H` |
| Focus window below        | `Meta+J` |
| Focus window above        | `Meta+K` |
