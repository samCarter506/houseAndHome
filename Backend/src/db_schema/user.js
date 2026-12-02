const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const moment = require("moment");

const userSchema = new mongoose.Schema(
    {
        UserID: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        FirstName: {
            type: String,
            required: true,
            trim: true
        },

        LastName: {
            type: String,
            required: true,
            trim: true
        },

        Email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        PhoneNumber: {
            type: String,
            default: null
        },

        Password: {
            type: String,
            required: true
        },
        Active:{
            type:Boolean,
            default:true
        },
        ConfirmedPassword: {
            type: Boolean,
            default: false
        },

        CreateDate: {
            type: String,
            default: () =>
                moment().format("YYYY-MM-DD HH:mm:ss")
        },
        Role:{
            type:String,
            required:false
        },
        LastUpdate: {
            type: String,
            default: () =>
                moment().format("YYYY-MM-DD HH:mm:ss")
        },

        LastUpdateUser: {
            type: String,
            default: null
        },

        UserGroup: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "SysUserRoles"
            }
        ]
    },
    {
        collection: "SysUsers"
    }
);

userSchema.pre("save", async function () {

    if (!this.isModified("Password")) {
        return;
    }

    const salt = await bcrypt.genSalt(10);

    this.Password = await bcrypt.hash(
        this.Password,
        salt
    );
});

userSchema.methods.verifyPassword = async function (password) {

    return await bcrypt.compare(
        password,
        this.Password
    );

};

module.exports = mongoose.model(
    "SysUsers",
    userSchema
);
