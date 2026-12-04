fetch('https://api.github.com/repos/bandageslmao/bandageslmao.github.io/commits?per_page=1')
.then(res => res.json())
.then(res => console.log(res))
.then(res => document.getElementById("updatelog").textContent = res[0].commit.message)