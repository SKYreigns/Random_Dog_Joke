// =======================Selectors========================

let Joke_button = document.querySelector("#joke_btn");
let Joke_text = document.getElementById("joke");
let imageConatiner = document.querySelector('.image_conatiner');
let dogGallery = document.querySelector('.dog_gallery');
let downloadBtn = document.getElementById("download_btn");


let Dog_array = JSON.parse(localStorage.getItem("Dog_array")) || [];


// =======================Functions========================


// 1. Define the function OUTSIDE the interval so it only gets created once
async function getJokes() {
    try {

        let [response_dog, response_joke] = await Promise.all([                            // ------------> here we are using Promise.all()
            fetch("https://dog.ceo/api/breeds/image/random"),                             //---------------> to fetch all the API together . It optimize the code
            // fetch("https://dog.ceo/api/breeds/list/all"),
            fetch("https://official-joke-api.appspot.com/random_joke"),
        ])


        let [data_dog, data_joke] = await Promise.all([                                  // ------------> here we are using Promise.all()
            response_dog.json(),                                                        // ---------------> declearing all the API responses in an array
            response_joke.json(),
        ])
        // console.log(data_dog, data_joke);

        let image_url = data_dog.message;
        let Dog_Joke = `${data_joke.setup} \n ${data_joke.punchline}`;
        let punchline = data_joke.punchline;
        let setup = data_joke.setup;

        Joke_text.textContent = `${setup} \n ${punchline}`;

        let image = imageConatiner.querySelector('img');
        image.src = image_url;

        let clean_url = image_url.split('/');
        let dog_name = clean_url[4];

        // let hasDog = Dog_array.find((dog) => dog.hasOwnProperty(dog_name));
        let hasDog = Dog_array.some((dog) => dog.dog_name === dog_name);

        if (!hasDog) {
            let dog_object = {
                dog_name: dog_name,
                dog_url: image_url,
                Joke: Dog_Joke,
            }
            Dog_array.push(dog_object);
            let numbers = Dog_array.length;
            console.log(numbers, dog_name, "<---Dog added to storage");
            localStorage.setItem("Dog_array", JSON.stringify(Dog_array));

            // FIX: Reset the background back to normal if a new dog is found
            document.body.style.backgroundColor = "#2b3b4b";

        } else {
            console.log(dog_name, "<---Dog exists", hasDog);
            document.body.style.backgroundColor = "#a31940";
        }

    } catch (error) {
        alert("doomed !!!");
    }
    
    console.log(Dog_array);
}

let startFetching = function () {
    setInterval(getJokes, 5000);
}

startFetching();

Joke_button.addEventListener("click", () => {
    getJokes();
});




// ==============================Download Dog Data ======================================

// ... (Your downloadDogArray function stays exactly the same down here) ...
function downloadDogArray() {
    const savedData = localStorage.getItem("Dog_array");
    if (!savedData) {
        alert("No dogs saved yet!");
        return;
    }
    const parsedData = JSON.parse(savedData);
    const prettyData = JSON.stringify(parsedData, null, 4);
    const blob = new Blob([prettyData], { type: "application/json" });
    const fileUrl = URL.createObjectURL(blob);
    const tempLink = document.createElement("a");
    tempLink.href = fileUrl;
    tempLink.download = "my_dog_jokes.json";
    document.body.appendChild(tempLink);
    tempLink.click();
    document.body.removeChild(tempLink);
    URL.revokeObjectURL(fileUrl);
    console.log("Beautiful JSON downloaded!");
}

downloadBtn.addEventListener("click", downloadDogArray)
// downloadBtn.addEventListener("click", Dog_array= [],  localStorage.removeItem("Dog_array"), alert("Dog Array Deleted"), console.log(Dog_array));

// ======================================================================================================

// ========================= making dog gallery page ===================================================

let dogs_data = JSON.parse(localStorage.getItem("Dog_array"));

let dog_count_id = 1;

function showDogGallery() {

    dogs_data.forEach((dog) => {

        let dog_image = document.createElement("img");
        let dog_image_holder = document.createElement("div");
        let dog_id = document.createElement("p");

        dog_image_holder.classList.add("dog_image_container");
        dogGallery.appendChild(dog_image_holder);

        dog_id.textContent = dog_count_id;

        dog_image.src = dog.dog_url;
        dog_image.alt = dog.dog_name;
        dog_image_holder.appendChild(dog_image);

        dog_image_holder.appendChild(dog_id);

        dog_count_id++;
    });
}

showDogGallery();

// ===========================================================================================================