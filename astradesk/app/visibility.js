// Only restore a window we parked ourselves. User-initiated hides take priority.
class Visibility {
  constructor(win) {
    this.win = win;
  }
  park(point) {
    if (!this.win.isVisible() || this.win.isFocused()) return false;
    if (point) {
      const b = this.win.getBounds();
      if (
        point.x < b.x ||
        point.y < b.y ||
        point.x >= b.x + b.width ||
        point.y >= b.y + b.height
      )
        return false;
    }
    this.parked = true;
    this.win.hide();
    return true;
  }
  restore() {
    if (!this.parked) return;
    this.parked = false;
    if (!this.win.isDestroyed() && !this.win.isVisible())
      this.win.showInactive();
  }
}
module.exports = { Visibility };
