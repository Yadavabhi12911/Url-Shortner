const http = require('http');

const makeRequest = (method, path, data = null) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                resolve({ status: res.statusCode, body: body ? JSON.parse(body) : null });
            });
        });

        req.on('error', (e) => {
            reject(e);
        });

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
};

const runVerification = async () => {
    try {
        console.log('1. Creating link...');
        const createRes = await makeRequest('POST', '/api/links', { url: 'https://google.com', code: 'verify01' });
        console.log('Status:', createRes.status);
        console.log('Body:', createRes.body);

        console.log('\n2. Listing links...');
        const listRes = await makeRequest('GET', '/api/links');
        console.log('Status:', listRes.status);
        console.log('Body:', listRes.body);

        console.log('\n3. Getting stats...');
        const statsRes = await makeRequest('GET', '/api/links/verify01');
        console.log('Status:', statsRes.status);
        console.log('Body:', statsRes.body);

        console.log('\n4. Deleting link...');
        const deleteRes = await makeRequest('DELETE', '/api/links/verify01');
        console.log('Status:', deleteRes.status);

        console.log('\n5. Verifying deletion...');
        const checkRes = await makeRequest('GET', '/api/links/verify01');
        console.log('Status:', checkRes.status); // Should be 404

    } catch (error) {
        console.error('Verification failed:', error);
    }
};

runVerification();
