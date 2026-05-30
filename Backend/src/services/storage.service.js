const {ImageKit} = require('@imagekit/nodejs');
require('dotenv').config();

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATEKEY,
})

async function uploadFile(buffer){

    const result = await imagekit.files.upload({
        file : buffer.toString('base64'),
        fileName : 'myfile.jpg'
    })

    return result;
}

module.exports = uploadFile;