// The picture of a result: the hillside with the number fed, 1080 by 1350, drawn on this device.
(() => {
  const S = globalThis.LF_SHELL;
  const W = 1080, H = 1350, SKY = 340; // extra sky above the hillside, for the words
  const INK = "#12301f";
  const frame = () => new Promise((done) => requestAnimationFrame(done));

  /** The same hillside as in the game, at the foot of the picture, with its sky carried on up to the top. */
  async function hillside(fed, baskets) {
    const canvas = document.createElement("canvas");
    // It needs a place on the page to have a size, so it sits out of sight for a moment.
    canvas.style.cssText = `position:fixed;left:-${W + 100}px;top:0;width:${W}px;height:${H - SKY}px;pointer-events:none`;
    canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);
    try {
      const crowd = globalThis.LF_createCrowd(canvas, { hour: "manual" });
      crowd.hour?.(0.25);
      crowd.baskets?.(baskets, true);
      crowd.feed(fed, () => {}, true);
      await frame();
      await frame();
      const copy = document.createElement("canvas");
      copy.width = W;
      copy.height = H;
      const ctx = copy.getContext("2d");
      // More sky above: the colour of its corner, with the glow around the sun fading out as it rises.
      const strip = document.createElement("canvas");
      strip.width = W;
      strip.height = SKY + 1;
      const sky = strip.getContext("2d");
      sky.imageSmoothingQuality = "high";
      sky.drawImage(canvas, 0, 0, canvas.width, 1, 0, 0, W, SKY + 1);
      const fade = sky.createLinearGradient(0, 0, 0, SKY);
      fade.addColorStop(0.2, "#0000");
      fade.addColorStop(1, "#000");
      sky.globalCompositeOperation = "destination-in";
      sky.fillStyle = fade;
      sky.fillRect(0, 0, W, SKY + 1);
      const [r, g, b] = canvas.getContext("2d").getImageData(1, 0, 1, 1).data;
      ctx.fillStyle = `rgb(${r} ${g} ${b})`;
      ctx.fillRect(0, 0, W, SKY + 1);
      ctx.drawImage(strip, 0, 0);
      ctx.drawImage(canvas, 0, SKY, W, H - SKY);
      crowd.destroy?.();
      return copy;
    } finally {
      canvas.remove();
    }
  }

  /** Writes text no wider than the picture allows, making it smaller when it has to. */
  function write(ctx, text, y, size, font) {
    ctx.font = font(size);
    const wide = ctx.measureText(text).width;
    if (wide > W - 144) ctx.font = font(size * (W - 144) / wide);
    ctx.fillText(text, 72, y);
  }

  async function draw({ date, fed, haul, baskets }) {
    const serif = (size) => `400 ${size}px "Young Serif", Georgia, serif`;
    const plain = (weight) => (size) => `${weight} ${size}px "Figtree", system-ui, sans-serif`;
    await Promise.all([document.fonts.load(serif(80)), document.fonts.load(plain(600)(40)), document.fonts.load(plain(800)(200))]).catch(() => {});
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(await hillside(fed, baskets), 0, 0);
    ctx.fillStyle = INK;
    ctx.textBaseline = "alphabetic";
    write(ctx, "Small Lunch", 132, 68, serif);
    write(ctx, date, 188, 36, plain(600));
    write(ctx, fed.toLocaleString("en-US"), 396, 210, plain(800));
    write(ctx, haul ? `of 5,000 fed with ${haul}` : "of 5,000 fed", 484, 42, plain(700));
    if (baskets) write(ctx, `and ${baskets} ${baskets === 1 ? "basket" : "baskets"} left over`, 540, 42, plain(700));
    return new Promise((done, fail) => canvas.toBlob((blob) => (blob ? done(blob) : fail(new Error("no picture"))), "image/png"));
  }

  /** Shows the picture in the sheet, with ways to keep it or send it. */
  S.picture = (result) => {
    const words = `Small Lunch, ${result.date}: ${result.fed.toLocaleString("en-US")} of 5,000 fed`;
    S.openSheet("Your picture", '<p class="quiet" id="drawing" role="status">Drawing the hillside…</p>', async (sheet) => {
      const body = sheet.querySelector(".sheet-body");
      try {
        const blob = await draw(result);
        if (!sheet.open || !body.isConnected) return;
        const url = URL.createObjectURL(blob);
        const file = new File([blob], `small-lunch-${result.day}.png`, { type: "image/png" });
        const canShare = Boolean(navigator.canShare?.({ files: [file] }));
        body.innerHTML = `<img class="card" src="${url}" width="${W}" height="${H}" alt="${S.escape(words)}">
          <div class="steps pair">${canShare ? '<button id="send">Share the picture</button>' : ""}<a class="button ${canShare ? "second" : ""}" href="${url}" download="${file.name}">Save the picture</a></div>
          <p class="note" role="status"></p>`;
        const note = body.querySelector(".note");
        note.classList.add("good");
        setTimeout(() => note.append("Your picture is ready."), 50);
        sheet.addEventListener("close", () => setTimeout(() => URL.revokeObjectURL(url), 60_000), { once: true });
        body.querySelector("#send")?.addEventListener("click", async () => {
          try { await navigator.share({ files: [file], text: result.text }); } catch (error) {
            if (error?.name === "AbortError") return;
            note.classList.remove("good");
            note.textContent = "Sharing didn't work here. Save the picture instead.";
          }
        });
      } catch {
        if (body.isConnected) body.innerHTML = '<p>The picture couldn\'t be drawn in this browser. A screenshot of your result works too.</p>';
      }
    });
  };
})();
