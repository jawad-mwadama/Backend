const fs = require("fs");
const superagent = require("superagent");

const readFilePro = (file) => {
  // resolve and reject are excecutor functions
  return new Promise((resolve, reject) => {
    fs.readFile(file, (err, data) => {
      //base case
      if (err) reject("i could not find that file 😢");
      resolve(data);
    });
  });
};

const writeFilePro = (file, data) => {
  return new Promise((resolve, reject) => {
    fs.writeFile(file, data, (err) => {
      if (err) reject("Could not write the file 😢");

      resolve("success");
    });
  });
};

readFilePro(`${__dirname}/dog.txt`).then((data) => {
  console.log(`Breed :${data}`);

  superagent
    // chaining the get,then and catch methods
    // pending promise
    .get(`https://dog.ceo/api/breed/${data}/images/random`)
    // resolved promise
    .then((res) => {
      // the then method only handles fulfilled promises..

      console.log(res.body.message);

      fs.writeFile(`${__dirname}/dog-img.txt`, res.body.message, (err) => {
        if (err) return console.log(err.message);
        console.log("Random dog image saved to file");
      });
    })
    .catch((err) => {
      // we use the catch method to catch errors of the unsuccesfull(rejected promises)
      console.log(err.message);
    });
});
