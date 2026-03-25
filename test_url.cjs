const https = require('https');

https.get('https://res.cloudinary.com/dfbsqy5ul/image/upload/c_crop,g_west,ar_1:1/v1774429609/logo_rwp4s3.jpg', function (response) {
  console.log(response.statusCode);
});
