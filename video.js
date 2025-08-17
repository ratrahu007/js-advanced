let btn = document.getElementById("btn");
console.log(btn);

btn.addEventListener("click", async () => {
  let search = document.getElementById("search").value;
  console.log(search);

  let per_page = 10;
  let container = document.getElementById("container");
  console.log(container);

  let data = await window.fetch(`https://pixabay.com/api/videos/?key=50460354-66da251c833f6ea272b39c56e&q=${search}&per_page=${per_page}`);
  console.log(data);

  let res = await data.json();
  console.log(res.hits);

  res.hits.map((x) => {
    console.log(x);

    let videoURL = x.videos.medium.url;
    console.log(videoURL);

    let video = `<video src="${videoURL}" controls width="320"></video>`;
    console.log(video);

    container.innerHTML += video;
  });
});
