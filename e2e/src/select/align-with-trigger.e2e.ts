import type { Locator } from "@playwright/test"
import { expect, test, type Page } from "../../_test"
import { isInViewport } from "../../_utils"

class AlignedSelectModel {
  private root: Locator
  private scopeId: string | null = null

  constructor(
    private page: Page,
    label: string,
  ) {
    this.root = page.locator("[data-select-root]", {
      has: page.locator(`[data-select-label]`, { hasText: new RegExp(`^${label}$`) }),
    })
  }

  goto() {
    return this.page.goto("/select/align-item-with-trigger")
  }

  /** Resolve the scope ID from the root element to find portaled children. */
  private async getScopeId() {
    if (!this.scopeId) {
      this.scopeId = await this.root.getAttribute("data-select-root")
    }
    return this.scopeId!
  }

  get trigger() {
    return this.root.locator("[data-select-trigger]")
  }

  get valueText() {
    return this.root.locator("[data-select-value-text]")
  }

  /** Content is portaled — find via scope ID, not DOM parent. */
  get content() {
    return this.page.locator(`[data-select-content="${this.scopeId}"]`)
  }

  get list() {
    return this.content.locator("[data-select-list]")
  }

  get positioner() {
    return this.page.locator(`[data-select-positioner="${this.scopeId}"]`)
  }

  getItem(text: string) {
    return this.content.locator("[data-select-item]", { hasText: text })
  }

  getItemText(text: string) {
    return this.content.locator("[data-select-item-text]", { hasText: text })
  }

  get checkedItemText() {
    return this.content.locator('[data-select-item-text][data-state="checked"]')
  }

  get highlightedItem() {
    return this.content.locator("[data-select-item][data-highlighted]")
  }

  scrollArrow(placement: "top" | "bottom") {
    return this.positioner.locator(`[data-select-scroll-arrow][data-placement="${placement}"]`)
  }

  async clickTrigger() {
    await this.getScopeId()
    await this.trigger.click()
  }

  async seeDropdown() {
    await expect(this.content).toBeVisible()
  }

  async dontSeeDropdown() {
    await expect(this.content).not.toBeVisible()
  }

  async seeAlignedMode() {
    await expect(this.content).toHaveAttribute("data-align-with-trigger", "")
  }

  async seeFallbackMode() {
    const attr = await this.content.getAttribute("data-align-with-trigger")
    expect(attr).toBeNull()
  }

  async seeSelectedItemAligned() {
    const valueBox = await this.valueText.boundingBox()
    const itemBox = await this.checkedItemText.boundingBox()
    expect(valueBox).toBeTruthy()
    expect(itemBox).toBeTruthy()
    expect(Math.abs(valueBox!.x - itemBox!.x)).toBeLessThan(2)
    expect(Math.abs(valueBox!.y - itemBox!.y)).toBeLessThan(2)
  }

  async seeScrollArrow(placement: "top" | "bottom") {
    await expect(this.scrollArrow(placement)).toHaveAttribute("data-state", "visible")
  }

  async dontSeeScrollArrow(placement: "top" | "bottom") {
    await expect(this.scrollArrow(placement)).toHaveAttribute("data-state", "hidden")
  }

  async seeItemInViewport(text: string) {
    expect(await isInViewport(this.content, this.getItem(text))).toBe(true)
  }
}

test.describe("select / align with trigger", () => {
  test.describe("middle (aligned mode)", () => {
    let I: AlignedSelectModel

    test.beforeEach(async ({ page }) => {
      I = new AlignedSelectModel(page, "Middle")
      await I.goto()
    })

    test("should align selected item text with trigger value text", async () => {
      await I.clickTrigger()
      await I.seeDropdown()
      await I.seeAlignedMode()
      await I.seeSelectedItemAligned()
    })

    test("should select a different item, reopen, and realign", async () => {
      await I.clickTrigger()
      await I.seeDropdown()

      await I.getItem("Cherry").click()
      await I.dontSeeDropdown()
      await expect(I.valueText).toHaveText("Cherry")

      await I.clickTrigger()
      await I.seeDropdown()
      await I.seeAlignedMode()
      await I.seeSelectedItemAligned()
    })

    test("should navigate down with arrow keys", async () => {
      await I.clickTrigger()
      await I.seeDropdown()

      await I.content.press("ArrowDown")
      await expect(I.highlightedItem).toBeVisible()

      await I.content.press("ArrowDown")
      await I.content.press("ArrowDown")
      await expect(I.highlightedItem).toHaveAttribute("data-value", "papaya")
    })

    test("should navigate up with arrow keys", async () => {
      await I.clickTrigger()
      await I.seeDropdown()

      await I.content.press("ArrowUp")
      await expect(I.highlightedItem).toBeVisible()

      await I.content.press("ArrowUp")
      await I.content.press("ArrowUp")
      await expect(I.highlightedItem).toHaveAttribute("data-value", "honeydew")
    })

    test("should close cleanly on escape", async () => {
      await I.clickTrigger()
      await I.seeDropdown()

      await I.content.press("Escape")
      await I.dontSeeDropdown()
    })
  })

  test.describe("top edge (constrained aligned)", () => {
    let I: AlignedSelectModel

    test.beforeEach(async ({ page }) => {
      I = new AlignedSelectModel(page, "Top")
      await I.goto()
    })

    test("should open and show selected item near top edge", async () => {
      await I.clickTrigger()
      await I.seeDropdown()
      await I.seeItemInViewport("Pineapple")
    })
  })

  test.describe("bottom edge (fallback mode)", () => {
    let I: AlignedSelectModel

    test.beforeEach(async ({ page }) => {
      I = new AlignedSelectModel(page, "Bottom")
      await I.goto()
    })

    test("should fall back to standard positioning", async () => {
      await I.clickTrigger()
      await I.seeDropdown()
      await I.seeFallbackMode()
    })

    test("should have selected item visible in fallback mode", async () => {
      await I.clickTrigger()
      await I.seeDropdown()
      await I.seeItemInViewport("Watermelon")
    })
  })
  test.describe("list sizing", () => {
    test.skip(!!process.env.FRAMEWORK && process.env.FRAMEWORK !== "react", "React sizing fixtures")

    for (const [label, style] of [
      ["Short", ""],
      ["Short", "border: 4px solid black;"],
      ["Short", "padding: 8px;"],
      ["Short RTL", "border: 4px solid black;"],
      ["Short", "border: 4px solid black; transform: scale(0.98);"],
    ]) {
      test(`should fit ${label} with ${style || "no content offset"}`, async ({ page }) => {
        const I = new AlignedSelectModel(page, label)
        await I.goto()
        await page.addStyleTag({ content: `[data-select-content] { ${style} }` })
        await I.clickTrigger()
        await I.seeDropdown()
        await I.seeAlignedMode()
        await expect.poll(() => I.list.evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0)
        await I.dontSeeScrollArrow("top")
        await I.dontSeeScrollArrow("bottom")
      })
    }

    test("should fit a short list with a header above it", async ({ page }) => {
      const I = new AlignedSelectModel(page, "Short")
      await I.goto()
      await page.addStyleTag({
        content: '[data-select-content]::before { content: "Fruits"; display: block; height: 24px; flex-shrink: 0; }',
      })
      await I.clickTrigger()
      await I.seeDropdown()
      await I.seeAlignedMode()
      await expect.poll(() => I.list.evaluate((el) => el.scrollHeight - el.clientHeight)).toBe(0)
    })

    test("should keep the last item aligned in an overflowing bordered list", async ({ page }) => {
      const I = new AlignedSelectModel(page, "Long End")
      await I.goto()
      await page.addStyleTag({ content: "[data-select-content] { border: 4px solid black; }" })
      await I.clickTrigger()
      await I.seeDropdown()
      await I.seeAlignedMode()
      await expect.poll(() => I.list.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeGreaterThan(0)
      await expect
        .poll(() => I.list.evaluate((el) => Math.abs(el.scrollHeight - el.clientHeight - el.scrollTop)))
        .toBeLessThan(2)
      await I.seeSelectedItemAligned()
    })
  })
})
