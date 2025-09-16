"use strict"
const process = require("process");

const args = process.argv.slice(2);

// functions
function haveArgs(...alias) {
  let finded = false;
  alias.forEach((search) => {
    if(args.includes(search)) {
      finded = true;
    }
  });
  // verify more than one in the same arg by "-"
  return finded;
}

function getArg(...names) {
  const index = args.findIndex((arg) => names.includes(arg));
  if(index === -1) return;
  return args[index+1];
}

// flags
const showHelp = haveArgs("--help");
const debug = haveArgs("-d", "--debug");
const verbose = haveArgs("-v", "--verbose");
const major = haveArgs("-m", "--major");
const noResetMinor = haveArgs("--no-reset-minor");

// help
if(showHelp) {
  console.log(`
  Usage: node increment_version.js [options]

  Generates a file that contains version info.

  Options:
    -h, --help              Show this help
    -d, --debug             Enables debug mode
    -v, --verbose           Enables verbose mode
    -m, --major             Increments the major version
    --no-reset-minor        Don"t reset the minor version, when the major version is incremented
    -p, --path <filepath>   Reads/writes the file on the specified path
  `);

  process.exit(0);
}

const fs = require("fs");
const path = require("path");

const customPath = getArg("-p", "--path");
const versionFilePath = path.join(customPath || __dirname, "version.json");
const timestamp = new Date();

if(!fs.existsSync(versionFilePath)) {
  if(verbose) console.log(`Writing new file in: "${versionFilePath}"...`);
  const content = JSON.stringify({ major: 1, minor: 0, timestamp });
  if(debug) {
    console.log(`New version to be created in "${versionFilePath}":\n${content}`);
  } else {
    fs.writeFileSync(versionFilePath, content);
    console.log(`File "${versionFilePath}" created.`);
  }
  process.exit(0);
}

const currentVersion = JSON.parse(fs.readFileSync(versionFilePath, "utf8"));
if(verbose) console.log(`File "${versionFilePath}" loaded, rewriting...`);

// update content
if(major) {
  currentVersion.major+= 1;
}
// don"t reset if flag or not major
if(noResetMinor || !major) {
  currentVersion.minor+= 1;
} else {
  currentVersion.minor = 0;
}
// get current timestamp
currentVersion.timestamp = timestamp;

if(debug) {
  const content = JSON.stringify(currentVersion, null, 2);
  console.log(`Version to be writed: ${content}`);
  process.exit(0);
}

const fileContent = JSON.stringify(currentVersion);

if(verbose) {
  console.log(`New current version: ${fileContent}`);
  console.log(`Writing new version in: ${versionFilePath}`);
}

fs.writeFileSync(versionFilePath, JSON.stringify(currentVersion));
console.log(`Version updated to: ${fileContent}`);
process.exit(0);