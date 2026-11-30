
/* =====================================
   STORYVERSE - MAIN JAVASCRIPT
   Version 1.0
===================================== */


/* =====================================
   1. STORY DATABASE
===================================== */

const stories = {

    house: {
        title: "The House That Never Sleeps",
        genre: "Horror",
        description: "A mysterious house holds secrets that should never be discovered."
    },

    train: {
        title: "The Last Train",
        genre: "Mystery",
        description: "A midnight train arrives with passengers who should not exist."
    },

    room404: {
        title: "Stranger in Room 404",
        genre: "Thriller",
        description: "Someone has entered a hotel room that was supposed to be empty."
    }

};


/* =====================================
   2. START STORY
===================================== */

function startStory(storyId) {

    const selectedStory = stories[storyId];

    if (!selectedStory) {
        console.error("Story not found:", storyId);
        return;
    }

    console.log("Starting story:", selectedStory.title);

    // Temporary message until reading page is developed
    alert(
        "STORYVERSE\n\n" +
        "Title: " + selectedStory.title + "\n" +
        "Genre: " + selectedStory.genre + "\n\n" +
        "Story reading system coming soon!"
    );

}


/* =====================================
   3. NAVIGATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("STORYVERSE initialized.");

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            console.log("Navigation:", link.textContent);

        });

    });

});


/* =====================================
   4. FUTURE DEVELOPMENT
===================================== */

/*
   NEXT FEATURES:

   - Story Reading Interface
   - Interactive A/B Choices
   - AI Story Generation
   - Story History
   - Save Reading Progress
   - Multiple Story Endings
*/

