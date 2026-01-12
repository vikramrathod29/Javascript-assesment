import { StorageUtil } from "./utils.js";

class FeedbackViewer {
  constructor() {
    this.table = document.getElementById("feedbackTable");
    this.noData = document.getElementById("noData");
    this.search = document.getElementById("search");
    this.data = StorageUtil.get("feedbacks");

    this.render(this.data);
    this.search.addEventListener("input", () => this.filter());
  }

  render(data) {
    this.table.innerHTML = "";
    if (!data.length) {
      this.noData.textContent = "No feedback found";
      return;
    }
    this.noData.textContent = "";

    data.forEach((f, i) => {
      this.table.innerHTML += `
        <tr>
          <td>${f.name}</td>
          <td>${f.email}</td>
          <td>${f.event}</td>
          <td>${f.rating}</td>
          <td>${f.comments}</td>
          <td><button onclick="deleteFeedback(${i})">Delete</button></td>
        </tr>
      `;
    });
  }

  filter() {
    const val = this.search.value.toLowerCase();
    const filtered = this.data.filter(f =>
      f.name.toLowerCase().includes(val) ||
      f.event.toLowerCase().includes(val)
    );
    this.render(filtered);
  }
}

window.deleteFeedback = (index) => {
  const data = StorageUtil.get("feedbacks");
  data.splice(index, 1);
  StorageUtil.set("feedbacks", data);
  location.reload();
};

new FeedbackViewer();
