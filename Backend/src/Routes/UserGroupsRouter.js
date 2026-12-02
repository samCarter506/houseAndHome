const express = require('express');
const router = express.Router();
const Auth = require('../middleware/JwtService')
const userGrp=require('../Controllers/UserGroupController')

router.get('/',userGrp.GetUserGroups)
      .put('/:id',Auth,userGrp.UpdateGroup)
      .get('/:id',Auth,userGrp.GetUserGroup)
      .post('/',Auth,userGrp.CreateUserGroup)
      .delete('/:id',Auth,userGrp.DeleteUserGroup)

module.exports= router