const Auth = require('../middleware/JwtService')
const Account = require('../Controllers/AccountController')
const express = require('express')
const router = express.Router();

router.post('/login',Account.Login)
      .post('/logout',Auth,Account.Logout)
      .get('/me',Auth,Account.Me)
      .post('/change-password',Auth,Account.ChangePassword)
      .post('/register',Account.Register)
      .get('/draft/current',Auth,Account.GetCurrentDraft
            
      );
module.exports = router;