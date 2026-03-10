import { BasePage } from "../base/BasePage";
export class LoginPage extends BasePage {
  async login(username: string, password: string) {
    await this.type("#username", username);
    await this.type("#password", password);
    await this.click("#loginBtn");
  }
  async verifyDashboard() {
    await this.waitForVisible("#dashboard");
  }
}