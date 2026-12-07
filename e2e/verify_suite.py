import os, sys, time, subprocess, json
from playwright.sync_api import sync_playwright

WEB_DIR = r"D:\Projects\Ethereaa-EA\web"
SHOT_DIR = r"D:\Projects\Ethereaa-EA\replica\clone-screens"
os.makedirs(SHOT_DIR, exist_ok=True)

proc = subprocess.Popen(
    ["cmd", "/c", "npx", "vite", "preview", "--port", "4173", "--host", "127.0.0.1", "--strictPort"],
    cwd=WEB_DIR,
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
)

URL = "http://127.0.0.1:4173/"
results = []

def record(cid, ok, detail=""):
    results.append({"id": cid, "passed": bool(ok), "detail": detail})
    print(f"[{'PASS' if ok else 'FAIL'}] {cid}: {detail}")

try:
    time.sleep(2.2)
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch(channel="chrome", headless=True)
        except Exception:
            browser = p.chromium.launch(channel="msedge", headless=True)

        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        console_errors, page_errors, bad_local = [], [], []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: page_errors.append(str(e)))
        page.on("response", lambda r: bad_local.append(f"{r.status} {r.url}") if ("127.0.0.1" in r.url and r.status >= 400) else None)

        page.goto(URL, wait_until="networkidle", timeout=20000)
        page.wait_for_timeout(600)
        page.screenshot(path=os.path.join(SHOT_DIR, "L01_light_hero.png"))

        # THEME-01: Default theme MUST be Light, toggle switches cleanly to Dark and persists on reload
        def_theme = page.evaluate("document.documentElement.dataset.theme")
        def_meta = page.evaluate("document.querySelector('meta[name=\"color-scheme\"]')?.content")
        page.locator("#theme-toggle").click()
        page.wait_for_timeout(200)
        dark_theme = page.evaluate("document.documentElement.dataset.theme")
        page.screenshot(path=os.path.join(SHOT_DIR, "D01_dark_hero.png"))
        page.reload(wait_until="networkidle")
        persisted_dark = page.evaluate("document.documentElement.dataset.theme")
        # Switch back to Light Mode so we capture ALL Light Mode sections cleanly!
        page.locator("#theme-toggle").click()
        page.wait_for_timeout(200)
        back_light = page.evaluate("document.documentElement.dataset.theme")
        record("THEME-01", def_theme == "light" and def_meta == "light" and dark_theme == "dark" and persisted_dark == "dark" and back_light == "light",
               f"default={def_theme}/{def_meta}, dark={dark_theme}, persisted={persisted_dark}, back={back_light}")

        # Check brand, zero QRIS on home, WhatsApp CTA, zero desktop overflow
        ov_desk = page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth")
        qris_on_home = page.locator(".qris-img").count()
        brand_txt = page.locator("header").inner_text()
        wa_link_home = page.locator("header a[href*='wa.me/6285187034541']").count()
        record("HOME-01", ov_desk and qris_on_home == 0 and ("ETHEREAA" in brand_txt) and ("DIGITAL SERVICE" in brand_txt) and wa_link_home >= 1,
               f"overflow_ok={ov_desk}, qris_on_home={qris_on_home}, wa_links={wa_link_home}")

        # F01: 3-Engine Identity Chips + Tabs + Specs Dialog + IP-SAFE Zero Leak Check
        full_body_txt = page.locator("body").inner_text()
        leaked = [tok for tok in ["Donchian", "0.236", "0.382", "0.786", "20250620", "20261204", "20250901", "Exness-MT5Real7", "Bollinger", "ATR Cap", "Wick", "Cooldown 25s", "EFM-04", "EFM-02", "EFM-06"] if tok in full_body_txt]
        has_full_names = ("Ethereaa High-Speed Scalper" in full_body_txt) and ("Ethereaa Fibo Momentum" in full_body_txt) and ("Ethereaa Gold Breakthrough" in full_body_txt)
        no_json_export = page.locator("#btn-export-audit").count() == 0
        record("IP-SAFE", len(leaked) == 0 and has_full_names and no_json_export, f"leaked={leaked}, full_names={has_full_names}, no_json_btn={no_json_export}")

        page.locator(".js-jump-engine[data-engine='EHSS']").click()
        page.wait_for_timeout(150)
        ehss_txt = page.locator("#engine-panel-host").inner_text()
        page.get_by_role("tab", name="EFM").click()
        efm_txt = page.locator("#engine-panel-host").inner_text()
        page.get_by_role("tab", name="EGB").click()
        egb_txt = page.locator("#engine-panel-host").inner_text()
        page.get_by_role("tab", name="EGB").press("ArrowRight")
        combo_sel = page.get_by_role("tab", name="COMBO 2").get_attribute("aria-selected")
        record("F01-H1", ("+$674.70" in ehss_txt) and ("+$126.86" in efm_txt) and ("+$1,248.60" in egb_txt) and (combo_sel == "true"),
               f"EHSS/EFM/EGB verified & ArrowRight -> COMBO2={combo_sel}")
        page.locator("#engines").scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOT_DIR, "L02_light_engines.png"))

        page.locator("#btn-open-specs").click()
        dlg_open = page.evaluate("document.getElementById('specs-dialog').open")
        page.keyboard.press("Escape")
        dlg_closed = not page.evaluate("document.getElementById('specs-dialog').open")
        record("F01-H2", dlg_open and dlg_closed, f"Specs dialog open={dlg_open}, closed={dlg_closed}")

        # F01-E1: Audit Lab EGB $200 advisory (refined persuasive tone, not harsh alarmist)
        page.locator("#bukti").scroll_into_view_if_needed()
        page.locator(".js-audit-engine[data-engine='EGB']").click()
        page.wait_for_timeout(250)
        egb_pressed = page.locator(".js-audit-engine[data-engine='EGB']").get_attribute("aria-pressed")
        combo_pressed = page.locator(".js-audit-engine[data-engine='COMBO2']").get_attribute("aria-pressed")
        g_cls = page.locator("#audit-guardrail").get_attribute("class") or ""
        g_txt = page.locator("#audit-guardrail").inner_text()
        record("F01-E1", ("advisory" in g_cls) and ("REKOMENDASI SKALA MODAL" in g_txt) and (egb_pressed == "true") and (combo_pressed == "false"),
               f"EGB advisory & pill state verified (egb={egb_pressed}, combo={combo_pressed})")
        page.screenshot(path=os.path.join(SHOT_DIR, "L03_light_audit.png"))
        page.locator("#audit-tbody").scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOT_DIR, "L06_light_table.png"))

        # F02: Home Calculator manual test + Pricing Light Mode shot
        page.locator("#harga").scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOT_DIR, "L04_light_pricing.png"))
        page.locator("#kalkulator").scroll_into_view_if_needed()
        page.locator("#calc-idr-rate").fill("16000")
        page.locator("#calc-myr-rate").fill("4.5")
        calc_usdt = page.locator("#calc-total-usdt").inner_text()
        calc_myr = page.locator("#calc-total-myr").inner_text()
        record("F02-E1", ("62.44 USDT" in calc_usdt) and ("280.97" in calc_myr), f"Home calc 999k IDR -> {calc_usdt} / {calc_myr}")
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOT_DIR, "L05_light_calc.png"))

        # F03: Pricing CTA navigates to dedicated /checkout route
        page.locator("#harga").scroll_into_view_if_needed()
        page.locator(".js-order-tier[data-tier-id='annual']").click()
        page.wait_for_timeout(400)
        cur_url = page.url
        qris_w = page.evaluate("document.querySelector('.qris-img')?.naturalWidth || 0")
        qris_txt = page.locator("#panel-qris").inner_text()
        record("CHK-01", ("/checkout" in cur_url) and ("tier=annual" in cur_url) and qris_w > 200 and ("Ethereaa Digital Service" in qris_txt) and ("ID1026639950157" in qris_txt),
               f"Routed to {cur_url}, QRIS naturalWidth={qris_w}")

        # Fill buyer details & inspect WhatsApp template
        page.locator("#buyer-name-input").fill("Budi")
        page.locator("#checkout-mt5-input").fill("880123456")
        wa_preview = page.locator(".js-wa-template-preview").inner_text()
        wa_href = page.locator(".js-wa-order-link").get_attribute("href") or ""
        page.locator("#btn-copy-wa-template").click()
        copy_tpl_txt = page.locator("#btn-copy-wa-template").inner_text()
        record("CHK-WA", ("wa.me/6285187034541" in wa_href) and ("Rp 1.999.000" in wa_preview) and ("Budi" in wa_preview) and ("880123456" in wa_preview) and ("✓" in copy_tpl_txt),
               f"WA template synced + wa.me/6285187034541 verified")
        page.screenshot(path=os.path.join(SHOT_DIR, "S07_checkout_qris.png"))

        # Switch to USDT (BEP20) tab on /checkout
        page.get_by_role("tab", name="USDT / Crypto (BEP20)").click()
        wallet_txt = page.locator("#usdt-wallet-addr").inner_text()
        wa_usdt_preview = page.locator(".js-wa-template-preview").inner_text()
        page.locator("#btn-copy-wallet").click()
        copy_w_txt = page.locator("#btn-copy-wallet").inner_text()
        record("CHK-USDT", ("0x3c4e7acd305ade7d12aa998fee2707c952812399" in wallet_txt) and ("USDT" in wa_usdt_preview) and ("✓" in copy_w_txt),
               f"USDT BEP20 wallet & WA USDT template verified")
        page.screenshot(path=os.path.join(SHOT_DIR, "S08_checkout_usdt.png"))
        page.locator("#theme-toggle").click()
        page.wait_for_timeout(250)
        page.screenshot(path=os.path.join(SHOT_DIR, "D02_dark_checkout.png"))
        page.locator("#theme-toggle").click()
        page.wait_for_timeout(250)

        # Switch to EN on /checkout & navigate back home
        page.locator(".lang-btn[data-lang='en']").click()
        page.wait_for_timeout(200)
        h1_chk_en = page.locator("h1").first.inner_text()
        page.locator(".js-nav-home").first.click()
        page.wait_for_timeout(200)
        back_home_ok = page.url.rstrip("/").endswith(":4173") and ("Precision Gold" in page.locator("h1").first.inner_text())
        record("F04-EN", ("Complete Your MT5 Suite Order" in h1_chk_en) and back_home_ok, f"EN checkout & back home verified")

        # FAQ & Legal Modal on Home
        page.locator("#faq").scroll_into_view_if_needed()
        page.locator("#faq-btn-0").click()
        faq0_exp = page.locator("#faq-btn-0").get_attribute("aria-expanded")
        page.locator("#open-risk-modal").click()
        legal_open = page.evaluate("document.getElementById('legal-dialog').open")
        page.keyboard.press("Escape")
        legal_closed = not page.evaluate("document.getElementById('legal-dialog').open")
        record("F05-H1", faq0_exp == "true" and legal_open and legal_closed, "FAQ & legal dialog pass")
        page.locator("#footer").scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(SHOT_DIR, "L07_light_footer.png"))

        # Mobile 390x844 on BOTH / and /checkout
        mctx = browser.new_context(viewport={"width": 390, "height": 844})
        mpage = mctx.new_page()
        mpage.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        mpage.on("pageerror", lambda e: page_errors.append(str(e)))
        mpage.goto(URL, wait_until="networkidle", timeout=20000)
        mpage.wait_for_timeout(300)
        ov_mob_home = mpage.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth")
        mpage.screenshot(path=os.path.join(SHOT_DIR, "M01_mobile_home_390.png"))
        mpage.locator(".hero .js-go-checkout").click()
        mpage.wait_for_timeout(400)
        ov_mob_chk = mpage.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth")
        mpage.screenshot(path=os.path.join(SHOT_DIR, "S10_mobile_checkout_390.png"))
        record("MOB-390", ov_mob_home and ov_mob_chk and ("/checkout" in mpage.url),
               f"Mobile 390px home_ok={ov_mob_home}, checkout_ok={ov_mob_chk}")

        record("SYS-01", len(console_errors) == 0 and len(page_errors) == 0 and len(bad_local) == 0,
               f"console_err={len(console_errors)}, page_err={len(page_errors)}, local_4xx_5xx={len(bad_local)}")
        if console_errors or page_errors or bad_local:
            print("ERRORS:", console_errors, page_errors, bad_local)
        browser.close()
finally:
    proc.terminate()
    try:
        proc.wait(timeout=3)
    except Exception:
        proc.kill()

passed = sum(1 for r in results if r["passed"])
print(f"\nSUMMARY: {passed}/{len(results)} E2E checks passed")
sys.exit(0 if passed == len(results) else 1)
