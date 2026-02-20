let eventArr = JSON.parse(localStorage.getItem("eventData")) || [];

displayEvents(eventArr);

document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();

    let eventName = document.querySelector("#event-name").value;
    let eventDate = document.querySelector("#event-date").value;
    let eventCategory = document.querySelector("#event-category").value;
    let eventDescription = document.querySelector("#event-description").value;

    if (eventName === "" || eventDate === "" || eventCategory === "") {
        alert("Please fill all required fields!");
        return;
    }

    let eventObj = {
        name: eventName,
        date: eventDate,
        category: eventCategory,
        description: eventDescription
    };

    eventArr.push(eventObj);
    localStorage.setItem("eventData", JSON.stringify(eventArr));

    alert("Event added successfully!");
    document.querySelector("form").reset();

    displayEvents(eventArr);
});

function displayEvents(data) {

    let container = document.querySelector(".content-view");
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = 
        "<p style='margin:10px;color:rgb(222,222,226);'>No upcoming events</p>";
        return;
    }

    data.forEach(function (event, index) {

        let div = document.createElement("div");
        div.style.borderBottom = "1px solid #ddd";
        div.style.padding = "10px";
        div.style.textAlign = "left";

        div.innerHTML = `
            <h4 style="margin:5px 0;color:#7d85f2;">${event.name}</h4>
            <p style="margin:2px 0;"><strong>Date:</strong> ${event.date}</p>
            <p style="margin:2px 0;"><strong>Category:</strong> ${event.category}</p>
            <p style="margin:2px 0;"><strong>Description:</strong> ${event.description}</p>
        `;

        container.appendChild(div);
    });
}

document.querySelector(".btn2").addEventListener("click", function () {

    if (eventArr.length === 0) {
        alert("No events to clear!");
        return;
    }

    let confirmView = confirm("Do you want to clear all events?");

    if (confirmView) {
        eventArr = [];
        localStorage.setItem("eventData", JSON.stringify(eventArr));
        displayEvents(eventArr);
    }
});