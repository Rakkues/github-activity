if (process.argv.length > 3) {
  console.log("Too many arguments.");
}

let username = process.argv[2];

let githubEventApi = `https://api.github.com/users/${username}/events`;
let response = await fetch(githubEventApi);
let userData = await response.json();
console.log(userData);
