// Enter room 1
const enter_archive_button = document.querySelector("#enter_archive");
enter_archive_button.addEventListener('click', (e) => {
  const activePage = e.target.parentElement;
  const nextPage = e.target.parentElement.nextElementSibling;

  activePage.classList.remove('show');
  nextPage.classList.add('show');
})

// Exit Room1 and Enter Final Chamber
const end_journey_button = document.querySelector("#end_journey");
end_journey_button.addEventListener('click', (e) => {
  const activePage = e.target.parentElement;
  const nextPage = document.querySelector("#exit");

  activePage.classList.remove('show');
  nextPage.classList.add('show');
})

let history_title = document.querySelector("#history_title");
let era = document.querySelector("#era");
let place = document.querySelector("#place");
let object = document.querySelector("#object");
let material = document.querySelector("#material");
let info = document.querySelector("#info1");

import data from '../artifacts_history_information.json' with { type: 'json' };
console.log(data)

async function loadUserData(data) {
  try {
    // 1. Fetch the file or API endpoint
    // const response = await fetch('../artifacts_history_information.json'); 
    
    // Check if the network request succeeded
    // if (!response.ok) throw new Error('Network response failure');

    // 2. Automatically read and parse the stream body as JSON
    // const data = await response.json(); 
    
    // 3. Use the extracted data
    console.log(data);
    const artifacts = data.artifacts[0];

    loadInnerHtml(artifacts)

  } catch (error) {
    console.error('Failed to read JSON file:', error);
  }
}

loadUserData(data);

// Onclick artifact image data update
const artifact = document.querySelector("#artifacts");

artifact.addEventListener('click', (e) => {
    const clickedId = e.target.id;
    const activeArtifact = document.querySelector(".artifact.active");
    
    if(activeArtifact) {
        activeArtifact.classList.remove('active');
    }

    e.target.classList.add('active');

    const match = clickedId.match(/\d+/);
    if(match) {
        console.log(Number(match))
        const artifactData = data.artifacts.find(item => item.id == Number(match))
        
        loadInnerHtml(artifactData)
    }
});

function loadInnerHtml(artifacts) {
    history_title.innerHTML = artifacts.title
    era.innerHTML = artifacts.era
    place.innerHTML = artifacts.place
    object.innerHTML = artifacts.object
    material.innerHTML = artifacts.material
    info.innerHTML = artifacts.description
}