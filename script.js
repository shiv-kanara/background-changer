const colorPicker = document.getElementById("colorPicker");
const randomBtn = document.getElementById("randomBtn");
const gradientBtn = document.getElementById("gradientBtn");
const imageUpload = document.getElementById("imageUpload");
const resetBtn = document.getElementById("resetBtn");

// 🎨 Color Picker
colorPicker.addEventListener("input", () => {
    document.body.style.background = colorPicker.value;

    Swal.fire({
        title: "Background Updated!",
        text: "Color applied successfully 🎨",
        icon: "success",
        timer: 1200,
        showConfirmButton: false
    });
});

// 🎲 Random Color
randomBtn.addEventListener("click", () => {
    let color = "#" + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.background = color;

    Swal.fire("Random Color Applied!", color, "info");
});

// 🌈 Gradient
gradientBtn.addEventListener("click", () => {
    let color1 = "#" + Math.floor(Math.random()*16777215).toString(16);
    let color2 = "#" + Math.floor(Math.random()*16777215).toString(16);

    document.body.style.background = `linear-gradient(135deg, ${color1}, ${color2})`;

    Swal.fire("Gradient Applied!", `${color1} → ${color2}`, "success");
});

// 🖼️ Image Upload
imageUpload.addEventListener("change", (e) => {
    const file = e.target.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function(event) {
            document.body.style.background = `url(${event.target.result}) no-repeat center/cover`;

            Swal.fire({
                title: "Image Applied!",
                text: "Your custom background is live 🖼️",
                icon: "success"
            });
        };

        reader.readAsDataURL(file);
    }
});

// 🔄 Reset
resetBtn.addEventListener("click", () => {
    document.body.style.background = "linear-gradient(135deg, #667eea, #764ba2)";

    Swal.fire({
        title: "Reset Done!",
        icon: "warning"
    });
});