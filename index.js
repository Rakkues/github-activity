let username = process.argv[2];

if (process.argv.length > 3) {
  console.log("Too many arguments");
  process.exit();
} else if (!username) {
  console.log("Please provide a GitHub username");
}

let githubEventApi = `https://api.github.com/users/${username}/events`;
try {
  const response = await fetch(githubEventApi);
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  const userEventData = await response.json();
  userEventData.forEach((eventData) => {
    displayEventData(eventData);
  });
} catch (error) {
  console.error(error.message);
}

function displayEventData(eventData) {
  switch (eventData.type) {
    case "PushEvent":
      console.log(`Pushed a commit to ${eventData.repo.name}`);
      break;
    case "WatchEvent":
      console.log(`Starred ${eventData.repo.name}`);
      break;
    case "IssuesEvent":
      console.log(
        `${eventData.payload.action} an issue in ${eventData.repo.name}`,
      );
      break;
    case "CreateEvent":
      console.log(
        `Created a ${eventData.payload.ref_type} at ${eventData.repo.name}`,
      );
      break;
    case "DeleteEvent":
      console.log(
        `Deleted a ${eventData.payload.ref_type} from ${eventData.repo.name}`,
      );
      break;
    case "PullRequestEvent":
      console.log(
        `${eventData.payload.action.charAt(0).toUpperCase() + eventData.payload.action.slice(1)} pull request #${eventData.payload.number} at ${eventData.repo.name}`,
      );
  }
}
