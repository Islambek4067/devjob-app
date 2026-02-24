const mainBox = document.querySelector("section");
const searchBtn = document.querySelector("button");
const locationInput = document.querySelector(".location-input");
const dataFilter = document.querySelector(".data-filter");
const checkbox = document.querySelector(".checkbox");
const getJson = async () => {
  const res = await fetch("./data.json");
  const data = await res.json();
  console.log(data);
  function getInf(companyName) {
    mainBox.insertAdjacentHTML(
      "beforeend",
      `
      <div class="relative flex flex-col gap-3 bg-white p-5">
      <img class="z-30 w-10 absolute top-0 left-0" src="${companyName.logo}" alt="">
        <div >
          <p>${companyName.postedAt} * ${companyName.contract}</p>
          <p class="font-bold">${companyName.position}</p>
          <p>${companyName.company}</p>
        </div>
        <p class="text-sm text-blue-700 font-bold">${companyName.location}</p>
        
      </div>
      `,
    );
  }
  data.forEach((e) => {
    getInf(e);
  });
  searchBtn.addEventListener("click", () => {
    mainBox.innerHTML = "";
    let filterArr = data.filter(e =>
  e.company.toLowerCase().includes(dataFilter.value.toLowerCase()) ||
  e.position.toLowerCase().includes(dataFilter.value.toLowerCase()) ||
  e.postedAt.toLowerCase().includes(dataFilter.value.toLowerCase())
);

if (locationInput.value.trim() !== '') {
  filterArr = filterArr.filter(e =>
    e.location.toLowerCase().includes(locationInput.value.toLowerCase())
  );
}

if (checkbox.checked) {
  filterArr = filterArr.filter(e =>
    e.contract.toLowerCase() === "full time"
  );
}
    filterArr.forEach((e) => {
      getInf(e);
    });
  });
};

getJson();
