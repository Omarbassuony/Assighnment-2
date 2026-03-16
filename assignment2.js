const path = require("path");
const fs = require("fs");
const os = require("os");
const EventEmitter = require("events");


/*
1. Write a function that logs the current file path and directory.
*/
function logCurrentPath() {
  const file = __filename;
  const dir = __dirname;

  console.log({ File: file, Dir: dir });
}

logCurrentPath();


/*
2. Write a function that takes a file path and returns its file name.
*/
function getFileName(filePath) {
  return path.basename(filePath);
}

console.log(getFileName("/user/files/report.pdf"));


/*
3. Write a function that builds a path from an object
*/
function buildPath(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}

console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));


/*
4. Write a function that returns the file extension from a given file path.
*/
function getExtension(filePath) {
  return path.extname(filePath);
}

console.log(getExtension("/docs/readme.md"));


/*
5. Write a function that parses a given path and returns its name and ext.
*/
function parsePath(filePath) {
  const parsed = path.parse(filePath);

  return {
    Name: parsed.name,
    Ext: parsed.ext
  };
}

console.log(parsePath("/home/app/main.js"));


/*
6. Write a function that checks whether a given path is absolute.
*/
function isAbsolutePath(p) {
  return path.isAbsolute(p);
}

console.log(isAbsolutePath("/home/user/file.txt"));


/*
7. Write a function that joins multiple segments
*/
function joinSegments(...segments) {
  return path.join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));


/*
8. Write a function that resolves a relative path to an absolute one.
*/
function resolvePath(relPath) {
  return path.resolve(relPath);
}

console.log(resolvePath("./index.js"));


/*
9. Write a function that joins two paths.
*/
function joinTwoPaths(p1, p2) {
  return path.join(p1, p2);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));


/*
10. Write a function that deletes a file asynchronously.
*/
function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log("Error deleting file:", err.message);
    } else {
      console.log(`${path.basename(filePath)} is deleted.`);
    }
  });
}

// deleteFileAsync("./test.txt");


/*
11. Write a function that creates a folder synchronously.
*/
function createFolderSync(folderName) {
  try {
    fs.mkdirSync(folderName);
    console.log("Success");
  } catch (err) {
    console.log("Error:", err.message);
  }
}

// createFolderSync("newFolder");


/*
12. Create an event emitter that listens for a "start" event and logs a welcome message.
*/
const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

emitter.emit("start");


/*
13. Emit a custom "login" event with a username parameter.
*/
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Ahmed");


/*
14. Read a file synchronously and log its contents.
*/
function readFileSyncExample(filePath) {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    console.log("the file content =>", data);
  } catch (err) {
    console.log("Error:", err.message);
  }
}

// readFileSyncExample("./notes.txt");


/*
15. Write asynchronously to a file.
*/
function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.log("Error writing file");
    } else {
      console.log("File written successfully");
    }
  });
}

// writeFileAsync("./async.txt", "Async save");


/*
16. Check if a directory exists.
*/
function checkExists(filePath) {
  return fs.existsSync(filePath);
}

console.log(checkExists("./notes.txt"));


/*
17. Write a function that returns the OS platform and CPU architecture.
*/
function getSystemInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}

console.log(getSystemInfo());