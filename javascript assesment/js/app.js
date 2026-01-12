import { StorageUtil } from "./utils.js";

class FeedbackFormHandler {
  constructor() {
    this.form = document.getElementById("feedbackForm");
    this.message = document.getElementById("message");
    this.form.addEventListener("submit", this.handleSubmit.bind(this));
    this.form.addEventListener("input", this.validateForm.bind(this));
  }

  validateForm() {
    const data = Object.fromEntries(new FormData(this.form));

    if (data.name.length < 3) return this.showMessage("Name too short", false);
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return this.showMessage("Invalid email", false);
    if (!data.event) return this.showMessage("Select event", false);
    if (!(data.rating >= 1 && data.rating <= 5)) return this.showMessage("Invalid rating", false);
    if (data.comments.length < 10) return this.showMessage("Comment too short", false);

    return true;
  }

  saveToLocalStorage(data) {
    const feedbacks = StorageUtil.get("feedbacks");
    feedbacks.push(data);
    StorageUtil.set("feedbacks", feedbacks);
  }

  clearForm() {
    this.form.reset();
  }

  showMessage(msg, success = true) {
    this.message.textContent = msg;
    this.message.style.color = success ? "green" : "red";
  }

  handleSubmit(e) {
    e.preventDefault();
    if (this.validateForm() === true) {
      const data = Object.fromEntries(new FormData(this.form));
      this.saveToLocalStorage(data);
      this.showMessage("Feedback submitted successfully!");
      this.clearForm();
    }
  }
}

new FeedbackFormHandler();
