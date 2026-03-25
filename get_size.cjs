const https = require('https');
const sizeOf = require('image-size');

https.get('https://res.cloudinary.com/dfbsqy5ul/image/upload/v1774429609/logo_rwp4s3.jpg', function (response) {
  const chunks = [];
  response.on('data', function (chunk) {
    chunks.push(chunk);
  });
  response.on('end', function () {
    const buffer = Buffer.concat(chunks);
    const dimensions = sizeOf(buffer);
    console.log(dimensions.width, dimensions.height);
  });
});
