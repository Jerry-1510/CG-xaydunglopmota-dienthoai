class Mobile {
  constructor(name) {
    this.name = name;
    this.pin = 100;
    this.isOn = false;
    this.draftMessage = "";
    this.inbox = [];
    this.sentMessages = [];
  }

  checkPower() {
    return this.isOn;
  }

  turnOn() {
    this.isOn = true;
  }

  turnOff() {
    this.isOn = false;
  }

  charge() {
    if (this.pin < 100) this.pin++;
  }

  useBattery() {
    if (this.pin > 0) this.pin--;
  }

  writeMessage(message) {
    if (!this.isOn) return "Điện thoại đang tắt!";
    this.useBattery();
    this.draftMessage = message;
    return `Đang soạn: "${message}"`;
  }

  sendMessageTo(otherMobile) {
    if (!this.isOn || this.pin <= 0)
      return "Không thể gửi! Điện thoại đang tắt hoặc hết pin.";
    if (this.draftMessage === "") return "Không có tin nhắn để gửi.";

    this.useBattery();
    this.sentMessages.push(this.draftMessage);
    otherMobile.receiveMessage(this.draftMessage);
    let msg = this.draftMessage;
    this.draftMessage = "";
    return `Đã gửi: "${msg}" tới ${otherMobile.name}`;
  }

  receiveMessage(message) {
    if (this.isOn) {
      this.inbox.push(message);
      this.useBattery();
    }
  }

  viewInbox() {
    if (!this.isOn) return "Điện thoại đang tắt!";
    this.useBattery();
    return this.inbox.length ? this.inbox.join("\n") : "Không có tin nhắn.";
  }

  viewSentMessages() {
    if (!this.isOn) return "Điện thoại đang tắt!";
    this.useBattery();
    return this.sentMessages.length
      ? this.sentMessages.join("\n")
      : "Chưa gửi tin nhắn nào.";
  }

  getStatus() {
    return `📱 ${this.name} - Pin: ${this.pin}% - ${this.isOn ? "Bật" : "Tắt"}`;
  }
}
