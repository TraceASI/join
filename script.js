const track=document.querySelector('.track');
const slides=[...document.querySelectorAll('.track img')];
let index=0;
function show(){track.style.transform=`translateX(-${index*100}%)`;}
document.querySelector('.next').addEventListener('click',()=>{index=(index+1)%slides.length;show();});
document.querySelector('.prev').addEventListener('click',()=>{index=(index-1+slides.length)%slides.length;show();});



const bonusForm = document.getElementById("bonus-form");
const formStatus = document.getElementById("form-status");

if (bonusForm && formStatus) {
  bonusForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = bonusForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "SUBMITTING...";
    formStatus.className = "form-status";
    formStatus.textContent = "";

    try {
      const response = await fetch(bonusForm.action, {
        method: "POST",
        body: new FormData(bonusForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      bonusForm.reset();
      formStatus.className = "form-status success";
      formStatus.textContent = "Success! You're in. Redirecting you to Telegram...";

      setTimeout(() => {
        window.location.href = "https://t.me/+BrVJNChLMq1mNDRk";
      }, 2000);
    } catch (error) {
      formStatus.className = "form-status error";
      formStatus.textContent = "Something went wrong. Please check your details and try again.";
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  });
}
