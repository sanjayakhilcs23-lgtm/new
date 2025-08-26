const http = require('http');
let data = [];
http.createServer((req, res) => {
    if (req.method == 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        })
        req.on('end', () => {
            let finalData = JSON.parse(body);
            data.push(finalData);
            console.log(data);
            res.statusCode = 200;
            res.end('Data Inserted');
        })
    }
    if (req.method == 'GET') {
        if (req.url === '/getStudentByRollNo') {
            let body = '';
            req.on('data', chunk => {
                body += chunk;
            });
            req.on('end', () => {
                if (body) {
                    let finalData = JSON.parse(body);
                    if (finalData.roll_no) {
                        let result = data.find(s => s.roll_no === finalData.roll_no);
                        res.end(JSON.stringify(result || {}));
                        return;
                    }
                }
            });
        }
        else{
            res.end(JSON.stringify(data));
        }
    }
    if (req.method == 'DELETE') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        })
        req.on('end', () => {
            if (body) {
                let finalData = JSON.parse(body);
                let result = data.findIndex(s => s.roll_no === finalData.roll_no);
                data.splice(result, 1);
                console.log(data);
                res.end("Data Deleted")
            }
            else {
                res.end(JSON.stringify(data));
            }
        })
    }
    if (req.method == 'PUT') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', () => {
            let finalData = JSON.parse(body);
            let result = data.findIndex(s => s.roll_no === finalData.roll_no);
            data[result] = finalData;
            console.log(data);
            res.end("Data Edited")
        });
    }
}).listen(3000, () => {
    console.log("Server running on port 3000");
}); 