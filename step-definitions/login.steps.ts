import { Given, When, Then } from "@cucumber/cucumber";
import { LoginPage } from "../pages/LoginPage";

let loginPage: LoginPage;

Given("user navigates to login page", async function () {
  loginPage = new LoginPage(this.page);
  await loginPage.navigate("/login");
});

When("user logs in with {string} and {string}", async function (u, p) {
  await loginPage.login(u, p);
});

Then("dashboard should be visible", async function () {
  await loginPage.verifyDashboard();
});