// npm start          the game on this computer only, at http://localhost:5195
// npm run church     the same, and phones on the same Wi-Fi can join in
import { networkInterfaces } from "node:os";
import { addresses, createGame, outward } from "./server.mjs";

const church = process.argv.includes("--church");
const port = Number(process.env.PORT) || 5195;

let found = church ? addresses(networkInterfaces(), await outward()) : [];
const game = createGame({ church, address: () => found[0]?.address ?? "" });
// Wi-Fi can come back with a different address, so keep checking.
if (church) setInterval(async () => { found = addresses(networkInterfaces(), await outward()); }, 15_000).unref();

// 0.0.0.0 is every network this computer is on, itself included. Windows would still let a second copy of the
// game quietly take over 127.0.0.1, so there both are held.
const places = !church ? ["127.0.0.1"] : process.platform === "win32" ? ["127.0.0.1", "0.0.0.0"] : ["0.0.0.0"];
try {
  for (const place of places) await game.listen(port, place);
} catch (error) {
  console.error(error.code === "EADDRINUSE"
    ? `The game is already running in another window, or something else is using port ${port}. Close that window and try again.`
    : `The game could not start: ${error.message}`);
  process.exit(1);
}

if (!church) console.log(`Small Lunch: http://localhost:${port}`);
else {
  const [best, ...others] = found;
  console.log(`
Small Lunch is ready for church.

  1. On this computer, open       http://localhost:${port}/church
  2. ${best ? `Phones on the same Wi-Fi go to  http://${best.address}:${port}/join` : "This computer is not on a network, so phones can't join yet. The game still works without them."}
     The leader's page shows the same address as a code to scan.
  3. Keep this window open until you are finished, and stop the computer from going to sleep.
     To stop the game, close this window or press Ctrl and C.

If a phone can't open the page:
  - Check it is on the same Wi-Fi as this computer. Guest Wi-Fi often keeps devices apart.
  - If Windows asks about Node.js, choose Allow. If it never asked, whoever looks after this
    computer may need to allow Node.js through the firewall for this network.${others.length ? `\n  - Try this address instead: ${others.map((o) => `http://${o.address}:${port}/join`).join(" or ")}` : ""}
`);
}
