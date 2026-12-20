class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameBox = page.getByLabel('Username');
    this.passwordBox = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
  }

  async login(username, password) {
    await this.usernameBox.fill(username);
    await this.passwordBox.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };