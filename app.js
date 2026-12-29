
$(document).ready(function () {

    // Mobile navigation
    $(".menu-toggle").click(function () {

        const isOpen = $(".nav-links").toggleClass("open").hasClass("open");

        $(this).attr("aria-expanded", String(isOpen));

    });

    // Close navigation after clicking a link
    $(".nav-links a").click(function () {

        $(".nav-links").removeClass("open");

        $(".menu-toggle").attr("aria-expanded", "false");

    });

    // Download resume as PDF
    $("#download-resume").click(function () {

        window.print();

    });

});
