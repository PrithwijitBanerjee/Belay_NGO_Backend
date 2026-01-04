var user = {};

var authAdminController = require("../controllers/Auth/Admin");

//these urls does not need any middleware check
const permission = [
  {
    url: "/admin/login",
    url:"/user/faq",
    url: "/user/banner",
  },
];
user.middleware = async (req, res, next) => {
  try {
    console.log("middleware called for",);
    if (permission.filter((it) => it.url == req.url).length > 0) {
      console.log("middleware bypassed for", req.url);
      return next();
    }else{
      if (!req.headers.usertype || !req.headers.authorization) {
        return res.status(400).json({
          error: "No credentials sent!",
          status: false,
          credentials: false,
        });
      } else {
        let authorization = req.headers.authorization;
        let userData = null;
        const userType = req.headers.usertype;
  
        // console.log("userType", userType);
        if (userType == "Admin") {
          userData = await authAdminController.getTokenData(authorization);
        }
  
        // console.log('userData', userData);
  
        if (userData && userData != null) {
          userData.password = null;
          //  console.log(userData)
          req.user = userData;
          req.userType = "Admin";
          // console.log(userType)
          req.token = req.headers.authorization;
          // console.log( req.token)
          return next();
        } else {
          res.status(400).json({
            error: "credentials not match",
            status: false,
            credentials: false,
          });
        }
      }

    }

  } catch (error) {
    // console.log("error",error)
  }
};

module.exports = user;
