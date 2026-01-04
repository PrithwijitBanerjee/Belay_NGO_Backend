var express = require("express");
var router = express.Router();
var path = require("path");

const multer = require("multer");

var storage = multer.memoryStorage();
var upload = multer({ storage: storage });

const limitsMulter = {
  files: 1, // allow only 1 file per request
  fileSize: 9000 * 1024 * 1024, // (replace MBs allowed with your desires)
};

const uploadNew = multer({
  // storage: storage,

  dest: path.resolve("./malter"),
  limits: limitsMulter,
});
/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", { title: "Express" });
});


const AdminController = require("../../controllers/Auth/Admin");

const AdminRoute = require("./admin");
const UserRoute = require("./users");
const UserContactUsController = require("../../controllers/User/ContactUs")
const AboutUsController = require("../../controllers/User/AboutUs")
const CampaignController = require("../../controllers/User/Campaign")
const CategoryController = require("../../controllers/User/Category")
const SocialRecognitionController = require("../../controllers/User/SocialRecognition")
const HowItWorksController = require('../../controllers/User/HowItWorks')
const FaqController = require('../../controllers/User/Faq')
const BannerController = require('../../controllers/User/Banner')
const SectionController = require('../../controllers/User/Section')
const SubHeadingController = require('../../controllers/User/SubHeading')
const PaymentController = require('../../controllers/User/Payment')
const TestimonialController = require('../../controllers/User/Testimonial')
const OurTestimonialController = require('../../controllers/User/OurTestimonial')
const MediaController = require('../../controllers/User/Media')
const HomeGalleryController = require('../../controllers/User/HomeGallery')
const DonationReceiptController = require('../../controllers/User/DonationReceipt')





//contact us form
router.post('/user/contact-us', UserContactUsController.addContactUs);
//about us
router.get('/user/about-us', AboutUsController.getAboutUs);
//campaign catgeory
router.get('/user/category', CategoryController.viewCategory);
//campaign
router.get('/user/campaign', CampaignController.viewCampaign);

//campaign by id
router.get('/user/campaign/:id', CampaignController.getCampaignById);

//category wise campaign
router.get('/user/category-wise-campaign/:id', CampaignController.categoryWiseCampaign);

//social recognition
router.get('/user/social-recognition', SocialRecognitionController.getSocialRecognition);

//how it works like a cms page
router.get('/user/how-it-works', HowItWorksController.getHowITWorks);

//faq
router.get('/user/faq', FaqController.viewFaq);

//banner
router.get('/user/banner', BannerController.viewBanner);

//section
router.get('/user/section', SectionController.viewSection);

//subheading
router.get('/user/subheading', SubHeadingController.viewSubHeading);

//testimonial
router.get('/user/testimonial', TestimonialController.getTestimonials);

//our-testimonial
router.get('/user/our-testimonial', OurTestimonialController.getOurTestimonial);

//media
router.get('/user/media', MediaController.getMedia);

//home-gallery
router.get('/user/home-gallery', HomeGalleryController.get);

// Donation Receipt routes
router.get('/user/my-receipts', DonationReceiptController.getMyReceipts);
router.get('/user/receipt/:receiptId', DonationReceiptController.getReceiptById);
router.put('/user/receipt/:receiptId/download', DonationReceiptController.markAsDownloaded);

// Payment routes
router.post('/user/create-order', PaymentController.createOrder);
router.post('/user/verify-payment', PaymentController.verifyPayment);
router.post('/user/payment-failed', PaymentController.paymentFailed);
router.get('/user/payment/:orderId', PaymentController.getPaymentDetails);
router.get('/user/campaign-payments/:campaignId', PaymentController.getCampaignPayments);

router.post("/admin/register", AdminController.register);
router.post("/admin/login", AdminController.login);

// Upload route - supports both images and videos
router.post(
  "/admin/image-upload",
  upload.single("image"),
  AdminController.imageUpload
);

router.use("/user", UserRoute);
const middleware = require("../../service/middleware").middleware;
// router.use(middleware); // ========> auth setup

router.use("/admin",middleware, AdminRoute);

module.exports = router;
