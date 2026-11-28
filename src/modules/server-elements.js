export default function elementsCreate(data, inviteInfoDiv) {
  inviteInfoDiv.innerHTML = "";
  // Server Icon
  var serverIcon = document.createElement("img");
  serverIcon.src = `https://cdn.discordapp.com/icons/${data.guild.id}/${data.guild.icon}.png`;
  serverIcon.classList.add("server-icon");
  inviteInfoDiv.appendChild(serverIcon);

  // Server Banner
  if (data.guild.banner) {
    var serverBanner = document.createElement("img");
    serverBanner.src = `https://cdn.discordapp.com/banners/${data.guild.id}/${data.guild.banner}.png`;
    serverBanner.classList.add("server-banner");
    inviteInfoDiv.appendChild(serverBanner);
  }

  // Server Splash
  if (data.guild.splash) {
    var serverSplash = document.createElement("img");
    serverSplash.src = `https://cdn.discordapp.com/splashes/${data.guild.id}/${data.guild.splash}.png`;
    serverSplash.classList.add("server-splash");
    inviteInfoDiv.appendChild(serverSplash);
  }

  // Server Info
  var serverInfo = document.createElement("div");
  serverInfo.classList.add("server-info");

  var serverName = document.createElement("h2");
  serverName.innerText = data.guild.name;
  serverInfo.appendChild(serverName);

  var serverDescription = document.createElement("p");
  serverDescription.innerText = data.guild.description;
  serverInfo.appendChild(serverDescription);

  inviteInfoDiv.appendChild(serverInfo);
}
