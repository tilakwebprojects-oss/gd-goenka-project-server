const Response = require('../utilities/Response');
const Logger = require('../utilities/Logger');
const { validateToken } = require('./middlewares/auth');
const { validateToken: validateTokenFront, setCuserInfo: setCuserInfoFront, restrictGuest } = require('./middlewares/authFront');

/*
|--------------------------------------------------------------------------
|  Admin routes import
|--------------------------------------------------------------------------
// */

const adminRoute = require("./modules/admin/user/route");
const fileRoute = require("./modules/admin/file/route");
const blogRoute = require('./modules/admin/blog/route')
const blogCategoryRoute = require("./modules/admin/blogCategory/route");
const queryRoute = require('./modules/admin/query/route');
const meetingRoute = require('./modules/admin/meeting/route');
const authorRoute = require('./modules/admin/author/route');
const adminAboutusRoute = require("./modules/admin/about-us/route");
const adminCareerRoute = require("./modules/admin/career/route");
const adminCareerCategoryRoute = require("./modules/admin/career-category/route");
const adminCareerApplicationRoute = require('./modules/admin/career-application/route');
const adminTestimonialsRoute = require('./modules/admin/testimonials/route');
const adminSubscriptionRoute = require('./modules/admin/subscription/route');

const adminServicesRoutes = require('./modules/admin/services/route');
const adminIndustryRoute = require('./modules/admin/industry/route');
const adminHomeRoute = require("./modules/admin/home/route");

const admiCourseRoute = require("./modules/admin/course/route");
const admiCourseCategoryRoute = require("./modules/admin/course-category/route");
const admiTestimonialVideoRoute = require("./modules/admin/testimonialsVideo/route");
const adminstateRoute = require("./modules/admin/state/route");
const adminscityRoute = require("./modules/admin/city/route");
const admincountryRoute = require("./modules/admin/city/route");

const admincenterRoute = require("./modules/admin/center/route");
const adminprogramRoute = require("./modules/admin/program/route");





/*
|--------------------------------------------------------------------------
|  Users routes import
|--------------------------------------------------------------------------
*/

const userBlogRoute = require('./modules/blog/blog/route');
const userblogCategoryRoute = require('./modules/blog/category/route')
const userQueryRoute = require('./modules/front/query/route');
const userTestimonialsRoute = require('./modules/front/testimonials/route');
const userServicesRoutes = require('./modules/front/services/route');
const userHomeRoutes = require('./modules/front/home/route');
const userAboutusRoutes = require('./modules/front/aboutUs/route');


const userCourseRoutes = require('./modules/front/course/route');
const userCourseCategoryRoutes = require('./modules/front/course-category/route');
const userTestimonialsVideoRoute = require('./modules/front/testimonialsVideo/route');
const userLocationRoutes = require('./modules/front/location/route');
const userCenterRoutes = require('./modules/front/center/route');
const userProgramRoutes = require('./modules/front/program/route');
const userScheduleMeeting = require('./modules/front/meeting/route');










/*
|--------------------------------------------------------------------------
|  Social routes import
|--------------------------------------------------------------------------
*/

const socialLoginFbRoute = require("./modules/social/fbLogin/route");
const { setGuestToken, validateGuestToken } = require('./middlewares/authGuest');

const api = (app) => {
    app.use('*', (req, res, next) => {
        res.set({
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        });
        if (req.method === 'OPTIONS') {
            res.status(200).json({ status: 'Okay' });
        } else {
            next();
        }
    });

    app.all('/status', (req, res) => {
        Logger.info('checking status', { status: 1 });

        Response.success(res, {
            data: {
                project: 'avenue',
                headers: req.headers,
                params: req.params,
                query: req.query,
                body: req.body,
            },
        });
    });

    app.all('/validate-token', validateToken, (req, res) => {
        Response.success(res, {
            data: { type: req.__cuser.type, adminRights: req.__cuser.adminRights, name: req.__cuser.name, avatar: req.__cuser.avatar },
            message: "Authorized"
        });
    });

    /*
    |--------------------------------------------------------------------------
    |  Admin Urls
    |--------------------------------------------------------------------------
    */

    app.use('/admin/file', fileRoute);
    app.use('/admin', adminRoute);
    app.use('/admin/services', validateToken, adminServicesRoutes);
    app.use('/admin/query', validateToken, queryRoute);
    app.use('/admin/meeting', validateToken, meetingRoute);
    app.use('/admin/career', validateToken, adminCareerRoute);
    app.use('/admin/career-category', validateToken, adminCareerCategoryRoute);
    app.use('/admin/career-application', validateToken, adminCareerApplicationRoute);

    app.use('/admin/blog', validateToken, blogRoute);
    app.use('/admin/subscription', validateToken, adminSubscriptionRoute);
    app.use('/admin/author', validateToken, authorRoute);
    app.use('/admin/blog-category', validateToken, blogCategoryRoute);
    app.use('/admin/aboutus', validateToken, adminAboutusRoute);
    app.use('/admin/industry', validateToken, adminIndustryRoute);
    app.use('/admin/home', validateToken, adminHomeRoute);
    app.use('/admin/course', validateToken, admiCourseRoute);
    app.use('/admin/course-category', validateToken, admiCourseCategoryRoute);
    app.use('/admin/testimonials', validateToken, adminTestimonialsRoute);
    app.use('/admin/testimonials-video', validateToken, admiTestimonialVideoRoute);
    app.use('/admin/state', validateToken, adminstateRoute);
    app.use('/admin/city', validateToken, adminscityRoute);
    app.use('/admin/country', validateToken, admincountryRoute);
    app.use('/admin/center', validateToken, admincenterRoute);
    app.use('/admin/program', validateToken, adminprogramRoute);






    /*
    |--------------------------------------------------------------------------
    |  Users Urls
    |--------------------------------------------------------------------------
    */




    app.use('/user/services', userServicesRoutes);
    app.use('/user-testimonials', userTestimonialsRoute)
    app.use('/user/query', userQueryRoute);
    app.use('/user/career-application', adminCareerApplicationRoute);
    app.use('/user/career-category', adminCareerCategoryRoute);
    app.use('/user/career', adminCareerRoute);
    app.use('/user/blog', userBlogRoute);
    app.use('/user/subscription', adminSubscriptionRoute);
    app.use('/user/blog/category', userblogCategoryRoute);
    app.use('/user/file', fileRoute);
    app.use('/user/aboutus', userAboutusRoutes);
    app.use('/user/home', userHomeRoutes);

    app.use('/user/course', userCourseRoutes);
    app.use('/user/course-category', userCourseCategoryRoutes);
    app.use('/user/testimonials-video', userTestimonialsVideoRoute)
    app.use('/user/testimonials', userTestimonialsRoute)
    app.use('/user/location', userLocationRoutes);
    app.use('/user/center', userCenterRoutes);
    app.use('/user/program', userProgramRoutes);
    app.use('/user/meeting', userScheduleMeeting);



    /*
    |--------------------------------------------------------------------------
    |  Users Urls
    |--------------------------------------------------------------------------
    */

    app.use('/meta-login', socialLoginFbRoute);


};

module.exports = api;