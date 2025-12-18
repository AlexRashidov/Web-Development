// serverModule.js
const https = require('https');

function fetchUserData() {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'jsonplaceholder.typicode.com',
            path: '/users/1',
            method: 'GET'
        };

        const req = https.request(options, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                try {
                    const user = JSON.parse(data);
                    resolve({
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        company: user.company.name
                    });
                } catch (error) {
                    reject(error);
                }
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        req.end();
    });
}

module.exports = { fetchUserData };