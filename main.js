function runSimulation() {
  const output = document.getElementById("output");
  let log = "";

  const nokia = new Mobile("Nokia");
  const iphone = new Mobile("iPhone");

  nokia.turnOn();
  iphone.turnOn();
  log += `${nokia.getStatus()}\n${iphone.getStatus()}\n\n`;

  log += nokia.writeMessage("Chào iPhone! Bạn khỏe không?") + "\n";

  log += nokia.sendMessageTo(iphone) + "\n";

  log += "\n📥 Hộp thư đến của iPhone:\n" + iphone.viewInbox();

  output.textContent = log;
}
