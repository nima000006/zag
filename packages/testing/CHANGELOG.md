# @zag-js/testing

## 2.0.0-next.10

### Patch Changes

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`8dbc015`](https://github.com/chakra-ui/zag/commit/8dbc015b98733e949d8691f9bbfb08fa1bc057e5) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `seeAllItemsAreExpanded()` and
  `dontSeeExpandedItem()` to `AccordionModel`.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`3ef5546`](https://github.com/chakra-ui/zag/commit/3ef5546cac715968de6b8a046dcf7a1ace40da87) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - **Breaking:** Rename `AngleSliderModel`'s
  `clickControlAtAngle(90)` to `clickControl({ degrees: 90 })`, and `dragThumbTo(90, { grab })` to
  `dragThumb({ degrees: 90, grab })`.
  - **Breaking:** Rename `AngleSliderModel`'s `seeValueNear(90, { within: 5 })` to
    `seeValueCloseTo({ degrees: 90, within: 5 })`, and `NumberInputModel`'s `seeInputValueNear(60)` to
    `seeInputValueCloseTo({ value: 60 })`.
  - Add `clickLabel()`, `seeThumbRange()`, `seeThumbValueText()`, and `see` and `dontSee` checks for `ThumbIsDisabled`,
    `ThumbIsReadOnly`, `ThumbIsInvalid` and `IsInvalid` to `AngleSliderModel`.
  - Add `pressPointerAt()` and `movePointerTo()` to `AngleSliderModel`, to check a drag before the pointer lifts.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`ce4d6cf`](https://github.com/chakra-ui/zag/commit/ce4d6cfed80838f1162e447e04ceb357584eaf8a) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - **Breaking:** Change `seeInputSelection(2, 6)` to
  `seeInputSelection({ start: 2, end: 6 })` in `AutocompleteModel` and `PasswordInputModel`.
  - **Breaking:** Add `resetForm()` to `Driver`. Custom drivers need to implement it.
  - Add `resetForm()` to every model. It resets the form around the component.
  - Add `seeItemIsInView()` to `AutocompleteModel`.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`4f69071`](https://github.com/chakra-ui/zag/commit/4f690711e00c27e2c252cf63a7dbbdfca8b287df) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `focusViewport()`, `hoverViewport()`,
  `wheelViewport()`, `focusNextTrigger()`, `focusPreviousTrigger()`, `waitForScrollSettle()`,
  `seeNextTriggerIsFocused()` and `seePreviousTriggerIsFocused()` to `CarouselModel`.
  - Make `CarouselModel`'s `dragViewport()` rest before it releases, so it never counts as a flick, and add
    `flickViewport()` for a fast release.
  - Add `pressViewport()` and `movePointerBy()` to `CarouselModel`, to check a drag before `releasePointer()`.
  - Add `grabScrollPosition()`, `seeScrollPosition()`, `seeItemIsAtStart()`, `seeViewportIsTabStop()`,
    `seeSlidesAreAnnounced()` and their `dontSee` checks to `CarouselModel`.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`2287eee`](https://github.com/chakra-ui/zag/commit/2287eeeb47491aef6167b48389fe0dcafcff312a) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - **Breaking:** Remove `CascadeSelectModel`, since
  `@zag-js/cascade-select` is removed.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`1bd31e4`](https://github.com/chakra-ui/zag/commit/1bd31e4ab23cd33ff5b1d4c268ce265f2c7698a1) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `CheckboxModel`.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`a6a642c`](https://github.com/chakra-ui/zag/commit/a6a642c844790574ee35987ece713f15c44c0810) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `ControlOrMeta` to the click `modifiers`, like in
  `pressKey`.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`7e4e680`](https://github.com/chakra-ui/zag/commit/7e4e680f883a7db03293de699411bbea23ce53ff) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `clickLabel()`, `seeInputSelection()`,
  `seeInputIsFocused()` and `seeTriggerLabel()` to `ClipboardModel`.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`6f0b4bf`](https://github.com/chakra-ui/zag/commit/6f0b4bf9601b8e8c8432c5e4cd722cb648d46b9f) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `CollapsibleModel`.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`993ed4d`](https://github.com/chakra-ui/zag/commit/993ed4df456a06fd9262feb18226db598f76e2ce) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `setComposition()` and `commitComposition()` to
  every model, to test typing with an input method (IME).

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`9937a6a`](https://github.com/chakra-ui/zag/commit/9937a6ac1106fa0fd47967f55aa73d52a22eb8b2) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `seeDropDepth` and the `offset` option of
  `movePointerTo` to the drag and drop model.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`10120c3`](https://github.com/chakra-ui/zag/commit/10120c327b107bc2936139568b6e8b3c502b0a55) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Fix `dragItemTo` and `pressDragHandle` for items
  without a drag handle.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`a6a642c`](https://github.com/chakra-ui/zag/commit/a6a642c844790574ee35987ece713f15c44c0810) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `pressDragHandle` and `movePointerTo` to the drag
  and drop model.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`5fed5a5`](https://github.com/chakra-ui/zag/commit/5fed5a5224df82100c6bd42e3436bcd59bda1807) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - **Breaking:** Make methods that take two values take an
  object, like `fillInput({ index: 0, value: "1" })` instead of `fillInput(0, "1")`:
  - `PinInputModel`: `fillInput`, `seeInputValue`, `seeInputMode`, `seeInputAutocomplete` and `seeInputEnterKeyHint`.
  - `SplitterModel`: `seePanelWidth`, `seeResizeTriggerValue`, `seeResizeTriggerMinValue` and
    `seeResizeTriggerOrientation`.
  - `SchedulerModel`: `seeNumberOfEvents`, `seeNumberOfSeriesEvents`, `seeSeriesDates`, `seeEventInResource` and
    `dontSeeEventInResource`.
  - `ColorPickerModel`: `clickChannelSliderTrack`, `dragChannelSliderThumb` and `seeChannelSliderThumbAt`.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`f8f3d73`](https://github.com/chakra-ui/zag/commit/f8f3d734cc0b6f94fed96764c77ca8aa47e4b1fb) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - **Breaking:** Remove `typeInInput()` from the combobox,
  date picker, editable and number input models. Focus the input, then call `type()`.
  - **Breaking:** Rename model methods so they all follow the same pattern:

    | Model                      | Before                              | After                                                                    |
    | -------------------------- | ----------------------------------- | ------------------------------------------------------------------------ |
    | Dialog                     | `seeCloseIsFocused()`               | `seeCloseTriggerIsFocused()`                                             |
    | Password input             | `seeVisibilityTriggerPressed(bool)` | `seeVisibilityTriggerIsPressed()`, `dontSeeVisibilityTriggerIsPressed()` |
    | Rating group               | `seeItemIsFocusable()`              | `seeItemIsTabbable()`                                                    |
    | Rating group               | `dontSeeItemIsFocusable()`          | `dontSeeItemIsTabbable()`                                                |
    | Scheduler                  | `clickMoreEvents()`                 | `clickMoreEventsTrigger()`                                               |
    | Scheduler                  | `seeEventCount()`                   | `seeNumberOfEvents()`                                                    |
    | Scheduler                  | `seeSeriesCount()`                  | `seeNumberOfSeriesEvents()`                                              |
    | Scroll area                | `wheelViewport(deltaY)`             | `wheelViewport({ deltaY })`                                              |
    | Scroll picker              | `seeAtRest()`                       | `seeIsAtRest()`                                                          |
    | Scroll picker              | `seeItemCentered()`                 | `seeItemIsCentered()`                                                    |
    | Scroll picker              | `wheel(deltaY)`                     | `wheelViewport({ deltaY })`                                              |
    | Segmented control, toolbar | `seeItemIsTabStop()`                | `seeItemIsTabbable()`                                                    |
    | Toolbar                    | `dontSeeItemIsTabStop()`            | `dontSeeItemIsTabbable()`                                                |

  - Add `paste()` to every model.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`940de03`](https://github.com/chakra-ui/zag/commit/940de030383ef61fdbc2fdb78d05da757a28a683) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - **Breaking:** Rename `SliderModel` methods and take
  their values as one object:

  | Before                      | After                                        |
  | --------------------------- | -------------------------------------------- |
  | `clickControlAtPercent(30)` | `clickControl({ percent: 30 })`              |
  | `dragThumbToPercent(0, 80)` | `dragThumb({ index: 0, percent: 80 })`       |
  | `grabPointAtPercent(50)`    | `grabPoint({ percent: 50 })`                 |
  | `seeThumbValue(0, 60)`      | `seeThumbValue({ index: 0, value: 60 })`     |
  | `dontSeeThumbValue(0, 60)`  | `dontSeeThumbValue({ index: 0, value: 60 })` |
  - **Breaking:** Rename `ScrollAreaModel`'s `clickScrollbarAtPercent(80)` to `clickScrollbar({ percent: 80 })`.
  - **Breaking:** Add `movePointerTo()` and `pressPointer()` to `Driver`. Custom drivers need to implement both.
  - Add `pressPointerAt()` and `movePointerTo()` to `SliderModel`, to check a drag before the pointer lifts. Both take
    an `offset` in px.
  - Add `clickLabel()`, `rightClickControl()`, `seeThumbRange()`, and `see` and `dontSee` checks for `ThumbFocusRing`,
    `ThumbIsDragging`, `ThumbIsInvalid` and `ThumbIsTabbable` to `SliderModel`.
  - Add `steps` to `SliderModel`'s `dragThumb()`, to drag in several pointer moves.
  - Add `releasePointer()` to every model.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`1bd31e4`](https://github.com/chakra-ui/zag/commit/1bd31e4ab23cd33ff5b1d4c268ce265f2c7698a1) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `seeIsReadOnly()`, `seeIsRequired()` and their
  `dontSee` checks to `SwitchModel`, and `force` to its `click()`.

- [#3905](https://github.com/chakra-ui/zag/pull/3905)
  [`413a61b`](https://github.com/chakra-ui/zag/commit/413a61b628b57fc5a34c9b04aa9a4969e0813a38) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `seeNodes`, `seeNodeLevel`, and loading, checkbox
  and expand trigger methods to the tree view model.
  - Add `seeDragHandleIsFocused` and the `on` placement to the drag and drop model.
- Updated dependencies [[`913a08b`](https://github.com/chakra-ui/zag/commit/913a08b66833e4b84c5b90c2eef9dd0fefab7518)]:
  - @zag-js/vanilla@2.0.0-next.10
  - @zag-js/core@2.0.0-next.10
  - @zag-js/types@2.0.0-next.10

## 2.0.0-next.9

### Patch Changes

- Updated dependencies []:
  - @zag-js/core@2.0.0-next.9
  - @zag-js/vanilla@2.0.0-next.9
  - @zag-js/types@2.0.0-next.9

## 2.0.0-next.8

### Patch Changes

- [#3818](https://github.com/chakra-ui/zag/pull/3818)
  [`da8c917`](https://github.com/chakra-ui/zag/commit/da8c91779080aba8c21143a922b67bec798b8733) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `ListboxModel.seeListOrientation()`.

  - Add `seeInputAutocomplete()`, `seeInputSelection()`, and `seeVisibilityTriggerPressed()` to `PasswordInputModel`.

  - Add `release: false` to drags and `releasePointer()`, to check a gesture mid-drag.

  - Add scheduler model helpers for drops, slot selection, recurring series, views, the drag preview and announcements.

  - Fix model actions and reads failing when the component renders after page load.

  - Add `ListboxModel.seeItemIsDisabled()`, and `force` to `SelectModel.clickItem()`.

  - Check the thumb as well as the scrollbar in `ScrollAreaModel.seeIsScrolling()`.

- Updated dependencies [[`9a7177c`](https://github.com/chakra-ui/zag/commit/9a7177cc8d647525ce75573e20be8eb65c9ac715)]:
  - @zag-js/types@2.0.0-next.8
  - @zag-js/core@2.0.0-next.8
  - @zag-js/vanilla@2.0.0-next.8

## 2.0.0-next.7

### Patch Changes

- [#3793](https://github.com/chakra-ui/zag/pull/3793)
  [`6fa86e7`](https://github.com/chakra-ui/zag/commit/6fa86e7f6e3e6ed39b2fc3f83897e3f87a6c1007) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `SegmentedControlModel`.

  - Add model helpers for hover, label and item clicks, editable typing, and focus rings (`seeXFocusRing` /
    `dontSeeXFocusRing`).

  - Add `unhover` to `Driver`. Custom drivers need to implement it.

  - Add `userEventInput` to `@zag-js/testing/vitest`, and accept key combos like `"Shift+ArrowUp"` in `pressKey`.

  - Make the jsdom and happy-dom driver behave more like a browser when typing, clicking, focusing and timing frames.

  - Fix the Playwright driver releasing modifier keys a test holds during a click.

  - Make `SliderModel.seeThumbIsReadOnly` also check `data-readonly`.

- Updated dependencies []:
  - @zag-js/core@2.0.0-next.7
  - @zag-js/vanilla@2.0.0-next.7
  - @zag-js/types@2.0.0-next.7

## 2.0.0-next.6

### Patch Changes

- [#3779](https://github.com/chakra-ui/zag/pull/3779)
  [`35088b6`](https://github.com/chakra-ui/zag/commit/35088b6c8f317d87d201bb4037972c0b51f830e6) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Skip loop copies when `CarouselModel` finds items by
  index.

- [#3779](https://github.com/chakra-ui/zag/pull/3779)
  [`693c99e`](https://github.com/chakra-ui/zag/commit/693c99e4c432f9363aee4e231bb5771d34103293) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Rename `CarouselModel`'s `itemGroup` and
  `dragItemGroup` to `viewport` and `dragViewport`.
- Updated dependencies []:
  - @zag-js/core@2.0.0-next.6
  - @zag-js/vanilla@2.0.0-next.6
  - @zag-js/types@2.0.0-next.6

## 2.0.0-next.5

### Minor Changes

- [#3648](https://github.com/chakra-ui/zag/pull/3648)
  [`d072cd2`](https://github.com/chakra-ui/zag/commit/d072cd246a7cb89bd3f870dbdbbaf3df5309bf75) Thanks
  [@github-actions](https://github.com/apps/github-actions)! - - Add `@zag-js/testing`: a model for every component
  (`SelectModel`, `MenuModel`, `DatePickerModel`, …) that drives and checks it through its DOM, with the same methods in
  Vitest (`/vitest`, `/dom`) and Playwright (`/playwright`).

  - Add `playwrightModel` and `domModel` to bind a model you write on `Model` to each runner.

  - Add `startMachine` and `mountMachine` (`/machine`) to test a machine with no markup, or with real elements and no
    framework.

  - Add `checkAccessibility` on every model, which runs axe-core on the component and its portalled parts.

  - Add `installDomShims` (`/dom`) to run models in jsdom or happy-dom.

### Patch Changes

- Updated dependencies [[`d2eea73`](https://github.com/chakra-ui/zag/commit/d2eea73a92378e76e6202d1464610dc47e3419e5),
  [`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6),
  [`3193852`](https://github.com/chakra-ui/zag/commit/3193852eb312d15617838f053e37783a5bf194f6)]:
  - @zag-js/core@2.0.0-next.5
  - @zag-js/types@2.0.0-next.5
  - @zag-js/vanilla@2.0.0-next.5
