const {Sequelize}=require("sequelize");
const database= new Sequelize("bdmriq54yxbhn1n4etaw","up5ez99yzki4nlxq","6xZzY8adUx14ydS3gdn8",{
    host:"bdmriq54yxbhn1n4etaw-mysql.services.clever-cloud.com",
    dialect:"mysql",
})
module.exports= database;
