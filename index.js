let btn = document.querySelectorAll(".box");

let evenBoxes = [];

let oddBoxes = [];

btn.forEach(function (box) {
  box.addEventListener("click", function () {
    const num = Number(box.innerText);
    if (num % 2 === 0) {
      box.style.backgroundColor = "red";
      evenBoxes.push(box);
     let lengthox=evenBoxes.length
      if (lengthox=== 2) {
          setTimeout(() => {
              evenBoxes.forEach((b) => {
                  b.style.backgroundColor = "white";
                });
                evenBoxes=[];
            }, 1000);
        }
    }

    else {
      box.style.backgroundColor = "green";
     
      oddBoxes.push(box);

     let lengthox=oddBoxes.length


      if (lengthox=== 2) {
          setTimeout(() => {
              oddBoxes.forEach((b) => {
                  b.style.backgroundColor = "white";
                });
                oddBoxes=[];
            }, 1000);
        }
    }

  
  });
});
