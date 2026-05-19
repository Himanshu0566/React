let p1 = fetch("API url");
p1.then(() => {});
p1.catch(() => {});

async function getData() {
  try {
    let resp = await fetch("API CALL");
    let data = await resp.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
getData();
