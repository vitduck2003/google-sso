# 🔐 Google SSO Authentication with NestJS# 🔐 Google SSO Authentication with NestJS



A complete **Google Single Sign-On (SSO)** implementation using **NestJS** and **Passport.js**. This project provides secure user authentication via Google OAuth 2.0 with session management.A complete **Google Single Sign-On (SSO)** implementation using **NestJS** and **Passport.js**. This project provides secure user authentication via Google OAuth 2.0 with session management.



## ✨ Features## ✨ Features



- 🚀 **Google OAuth 2.0** authentication- 🚀 **Google OAuth 2.0** authentication

- 🔒 **Session-based** user management  - 🔒 **Session-based** user management  

- 🎨 **Clean UI** for testing authentication flow- 🎨 **Clean UI** for testing authentication flow

- 🛡️ **TypeScript** for type safety- 🛡️ **TypeScript** for type safety

- ⚡ **Hot reload** development environment- ⚡ **Hot reload** development environment

- 📱 **Responsive** design for mobile/desktop- 📱 **Responsive** design for mobile/desktop



## 🏗️ Architecture## 🏗️ Architecture

    <p align="center">

```<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>

┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>

│     Client      │    │   NestJS App    │    │   Google OAuth  │<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>

│   (Browser)     │    │                 │    │                 │<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>

└─────────────────┘    └─────────────────┘    └─────────────────┘<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>

         │                       │                       │<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>

         │  1. GET /auth/google  │                       │<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>

         ├──────────────────────►│                       │  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>

         │                       │  2. Redirect to       │    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>

         │                       ├──────────────────────►│  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>

         │                       │     Google OAuth      │</p>

         │  3. Google Login Page │                       │  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)

         │◄──────────────────────┼───────────────────────┤  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

         │                       │                       │

         │  4. User Consent      │                       │## Description

         ├───────────────────────┼──────────────────────►│

         │                       │  5. Callback with     │[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

         │                       │◄──────────────────────┤

         │                       │     auth code         │## Project setup

         │  6. User Profile      │                       │

         │◄──────────────────────┤                       │```bash

```$ npm install

```

## 📁 Project Structure

## Compile and run the project

```

src/```bash

├── main.ts                    # Application entry point# development

├── app.module.ts             # Root module$ npm run start

└── auth-google/

    ├── auth-google.controller.ts  # Authentication routes# watch mode

    ├── auth-google.module.ts      # Auth module configuration$ npm run start:dev

    ├── google.strategy.ts         # Passport Google strategy

    └── session.serializer.ts     # Session management# production mode

```$ npm run start:prod

```

## 🚀 Quick Start

## Run tests

### 1. Clone & Install

```bash

```bash# unit tests

git clone <repository-url>$ npm run test

cd google-sso

npm install# e2e tests

```$ npm run test:e2e



### 2. Google Cloud Setup# test coverage

$ npm run test:cov

1. Go to [Google Cloud Console](https://console.cloud.google.com/)```

2. Create a new project or select existing one

3. Enable **Google+ API**## Deployment

4. Create **OAuth 2.0 Client ID**:

   - Application type: **Web application**When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

   - Authorized redirect URIs: `http://localhost:3000/auth/google/callback`

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

### 3. Environment Configuration

```bash

Copy `.env.example` to `.env` and fill in your Google credentials:$ npm install -g @nestjs/mau

$ mau deploy

```bash```

cp .env.example .env

```With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.



```env## Resources

GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com

GOOGLE_CLIENT_SECRET=your-google-client-secretCheck out a few resources that may come in handy when working with NestJS:

GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback

SESSION_SECRET=your-super-secret-session-key- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.

```- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).

- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).

### 4. Run the Application- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.

- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).

```bash- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).

# Development mode- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).

npm run start:dev- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).



# Production mode## Support

npm run start:prod

```Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).



Visit `http://localhost:3000` to test the authentication flow.## Stay in touch



## 🔄 Authentication Flow- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)

- Website - [https://nestjs.com](https://nestjs.com/)

### Step 1: Initial Request- Twitter - [@nestframework](https://twitter.com/nestframework)

```

User visits: http://localhost:3000/auth/google## License

```

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

### Step 2: Google OAuth Redirect
```
App redirects to: https://accounts.google.com/oauth/authorize?
  client_id=YOUR_CLIENT_ID&
  redirect_uri=http://localhost:3000/auth/google/callback&
  scope=email+profile&
  response_type=code
```

### Step 3: User Consent
User logs in and grants permissions on Google's consent screen.

### Step 4: Callback Processing
```
Google redirects back to: /auth/google/callback?code=AUTHORIZATION_CODE
App exchanges code for access token and user profile
```

### Step 5: Session Creation
```
User information is stored in server-side session
User is redirected to success page with profile info
```

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Homepage with login button |
| `GET` | `/auth/google` | Initiate Google OAuth flow |
| `GET` | `/auth/google/callback` | Handle OAuth callback |
| `GET` | `/auth/logout` | Clear session and logout |

## 🔧 Configuration Details

### Google Strategy Configuration

```typescript
// src/auth-google/google.strategy.ts
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor() {
    super({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
      scope: ['email', 'profile'],
    });
  }
}
```

### Session Configuration

```typescript
// src/main.ts
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  }),
);
```

## 🧪 Testing

### Manual Testing
1. Start the application: `npm run start:dev`
2. Open browser: `http://localhost:3000`
3. Click "Login with Google"
4. Complete Google authentication
5. Verify user profile is displayed
6. Test logout functionality

### Build Testing
```bash
# Check for TypeScript errors
npm run build

# Run linting
npm run lint

# Format code
npm run format
```

## 🔒 Security Considerations

### Production Deployment
- [ ] Use **HTTPS** in production
- [ ] Set secure session configuration:
  ```typescript
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: true,        // HTTPS only
      httpOnly: true,      // Prevent XSS
      maxAge: 24 * 60 * 60 * 1000  // 24 hours
    }
  })
  ```
- [ ] Update Google OAuth redirect URI to production URL
- [ ] Use strong, random session secrets
- [ ] Implement rate limiting
- [ ] Add CORS configuration if needed

### Environment Variables
Never commit `.env` file to version control. Always use:
- Strong, unique `SESSION_SECRET`
- Valid Google OAuth credentials
- Proper callback URLs for each environment

## 📚 Technologies Used

- **NestJS** - Progressive Node.js framework
- **Passport.js** - Authentication middleware
- **Express Session** - Session management
- **Google OAuth 2.0** - Authentication provider
- **TypeScript** - Type-safe development

## 🐛 Troubleshooting

### Common Issues

**Error: "redirect_uri_mismatch"**
- Check Google Cloud Console OAuth settings
- Ensure callback URL matches exactly: `http://localhost:3000/auth/google/callback`

**Error: "Cannot GET /auth/google/callback"**
- Verify `GOOGLE_CALLBACK_URL` in `.env` file
- Check that the server is running on correct port

**Session not persisting**
- Check `SESSION_SECRET` is set in `.env`
- Verify session middleware is properly configured

## 📄 License

This project is licensed under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## 📞 Support

For questions or issues:
- Create an issue on GitHub
- Check the troubleshooting section above
- Review Google OAuth 2.0 documentation