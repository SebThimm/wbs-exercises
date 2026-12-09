To see why two nested `requestAnimationFrame` calls are needed, you first need to know when the browser actually applies your styles.

## 1. The browser doesn't apply style changes immediately

When you run `div.classList.add(...)` or `classList.remove(...)`, the browser does **not** recalculate styles right away. It notes that something changed and waits to do the real work (calculating styles, layout, painting) until it's about to draw the next frame, about 60 times a second.

Roughly, the browser repeats this loop:

```
┌─► run a task (e.g. your setTimeout callback)
│     ↓
│   run microtasks (Promise callbacks, MutationObservers …)
│     ↓
│   time to draw a frame?
│     ├─ run requestAnimationFrame callbacks
│     ├─ calculate styles   ← only here does it work out "which CSS applies now?"
│     ├─ layout
│     └─ paint              ← pixels on screen
└─────┘
```

## 2. How CSS transitions work

A transition only runs when the browser sees a property **change between two style calculations**:

- Style calculation A: `opacity: 0`
- Style calculation B: `opacity: 1`
- Because the element has `transition-all duration-700`, the browser animates from 0 to 1 over 700 ms.

If the browser never calculates a style with `opacity: 0`, there's nothing to animate from. The first style it ever sees for the element is the final one, so the element just appears.

## 3. No `requestAnimationFrame`: no animation

```js
messageContainer.append(div);                         // opacity-0 is on
div.classList.remove('opacity-0', 'translate-y-4');   // opacity-0 is off again
```

Both lines run in the same task. The next style calculation comes after both of them, so the browser only ever sees the final state (`opacity: 1`). There's no change and no animation.

## 4. One `requestAnimationFrame`: still no animation

```js
messageContainer.append(div);
requestAnimationFrame(() => {
  div.classList.remove('opacity-0', 'translate-y-4');
});
```

You might expect the callback to run after the next frame, but it runs **at the start of the next frame, before that frame's style calculation**:

```
task:      append div (opacity-0)
frame 1:   rAF callback → remove opacity-0
           calculate styles → sees opacity 1   ← first calculation for this element
           paint
```

So the invisible state is still never calculated, and you get the same problem as before.

## 5. Two nested `requestAnimationFrame` calls: animation plays

```js
messageContainer.append(div);
requestAnimationFrame(() => {        // outer: runs at the start of frame 1
  requestAnimationFrame(() => {      // inner: scheduled for frame 2
    div.classList.remove('opacity-0', 'translate-y-4');
  });
});
```

The outer callback doesn't change anything. It only schedules the inner callback for the **following** frame:

```
task:      append div (opacity-0, translate-y-4)
frame 1:   outer rAF → schedules inner rAF for frame 2
           calculate styles → opacity 0, shifted down   ✅ starting state
           paint (invisible)
frame 2:   inner rAF → remove opacity-0, translate-y-4
           calculate styles → opacity 1, back in place  ✅ change detected
           → transition runs for 700 ms
```

Frame 1 draws the starting state, and frame 2 changes it. The two style calculations differ, so the transition plays.

**Summary:** the outer call waits until the browser is about to draw a frame. The inner call waits until that frame has been drawn with the starting state.

## 6. How this compares to `offsetHeight`

```js
div.offsetHeight;
```

Reading a layout property forces the browser to calculate styles and layout **immediately**, in the middle of your code, because it needs the current height to answer. That gives you the "calculation A" with `opacity: 0` without waiting a frame. It's faster but less obvious when you read it.

With the Tailwind CDN, the double `requestAnimationFrame` has an extra advantage. Tailwind spots new classes with a `MutationObserver`, which runs as a microtask right after your task. That's before frame 1, so the CSS for `opacity-0` probably exists by the time the browser calculates styles. The `offsetHeight` trick forces the calculation before Tailwind has had that chance.
