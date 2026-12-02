const mongoose = require("mongoose");
const moment = require("moment");

const userRoleSchema =new mongoose.Schema({
    Role :{
         type: String,
         required: true,
         unique: true
    },
    DateCreate:{
        type:String,
        default: () =>
              moment().format("YYYY-MM-DD HH:mm:ss")      
    },
    LastUpdate: {
        type: String,
        default: () =>
          moment().format("YYYY-MM-DD HH:mm:ss")
    },
    LastUpdateUser: {
        type: String,
        default: null
    }
},
{
  collection: "SysUserRoles"
})

const UserRoles = mongoose.model(
    "SysUserRoles",
    userRoleSchema
)
module.exports = UserRoles;