
$(document).ready(function () {

    const cube = $(".cube.grid").first();
    const sides = $(".sub-side");
    const cycleButton = $("#cycling-button");
    const settingsButton = $("#settings-button");
    const settingsPanel = $("#settings-panel");
    const settingsClose = $("#settings-close");

    const controls = $('<div class="cube-controls"></div>');

    cube.after(controls);

    cycleButton.appendTo(controls);
    settingsButton.appendTo(controls);
    settingsPanel.appendTo(controls);

    controls.css({
        "position": "relative",
        "display": "flex",
        "flex-direction": "column",
        "align-items": "center",
        "width": "100%",
        "margin": "20px auto",
        "z-index": "10"
    });

    cycleButton.css({
        "position": "relative",
        "display": "block",
        "margin": "10px auto",
        "z-index": "10"
    });

    settingsButton.css({
        "position": "relative",
        "display": "block",
        "margin": "10px auto",
        "z-index": "10"
    });

    let currentSide = 0;

    sides.removeClass("active");
    sides.eq(currentSide).addClass("active");

    cycleButton.text("Next Cube Side");

    cycleButton.on("click", function () {

        sides.eq(currentSide).removeClass("active");

        currentSide = (currentSide + 1) % sides.length;

        sides.eq(currentSide).addClass("active");

    });


    $(".grid-item").on("mouseenter", function () {

        $(this).css("filter", "brightness(1.15)");

    });

    $(".grid-item").on("mouseleave", function () {

        $(this).css("filter", "brightness(1)");

    });


    $("img[alt]").css({
        "border-radius": "10px",
        "object-fit": "contain"
    });


    cycleButton.on("mouseenter", function () {

        $(this).stop(true).animate({
            opacity: 0.7
        }, 200);

    });

    cycleButton.on("mouseleave", function () {

        $(this).stop(true).animate({
            opacity: 1
        }, 200);

    });


    const factsSection = $(`
        <section id="extra-facts">
            <button id="facts-toggle">Show Extra Cube Information</button>
            <div id="facts-content">
                <h2>About Speedcubing</h2>
                <p>
                    Speedcubing is the hobby of solving Rubik's Cubes
                    as quickly as possible. Different solving methods
                    include CFOP, Roux, and the Beginner's Method.
                </p>
            </div>
        </section>
    `);

    controls.after(factsSection);

    $("#facts-content").hide();

    $("#facts-toggle").on("click", function () {

        $("#facts-content").slideToggle(400);

    });


    const cubeModels = [

        {
            name: "2x2 Rubik's Cube",
            type: "Beginner Cube",
            description: "A smaller cube with fewer pieces and a simpler solving process."
        },

        {
            name: "3x3 Rubik's Cube",
            type: "Classic Cube",
            description: "The iconic Rubik's Cube and the most recognized version of the puzzle."
        },

        {
            name: "4x4 Rubik's Cube",
            type: "Advanced Cube",
            description: "A larger puzzle with additional layers and more complicated solving techniques."
        },

        {
            name: "5x5 Rubik's Cube",
            type: "Expert Cube",
            description: "An even larger puzzle that introduces additional solving challenges."
        }

    ];


    const gallery = $(`
        <section id="model-gallery">
            <h2>Explore Different Cube Models</h2>
            <div id="model-list"></div>
        </section>
    `);

    factsSection.after(gallery);


    $.each(cubeModels, function (index, cubeModel) {

        $("#model-list").append(`
            <article class="model-card">
                <h3>${cubeModel.name}</h3>
                <strong>${cubeModel.type}</strong>
                <p>${cubeModel.description}</p>
                <button class="collect-button" data-index="${index}">
                    Add to my collection
                </button>
            </article>
        `);

    });


    const collection = [];

    $("#model-gallery").append(`
        <section id="my-collection">
            <h2>My Collection (<span id="collection-count">0</span>)</h2>
            <ul id="collection-list"></ul>
            <p id="collection-message" aria-live="polite">
                No cubes added yet.
            </p>
        </section>
    `);


    $("#model-list").on("click", ".collect-button", function () {

        const index = Number($(this).attr("data-index"));

        if (collection.includes(index)) {

            $("#collection-message").text(
                "That cube is already in your collection!"
            );

            return;
        }

        collection.push(index);

        $("#collection-list").append(
            $("<li>").text(cubeModels[index].name)
        );

        $("#collection-count").text(collection.length);

        $("#collection-message").text(
            "Cube successfully added to your collection!"
        );

        $(this).text("Added").prop("disabled", true);

    });


    settingsButton.on("click", function () {

        settingsPanel.stop(true, true).slideToggle(350);

    });


    settingsClose.on("click", function () {

        settingsPanel.stop(true, true).slideUp(350);

    });


    const darkModeButton = $("#dark-mode");

    darkModeButton.text("Light Mode");

    darkModeButton.on("click", function () {

        $("body").toggleClass("light-mode");

        if ($("body").hasClass("light-mode")) {

            darkModeButton.text("Dark Mode");

        } else {

            darkModeButton.text("Light Mode");

        }

    });


    const readingModeButton = $("#reading-mode");

    readingModeButton.text("Reading Mode");

    readingModeButton.on("click", function () {

        $("body").toggleClass("reading-mode");

        if ($("body").hasClass("reading-mode")) {

            readingModeButton.text("Normal Reading");

        } else {

            readingModeButton.text("Reading Mode");

        }

    });

});
