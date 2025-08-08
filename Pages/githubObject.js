export class githubPage {
    constructor(page) {
        this.page = page;

        // Login
        this.username_textbox = page.getByRole('textbox', { name: 'Username' });
        this.password_textbox = page.getByRole('textbox', { name: 'Password' });
        this.login_button = page.getByRole('button', { name: 'Log in' });

        // Home
        this.home_link = page.getByRole('menuitem', { name: 'Home' });
        this.starthere_button = page.getByRole('link', { name: 'Start here »' });

        // Logout
        this.profile_button = page.getByRole('button', { name: 'User menu' });
        this.logout_button = page.getByRole('menuitem', { name: 'Log out' });
    }

    async gotoWebsite() {
        await this.page.goto('https://school.moodledemo.net/login/index.php');
    }

    async login(username, password) {
        await this.username_textbox.fill(username);
        await this.password_textbox.fill(password);
        await this.login_button.click();
    }

    async home() {
        await this.home_link.click();
        await this.starthere_button.click();

        // Handle iframe dynamically
        const frameLocator = this.page.frameLocator('iframe[title="Dean of Education"]');
        await frameLocator.getByRole('button', { name: 'Play' }).click();
    }

    async logout() {
        await this.profile_button.click();
        await this.logout_button.click();
    }
}
