# @zag-js/autocomplete

## 2.0.0-next.10

### Patch Changes

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`1f36ffc`](https://github.com/chakra-ui/zag/commit/1f36ffcbeb7e274b97c50263520e09dd3e1a23c8) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Fix a form reset keeping the typed text instead of
  restoring the initial value.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`bb20b69`](https://github.com/chakra-ui/zag/commit/bb20b69782b3d1d70b0be6e26a4164968062a756) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Fix choosing a suggestion changing the value when the
  field becomes read-only while the list is open.
  - Fix the list staying scrolled down while typing with `autoHighlight`.
  - Make `autoHighlight` highlight nothing once the text is emptied, so `Enter` submits an empty field.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`97a7264`](https://github.com/chakra-ui/zag/commit/97a726417db63f731e1dfa06b08b39205d4be89c) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Keep the text being composed with an input method, such
  as Japanese or Chinese, when the component re-renders. In Vue and Solid, the first character disappeared as the list
  opened.
- Updated dependencies [[`1f36ffc`](https://github.com/chakra-ui/zag/commit/1f36ffcbeb7e274b97c50263520e09dd3e1a23c8),
  [`4550d9a`](https://github.com/chakra-ui/zag/commit/4550d9aac06ace6272ab05ce6a386ce448c9a80d),
  [`ae225a9`](https://github.com/chakra-ui/zag/commit/ae225a92d64b1606b2f800a86761a24e988a1529),
  [`07975e2`](https://github.com/chakra-ui/zag/commit/07975e2e9451e3ef849b8a05b64313b6b9fb6bf6),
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
  [`9eac178`](https://github.com/chakra-ui/zag/commit/9eac178129b289ec7bb600cf16237ed36f7e220c),
  [`dd906b6`](https://github.com/chakra-ui/zag/commit/dd906b6c7d5148f444531fb851a93a3456a756e6)]:
  - @zag-js/dom-query@2.0.0-next.10
  - @zag-js/collection@2.0.0-next.10
  - @zag-js/utils@2.0.0-next.10
  - @zag-js/core@2.0.0-next.10
  - @zag-js/popper@2.0.0-next.10
  - @zag-js/types@2.0.0-next.10

## 2.0.0-next.9

### Patch Changes

- Updated dependencies [[`0552537`](https://github.com/chakra-ui/zag/commit/0552537809cb2fcba8a880e02bb1c154df01c709),
  [`570be98`](https://github.com/chakra-ui/zag/commit/570be98ad8687dfbe2afb61e9e5885087b5db4cd)]:
  - @zag-js/utils@2.0.0-next.9
  - @zag-js/core@2.0.0-next.9
  - @zag-js/collection@2.0.0-next.9
  - @zag-js/dom-query@2.0.0-next.9
  - @zag-js/popper@2.0.0-next.9
  - @zag-js/types@2.0.0-next.9

## 2.0.0-next.8

### Minor Changes

- [#3818](https://github.com/chakra-ui/zag/pull/3818)
  [`21c69f8`](https://github.com/chakra-ui/zag/commit/21c69f8731cb50b0651933c425dc2a22cf03bf80) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Close the list on Android's Back. Set
  `dismissable: false` to let Back navigate.

  - Fix a late focus frame stealing focus from the field the user moved to.

  - Fix tapping the trigger, an item or the clear trigger opening the on-screen keyboard. Touch now leaves focus where
    it is.

  - Add `highlightOnHover`, on by default. Set it to `false` so `data-highlighted` follows only the keyboard, and style
    the pointer with `:hover`.

### Patch Changes

- Updated dependencies [[`bf78741`](https://github.com/chakra-ui/zag/commit/bf787411fbbedd23790837b36bcdc6774c97ddde),
  [`1093dd2`](https://github.com/chakra-ui/zag/commit/1093dd2487d3708006c9d02a1317272e8577b7a4),
  [`9a7177c`](https://github.com/chakra-ui/zag/commit/9a7177cc8d647525ce75573e20be8eb65c9ac715),
  [`32608c0`](https://github.com/chakra-ui/zag/commit/32608c023d368a44e910027a0f8f2c29b495d07e),
  [`9b38f34`](https://github.com/chakra-ui/zag/commit/9b38f341dbb0eebed3e140f1f6c2432a132dcb19)]:
  - @zag-js/collection@2.0.0-next.8
  - @zag-js/dom-query@2.0.0-next.8
  - @zag-js/types@2.0.0-next.8
  - @zag-js/utils@2.0.0-next.8
  - @zag-js/core@2.0.0-next.8
  - @zag-js/popper@2.0.0-next.8

## 2.0.0-next.7

### Patch Changes

- Updated dependencies [[`738a63e`](https://github.com/chakra-ui/zag/commit/738a63ef18e3675ce0127d67b900e8722a73d184),
  [`abb83bf`](https://github.com/chakra-ui/zag/commit/abb83bfdc29472c9595b392d4700cb26301a7752)]:
  - @zag-js/dom-query@2.0.0-next.7
  - @zag-js/utils@2.0.0-next.7
  - @zag-js/core@2.0.0-next.7
  - @zag-js/popper@2.0.0-next.7
  - @zag-js/collection@2.0.0-next.7
  - @zag-js/anatomy@2.0.0-next.7
  - @zag-js/types@2.0.0-next.7

## 2.0.0-next.6

### Patch Changes

- Updated dependencies [[`35088b6`](https://github.com/chakra-ui/zag/commit/35088b6c8f317d87d201bb4037972c0b51f830e6),
  [`1b22d1d`](https://github.com/chakra-ui/zag/commit/1b22d1d59260481f7475bc54a8528f3ab02e28ca)]:
  - @zag-js/dom-query@2.0.0-next.6
  - @zag-js/core@2.0.0-next.6
  - @zag-js/popper@2.0.0-next.6
  - @zag-js/anatomy@2.0.0-next.6
  - @zag-js/types@2.0.0-next.6
  - @zag-js/collection@2.0.0-next.6
  - @zag-js/utils@2.0.0-next.6

## 2.0.0-next.5

### Major Changes

- [#3648](https://github.com/chakra-ui/zag/pull/3648)
  [`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - **Breaking:** Replace `onInteractOutside`,
  `onPointerDownOutside` and `onFocusOutside` with `dismissable`: a boolean, or a function given the `reason` and
  `target`. Return `false` to keep it open.

  - Add the autocomplete machine: a text input with suggestions, where the value is the text. It takes over inline
    completion and submit-on-Enter search fields from combobox.

  - Add `mode` to control filtering and inline completion, and `submitOnSelect` to submit the form on selection.

  - Add `locale` to match inline completions with the language's rules.

  - Add `data-align` next to `data-side`, and `align` to the part states that have `side`.

  - Add `reason` to `onHighlightChange` details: `pointer`, `keyboard` or `script`.

  - Add `data-disabled` and `data-readonly` to the input.

  - Add `field` to take a surrounding field's label, descriptions and disabled, invalid, required and read-only state.

  - Add `"agent"` to the open change reasons, for a change an agent makes on the user's behalf.

  - Fix mounting open moving focus into the input. Focus moves on mount only with `autoFocus`.

### Patch Changes

- Updated dependencies [[`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6),
  [`d2eea73`](https://github.com/chakra-ui/zag/commit/d2eea73a92378e76e6202d1464610dc47e3419e5),
  [`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6),
  [`257839c`](https://github.com/chakra-ui/zag/commit/257839ccc00d23af27a429392f5957da105d599e),
  [`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6),
  [`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6)]:
  - @zag-js/collection@2.0.0-next.5
  - @zag-js/core@2.0.0-next.5
  - @zag-js/dom-query@2.0.0-next.5
  - @zag-js/popper@2.0.0-next.5
  - @zag-js/types@2.0.0-next.5
  - @zag-js/utils@2.0.0-next.5
  - @zag-js/anatomy@2.0.0-next.5
