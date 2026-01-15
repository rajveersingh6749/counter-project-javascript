// TODOS:
// 1. Create a counter starts with 0 and have functions like increase, decrease, reset to 0, save current value in the localStorage, store value from localStorage and show it to the page.

// 2. Make counter start with 10 instead of 0.
// 3. Prevent the counter from going below 0.
// 4. Automatically load the saved counter value when the page opens.
// 5. Show small text messages when save and load a value.

document.addEventListener("DOMContentLoaded", function () {
    
  const increaseBtn = document.getElementById("increaseBtn");
  const decreaseBtn = document.getElementById("decreaseBtn");
  const resetBtn = document.getElementById("resetBtn");
  const saveBtn = document.getElementById("saveBtn");
  const loadBtn = document.getElementById("loadBtn");

  const msg = document.getElementById("msg");

  // let count = 0;
  let count = 10;
  function loadCount() {
    const savedItem = localStorage.getItem("savedItem");
    if (savedItem !== null) {
      count = Number(savedItem);
      showMsg("Loaded!");
    } else {
      showMsg("Nothing is Loded!");
    }
    updateCounter();
  }

  function showMsg(text) {
    msg.innerHTML = text;
    setTimeout(function () {
      msg.innerHTML = "";
    }, 3000);
  }

  function updateCounter() {
    document.getElementById("demo").innerHTML = count;
  }

  increaseBtn.addEventListener("click", function () {
    count++;
    updateCounter();
  });

  decreaseBtn.addEventListener("click", function () {
    if (count > 0) {
      count--;
      updateCounter();
    }
  });

  resetBtn.addEventListener("click", function () {
    //   count = 0;
    count = 10;
    updateCounter();
  });

  saveBtn.addEventListener("click", function () {
    localStorage.setItem("savedItem", count);
    showMsg("Saved!");
  });

  loadBtn.addEventListener("click", loadCount);

});
