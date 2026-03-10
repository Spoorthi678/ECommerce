class LoginPage {

constructor(page){
this.page = page
this.email = '#email'
this.password = '#password'
this.loginBtn = 'button[type="submit"]'
}

async login(email,password){

await this.page.fill(this.email,email)
await this.page.fill(this.password,password)
await this.page.click(this.loginBtn)

}

}

module.exports = LoginPage