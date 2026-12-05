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

// chaining the get,then and catch methods
// pending promise
// resolved promise
// the then method only handles fulfilled promises..
// we use the catch method to catch errors of the unsuccesfull(rejected promises)

const getDogpIC = async () => {
  try {
    const data = await readFilePro(`${__dirname}/dog.txt`);
    console.log(`Breed :${data}`);

    const res = await superagent.get(
      `https://dog.ceo/api/breed/${data}/images/random`,
    );
    console.log(res.body.message);

    await writeFilePro("dog-img.txt", res.body.message);
    console.log("Random dog image saved to file");
  } catch (err) {
    console.log(err);
  }
};

getDogpIC();

/*readFilePro(`${__dirname}/dog.txt`)
  .then((data) => {
    console.log(`Breed :${data}`);
    return superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
  })
  .then((res) => {
    console.log(res.body.message);
    return writeFilePro("dog-img.txt", res.body.message);
  })
  .then(() => {
    console.log("Random dog image saved to file");
  })
  .catch((err) => {
    console.log(err.message);
  });*/
