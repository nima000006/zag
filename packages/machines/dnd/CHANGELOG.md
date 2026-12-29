# @zag-js/dnd

## 2.0.0-next.10

### Major Changes

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`9313301`](https://github.com/chakra-ui/zag/commit/9313301fb48efd91b35f9a2976533286529a8b52) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Make `canDrop` take one object, like `onDrop`. It now
  also gets `values`, every item being dragged.

  ```diff
  - canDrop: (source, target, placement) => source !== target
  + canDrop: ({ source, target, placement }) => source !== target
  ```

  - Make the `dragOver` and `drop` translations take one object.

    ```diff
    - drop: (source, target, placement, tree) => `Dropped ${source}`
    + drop: ({ source, target, placement, tree }) => `Dropped ${source}`
    ```

### Minor Changes

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`6943ece`](https://github.com/chakra-ui/zag/commit/6943ecea305bbc43e2f381d15ca4d0aefa7b6eef) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add keyboard moves for trees: `Up` and `Down` step
  through the rows, `Left` and `Right` change the level.
  - Add the folder and level to the `dragOver` and `drop` translations in a tree, and a `dragOrigin` translation.
  - Fix keyboard drags moving to rows that are scrolled out of view.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`ac4c36e`](https://github.com/chakra-ui/zag/commit/ac4c36e7ea161afcd985552879cd44547d48bd30) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `getValuePath` and `indent` for trees, to choose
  the level of a drop by dragging sideways.

### Patch Changes

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`7bf583d`](https://github.com/chakra-ui/zag/commit/7bf583d06bf122aa32477e8e5da448508b41360f) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Fix `onDragOver` not firing while the pointer moves
  within the same target.
  - Fix pending drag timers running after the component unmounts.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`2d77451`](https://github.com/chakra-ui/zag/commit/2d7745191ed894a2b0723b70cc1e58697cb1d48d) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Remove test files and a bundled copy of vitest from the
  published package.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`cc4d2eb`](https://github.com/chakra-ui/zag/commit/cc4d2ebb2dedd79c67d3ff2fccba73a0212a7f6e) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Fix drops landing in the previous folder or column when
  dragging from its last item to the next one.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`66b69f9`](https://github.com/chakra-ui/zag/commit/66b69f96ff1c5fca104877be0b48cb452bf66a7f) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Make keyboard drags faster in large trees.
  - Fix trees allowing drops that `dropPlacements` leaves out.
- Updated dependencies [[`1f36ffc`](https://github.com/chakra-ui/zag/commit/1f36ffcbeb7e274b97c50263520e09dd3e1a23c8),
  [`4550d9a`](https://github.com/chakra-ui/zag/commit/4550d9aac06ace6272ab05ce6a386ce448c9a80d),
  [`9f1e074`](https://github.com/chakra-ui/zag/commit/9f1e07497f11071197683e1a53550c6ad41ada2f),
  [`0d561b6`](https://github.com/chakra-ui/zag/commit/0d561b69c2035ada28142fd0b52950a8c78ca648),
  [`0d561b6`](https://github.com/chakra-ui/zag/commit/0d561b69c2035ada28142fd0b52950a8c78ca648),
  [`b4f2628`](https://github.com/chakra-ui/zag/commit/b4f2628a8b0f27c6913689d97dd7afb859f9cf63),
  [`29128ed`](https://github.com/chakra-ui/zag/commit/29128ed863d66e5530634ea8ce0c6eea8bb14600),
  [`34349f9`](https://github.com/chakra-ui/zag/commit/34349f96b35d4f118b85ab13a0fe815c55e6e5e3),
  [`3517204`](https://github.com/chakra-ui/zag/commit/3517204b53b8788ea092ce419317ff010c377e83),
  [`b6fd1a6`](https://github.com/chakra-ui/zag/commit/b6fd1a6a85d4d18dc03dbc889dd5ff72e6ea84b2),
  [`3517204`](https://github.com/chakra-ui/zag/commit/3517204b53b8788ea092ce419317ff010c377e83),
  [`1b22fef`](https://github.com/chakra-ui/zag/commit/1b22fefff970dbdf166a2ff96fa3167b13d22712),
  [`05cde7b`](https://github.com/chakra-ui/zag/commit/05cde7bd702e223c96d1ee5e91297eec5a92c156),
  [`6a4156c`](https://github.com/chakra-ui/zag/commit/6a4156cb345e93912892dbdceca56cba23bf018d),
  [`415256f`](https://github.com/chakra-ui/zag/commit/415256f1495fa8f8c04a58ab4e5b44df78a75524),
  [`dd906b6`](https://github.com/chakra-ui/zag/commit/dd906b6c7d5148f444531fb851a93a3456a756e6)]:
  - @zag-js/dom-query@2.0.0-next.10
  - @zag-js/utils@2.0.0-next.10
  - @zag-js/core@2.0.0-next.10
  - @zag-js/types@2.0.0-next.10

## 2.0.0-next.9

### Patch Changes

- Updated dependencies [[`0552537`](https://github.com/chakra-ui/zag/commit/0552537809cb2fcba8a880e02bb1c154df01c709),
  [`570be98`](https://github.com/chakra-ui/zag/commit/570be98ad8687dfbe2afb61e9e5885087b5db4cd)]:
  - @zag-js/utils@2.0.0-next.9
  - @zag-js/core@2.0.0-next.9
  - @zag-js/dom-query@2.0.0-next.9
  - @zag-js/types@2.0.0-next.9

## 2.0.0-next.8

### Patch Changes

- Updated dependencies [[`1093dd2`](https://github.com/chakra-ui/zag/commit/1093dd2487d3708006c9d02a1317272e8577b7a4),
  [`9a7177c`](https://github.com/chakra-ui/zag/commit/9a7177cc8d647525ce75573e20be8eb65c9ac715),
  [`32608c0`](https://github.com/chakra-ui/zag/commit/32608c023d368a44e910027a0f8f2c29b495d07e),
  [`9b38f34`](https://github.com/chakra-ui/zag/commit/9b38f341dbb0eebed3e140f1f6c2432a132dcb19)]:
  - @zag-js/dom-query@2.0.0-next.8
  - @zag-js/types@2.0.0-next.8
  - @zag-js/utils@2.0.0-next.8
  - @zag-js/core@2.0.0-next.8

## 2.0.0-next.7

### Patch Changes

- Updated dependencies [[`738a63e`](https://github.com/chakra-ui/zag/commit/738a63ef18e3675ce0127d67b900e8722a73d184),
  [`abb83bf`](https://github.com/chakra-ui/zag/commit/abb83bfdc29472c9595b392d4700cb26301a7752)]:
  - @zag-js/dom-query@2.0.0-next.7
  - @zag-js/utils@2.0.0-next.7
  - @zag-js/core@2.0.0-next.7
  - @zag-js/anatomy@2.0.0-next.7
  - @zag-js/types@2.0.0-next.7

## 2.0.0-next.6

### Patch Changes

- Updated dependencies [[`35088b6`](https://github.com/chakra-ui/zag/commit/35088b6c8f317d87d201bb4037972c0b51f830e6),
  [`1b22d1d`](https://github.com/chakra-ui/zag/commit/1b22d1d59260481f7475bc54a8528f3ab02e28ca)]:
  - @zag-js/dom-query@2.0.0-next.6
  - @zag-js/core@2.0.0-next.6
  - @zag-js/anatomy@2.0.0-next.6
  - @zag-js/types@2.0.0-next.6
  - @zag-js/utils@2.0.0-next.6

## 2.0.0-next.5

### Patch Changes

- [#3648](https://github.com/chakra-ui/zag/pull/3648)
  [`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Auto-scroll past the container's edge, faster further
  out, and not while the pointer is beside it. The default `scrollMaxSpeed` rises from 4 to 6.

  - Undo a cancelled drag instead of committing it.

  - Follow only the pointer that started a drag, and end drags when the window loses focus or a context menu opens.

- Updated dependencies [[`d2eea73`](https://github.com/chakra-ui/zag/commit/d2eea73a92378e76e6202d1464610dc47e3419e5),
  [`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6),
  [`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6),
  [`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6)]:
  - @zag-js/core@2.0.0-next.5
  - @zag-js/dom-query@2.0.0-next.5
  - @zag-js/types@2.0.0-next.5
  - @zag-js/utils@2.0.0-next.5
  - @zag-js/anatomy@2.0.0-next.5

## 2.0.0-next.4

### Major Changes

- [#3342](https://github.com/chakra-ui/zag/pull/3342)
  [`d6089c3`](https://github.com/chakra-ui/zag/commit/d6089c3f31a0952f7f35a0b8c08427770b43aac9) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `api.move({ value, to })` to move an item one step,
  or to the start or end, without dragging. It calls `onDrop` and announces the move.

  - Add `isActivationKey` to choose the key that starts a keyboard drag, or return `false` to turn it off.

  - Add `translations.roleDescription`, or `null` to keep the element's own role.

  - **Breaking:** Remove `dnd.move` and `dnd.getDestinationIndex`. Use `dnd.reorder`.

    ```diff
    - dnd.move(items, fromIndex, dnd.getDestinationIndex(items.length, fromIndex, toIndex, placement))
    + dnd.reorder(items, { source, target, placement, itemToValue: (item) => item.id })
    ```

### Patch Changes

- [#3342](https://github.com/chakra-ui/zag/pull/3342)
  [`730ea29`](https://github.com/chakra-ui/zag/commit/730ea29dd3fff5005687020bc73d9f75962e2b5c) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Fix focus, scroll and sync work scheduled for the next
  frame running after the component unmounts.
- Updated dependencies [[`d6089c3`](https://github.com/chakra-ui/zag/commit/d6089c3f31a0952f7f35a0b8c08427770b43aac9),
  [`a80b307`](https://github.com/chakra-ui/zag/commit/a80b307d3d81c1b1ee22cd1049343dbc2f877633)]:
  - @zag-js/aria-hidden@2.0.0-next.4
  - @zag-js/dom-query@2.0.0-next.4
  - @zag-js/core@2.0.0-next.4
  - @zag-js/anatomy@2.0.0-next.4
  - @zag-js/types@2.0.0-next.4
  - @zag-js/utils@2.0.0-next.4
  - @zag-js/live-region@2.0.0-next.4
  - @zag-js/rect-utils@2.0.0-next.4

## 2.0.0-next.3

### Patch Changes

- [#3308](https://github.com/chakra-ui/zag/pull/3308)
  [`77d1531`](https://github.com/chakra-ui/zag/commit/77d1531be350ff697e167f47bb4014a61526290d) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - Fall back to `before` / `after` when `canDrop` rejects an
  `"on"` hit so between-item indicators still show.
- Updated dependencies [[`76af82f`](https://github.com/chakra-ui/zag/commit/76af82f18e4897c7efd20ed298e0203b36b09932)]:
  - @zag-js/live-region@2.0.0-next.3
  - @zag-js/anatomy@2.0.0-next.3
  - @zag-js/core@2.0.0-next.3
  - @zag-js/types@2.0.0-next.3
  - @zag-js/aria-hidden@2.0.0-next.3
  - @zag-js/utils@2.0.0-next.3
  - @zag-js/dom-query@2.0.0-next.3
  - @zag-js/rect-utils@2.0.0-next.3

## 2.0.0-next.2

### Patch Changes

- Updated dependencies [[`2668edc`](https://github.com/chakra-ui/zag/commit/2668edc73d4179656b0f56e3cb91c5d009be2ee4),
  [`06ddeb3`](https://github.com/chakra-ui/zag/commit/06ddeb3a01fb418cdfcb583b5e7e2308cc378b05),
  [`6d57458`](https://github.com/chakra-ui/zag/commit/6d57458038a2e05a93a162948c0260d423560f17),
  [`734b5e8`](https://github.com/chakra-ui/zag/commit/734b5e8e43f03402f5c3d0c283a79d4615e4868b),
  [`e8b99d2`](https://github.com/chakra-ui/zag/commit/e8b99d2af940821a1ff34d086d5f0910c187ec4f),
  [`2859ef6`](https://github.com/chakra-ui/zag/commit/2859ef675d0b58fc485ef83f040c5feb6ec216bb),
  [`2859ef6`](https://github.com/chakra-ui/zag/commit/2859ef675d0b58fc485ef83f040c5feb6ec216bb),
  [`2859ef6`](https://github.com/chakra-ui/zag/commit/2859ef675d0b58fc485ef83f040c5feb6ec216bb)]:
  - @zag-js/dom-query@2.0.0-next.2
  - @zag-js/core@2.0.0-next.2
  - @zag-js/types@2.0.0-next.2
  - @zag-js/utils@2.0.0-next.2
  - @zag-js/aria-hidden@2.0.0-next.2
  - @zag-js/anatomy@2.0.0-next.2
  - @zag-js/live-region@2.0.0-next.2
  - @zag-js/rect-utils@2.0.0-next.2

## 2.0.0-next.1

### Minor Changes

- [#3167](https://github.com/chakra-ui/zag/pull/3167)
  [`d2b9972`](https://github.com/chakra-ui/zag/commit/d2b9972052c5f131aacb1a8e5e4fd3f31ce15e07) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - Add `get<Part>State()` getters (e.g. `getTriggerState`,
  `getContentState`, `getRootState`), extending the existing `getItemState` convention to every part with derived state.

  ```ts
  const triggerState = dialog.getTriggerState({ value: "confirm" })
  // { value: "confirm", current: true, open: true }
  ```

### Patch Changes

- Updated dependencies []:
  - @zag-js/anatomy@2.0.0-next.1
  - @zag-js/core@2.0.0-next.1
  - @zag-js/types@2.0.0-next.1
  - @zag-js/aria-hidden@2.0.0-next.1
  - @zag-js/utils@2.0.0-next.1
  - @zag-js/dom-query@2.0.0-next.1
  - @zag-js/live-region@2.0.0-next.1
  - @zag-js/rect-utils@2.0.0-next.1

## 2.0.0-next.0

### Patch Changes

- Updated dependencies [[`5820feb`](https://github.com/chakra-ui/zag/commit/5820febc81934f3d8d17e01f085aafe6dd81fc73),
  [`2d8aae2`](https://github.com/chakra-ui/zag/commit/2d8aae2f1588b5fdcfb6d7037b1d5f9994222dd7)]:
  - @zag-js/anatomy@2.0.0-next.0
  - @zag-js/types@2.0.0-next.0
  - @zag-js/rect-utils@2.0.0-next.0
  - @zag-js/dom-query@2.0.0-next.0
  - @zag-js/core@2.0.0-next.0
  - @zag-js/aria-hidden@2.0.0-next.0
  - @zag-js/utils@2.0.0-next.0
  - @zag-js/live-region@2.0.0-next.0
