var express = require('express')
var router = express.Router()
var path = require('path')

const multer = require('multer')

var storage = multer.memoryStorage()
var upload = multer({
    storage: storage,
    limits: {
        fileSize: 1024 * 1024 * 2000, // 200 MB file size limit
    },
});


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
router.get('/', function (req, res, next) {
    res.render('index', { title: 'Express' });
});

const AdminController = require("../../controllers/Auth/Admin")
const ContactUsController = require("../../controllers/Admin/ContactUs")

const BannerController = require('../../controllers/Admin/Banner')
const AboutUsController = require('../../controllers/Admin/AboutUs')
const CategoryController = require('../../controllers/Admin/Category')
const CampaignController = require('../../controllers/Admin/Campaign')
const SocialRecognitionController = require('../../controllers/Admin/SocialRecognition')
const FaqController = require('../../controllers/Admin/Faq')
const HowItWorksController = require('../../controllers/Admin/HowItWorks')
const DashboardController = require('../../controllers/Admin/Dashboard')
const SectionController = require('../../controllers/Admin/Section')
const SubHeadingController = require('../../controllers/Admin/SubHeading')
const TestimonialController = require('../../controllers/Admin/Testimonial')
const OurTestimonialController = require('../../controllers/Admin/OurTestimonial')
const MediaController = require('../../controllers/Admin/Media')
const HomeGalleryController = require('../../controllers/Admin/HomeGallery')
const DonationReceiptController = require('../../controllers/Admin/DonationReceipt')





var middleware = require("../../service/middleware").middleware;

router.get('/get-profile', AdminController.viewAdmin);
//banner
router.post('/banner', BannerController.addBanner);
router.put('/banner/:id', BannerController.editBanner);
router.put('/banner-status-change/:id', BannerController.changeStatus);
router.get('/banner', BannerController.viewBanner);
router.delete('/banner/:id', BannerController.deleteBanner);

//contact - us
router.get('/get-contact-us',ContactUsController.getContactUs)

//about - us
router.post('/about-us', AboutUsController.addAboutUs);
router.put('/about-us/:id', AboutUsController.editAboutUs);
router.get('/about-us', AboutUsController.getAboutUs);
//category
router.post('/category', CategoryController.addCategory);
router.get('/category', CategoryController. viewCategory);
router.put('/category/:id', CategoryController.editCategory);
router.put('/category-status-change/:id', CategoryController.changeStatus);
router.delete('/category/:id', CategoryController.deleteCategory);

//campaign
router.post('/campaign', CampaignController.addCampaign);
router.get('/campaign', CampaignController.viewCampaign);
router.put('/campaign/:id', CampaignController.editCampaign);
router.delete('/campaign/:id', CampaignController.deleteCampaign);
router.put('/campaign-status-change/:id', CampaignController.changeStatus);

//social recognition
router.post('/social-recognition', SocialRecognitionController.addSocialRecognition);
router.get('/social-recognition', SocialRecognitionController.viewSocialRecognition);
router.put('/social-rcognition/:id', SocialRecognitionController.editSocialRecognition);
router.delete('/social-recognition/:id', SocialRecognitionController.deleteSocialRecognition);

//Faq
router.post('/faq', FaqController.addFaq);
router.get('/faq', FaqController.viewFaq);
router.put('/faq/:id', FaqController.editFaq);
router.delete('/faq/:id', FaqController.deleteFaq);
router.put('/faq-status-change/:id', FaqController.changeStatus);
//how it works like a cms page
router.put('/how-it-works/:id', HowItWorksController.editHowITWorks);
router.get('/how-it-works', HowItWorksController.getHowITWorks);
//dashboard
router.get('/dashboard', DashboardController.viewDashboard);

//section
router.post('/section', SectionController.addSection);
router.get('/section', SectionController.viewSection);

//subheading
router.post('/subheading', SubHeadingController.addSubHeading);
router.get('/subheading', SubHeadingController.viewSubHeading);
router.put('/subheading/:id', SubHeadingController.editSubHeading);
router.put('/subheading-status-change/:id', SubHeadingController.changeStatus);
router.delete('/subheading/:id', SubHeadingController.deleteSubHeading);

//testimonial
router.post('/testimonial', TestimonialController.addTestimonial);
router.get('/testimonial', TestimonialController.viewTestimonials);
router.put('/testimonial/:id', TestimonialController.editTestimonial);
router.delete('/testimonial/:id', TestimonialController.deleteTestimonial);

//our-testimonial
router.post('/our-testimonial', OurTestimonialController.addEditOurTestimonial);
router.get('/our-testimonial', OurTestimonialController.getOurTestimonial);
router.delete('/our-testimonial', OurTestimonialController.deleteOurTestimonial);

//media
router.post('/media', MediaController.addMedia);
router.get('/media', MediaController.viewMedia);
router.put('/media/:id', MediaController.editMedia);
router.delete('/media/:id', MediaController.deleteMedia);

//home-gallery
router.post('/home-gallery', HomeGalleryController.addEdit);
router.get('/home-gallery', HomeGalleryController.get);

//donation-receipts
router.get('/all-receipts', DonationReceiptController.getAllReceipts);
router.get('/receipt/:receiptId', DonationReceiptController.getReceiptById);
router.get('/receipt-stats', DonationReceiptController.getReceiptStats);


module.exports = router;