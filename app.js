const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const EventEmitter = require('events'); 
const emitter = new EventEmitter();      
// 1. 
function logCurrentPath() {
    console.log({ File: __filename, Dir: __dirname });
}
logCurrentPath();

// 2. 
function getFileName(filePath) {
    console.log(path.basename(filePath));
}
getFileName('/user/files/report.pdf');

// 3. 
function buildPath(pathObj) {
    console.log(path.format(pathObj));
}
buildPath({ dir: "/folder", name: "app", ext: ".js" });

// 4. 
function getExt(filePath) {
    console.log(path.extname(filePath));
}
getExt("/docs/readme.md");

// 5. 
function parseMyPath(p) {
    const parsed = path.parse(p);
    console.log({ Name: parsed.name, Ext: parsed.ext });
}
parseMyPath("/home/app/main.js");

// 6. 
function checkAbsolute(p) {
    console.log(path.isAbsolute(p));
}
checkAbsolute("/home/user/file.txt");

// 7. 
function joinSegments(...args) {
    console.log(path.join(...args));
}
joinSegments("src", "components", "App.js");

// 8.
function getAbsolutePath(p) {
    console.log(path.resolve(p));
}
getAbsolutePath("./index.js");

// 9. 
function joinTwoPaths(p1, p2) {
    console.log(path.join(p1, p2));
}
joinTwoPaths("/folder1", "folder2/file.txt");

// 10.
function deleteFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) console.log("Error deleting file");
        else console.log(`The ${path.basename(filePath)} is deleted.`);
    });
}


// 11.
function createFolderSync(folderName) {
    if (!fs.existsSync(folderName)) {
        fs.mkdirSync(folderName);
        console.log("Success");
    }
}
createFolderSync("NewFolder");

// 12.
emitter.on('start', () => {
    console.log("Welcome event triggered!");
});
emitter.emit('start');

// 13. 
emitter.on('login', (username) => {
    console.log(`User logged in: ${username}`);
});
emitter.emit('login', 'Ahmed');

// 14. 
function readFileContent(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf-8');
        console.log(`The file content => "${data}"`);
    } catch (err) {
        console.log("File not found");
    }
}


// 15. 
function writeFileAsync(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (err) console.log(err);
        else console.log("Async save");
    });
}
writeFileAsync("./async.txt", "Async save");

// 16. 
function checkExists(p) {
    console.log(fs.existsSync(p));
}
checkExists("./notes.txt");

// 17. 
function getOSInfo() {
    console.log({ Platform: os.platform(), Arch: os.arch() });
}
getOSInfo();