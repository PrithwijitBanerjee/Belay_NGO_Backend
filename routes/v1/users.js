var express = require('express')
var router = express.Router()
var path = require('path')

const multer = require('multer')

var storage = multer.memoryStorage()
var upload = multer({ storage: storage });

const limitsMulter = {
    files: 1, // allow only 1 file per request
    fileSize: 9000 * 1024 * 1024, // (replace MBs allowed with your desires)
};

const uploadNew = multer({
    // storage: storage,

    dest: path.resolve('./malter'),
    limits: limitsMulter,
});
/* GET home page. */
// router.get('/', function (req, res, next) {
//     res.send("User");
// });
// const UserContactUsController = require("../../controllers/User/ContactUs")
// const AboutUsController = require("../../controllers/User/AboutUs")
// const CampaignController = require("../../controllers/User/Campaign")
// const CategoryController = require("../../controllers/User/Category")
// const SocialRecognitionController = require("../../controllers/User/SocialRecognition")
// const HowItWorksController = require('../../controllers/User/HowItWorks')
// const FaqController = require('../../controllers/User/Faq')
// const BannerController = require('../../controllers/User/Banner')




// //contact us form
// router.post('/contact-us', UserContactUsController.addContactUs);
// //about us
// router.get('/about-us', AboutUsController.getAboutUs);
// //campaign catgeory
// router.get('/category', CategoryController.viewCategory);
// //campaign
// router.get('/campaign', CampaignController.viewCampaign);

// //category wise campaign
// router.get('/category-wise-campaign/:id', CampaignController.categoryWiseCampaign);

// //social recognition
// router.get('/social-recognition', SocialRecognitionController.getSocialRecognition);

// //how it works like a cms page
// router.get('/how-it-works', HowItWorksController.getHowITWorks);

// //faq
// router.get('/faq', FaqController.viewFaq);

// //banner
// router.get('/banner', BannerController.viewBanner);

module.exports = router;
