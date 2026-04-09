async function loadMessMenu() {
    const dayNode = document.getElementById("menuDay");
    const menuNode = document.getElementById("messMenu");
    if (!dayNode || !menuNode) return;

    try {
        const res = await fetch("/api/mess-menu/today");
        const data = await res.json();
        dayNode.textContent = `${data.day} Menu`;
        menuNode.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
    } catch (err) {
        dayNode.textContent = "Could not load menu.";
        menuNode.innerHTML = "";
    }
}

async function loadContacts() {
    const list = document.getElementById("contactsList");
    if (!list) return;
    const res = await fetch("/api/contacts");
    const data = await res.json();
    list.innerHTML = data.contacts
        .map((c) => `<div class="qa-item"><strong>${c.name}</strong><p>${c.phone} (${c.available})</p></div>`)
        .join("");
}

async function loadProctorInfo() {
    const node = document.getElementById("proctorInfo");
    if (!node) return;
    const res = await fetch("/api/proctor");
    const data = await res.json();
    const statusLabel = data.availability.isFreeNow ? "Free now" : "Busy now";
    const appointmentsHtml = data.upcomingAppointments.length
        ? data.upcomingAppointments
            .slice(0, 3)
            .map((a) => `<p>${a.studentName} - ${a.preferredTime} (${a.status})</p>`)
            .join("")
        : "<p>No appointments booked yet.</p>";

    node.innerHTML = `
        <div class="qa-item">
            <strong>${data.proctor.name}</strong>
            <p>${data.proctor.department}</p>
            <p>Room: ${data.proctor.room}</p>
            <p>Email: ${data.proctor.email}</p>
            <p>Status: <strong>${statusLabel}</strong></p>
            <p>Next available: ${data.availability.nextAvailable}</p>
        </div>
        <div class="qa-item">
            <strong>Recent Appointments</strong>
            ${appointmentsHtml}
        </div>
    `;
}

async function loadChecklist() {
    const node = document.getElementById("checklistItems");
    if (!node) return;
    const res = await fetch("/api/checklist");
    const data = await res.json();
    node.innerHTML = data.items
        .map(
            (item) => `<label class="check-item">
                <input type="checkbox" data-id="${item.id}" ${item.done ? "checked" : ""}>
                <span>${item.title}</span>
            </label>`
        )
        .join("");

    node.querySelectorAll("input[type=checkbox]").forEach((box) => {
        box.addEventListener("change", async (e) => {
            const id = e.target.getAttribute("data-id");
            await fetch(`/api/checklist/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ done: e.target.checked })
            });
        });
    });
}

async function loadNotices() {
    const node = document.getElementById("noticeList");
    if (!node) return;
    const res = await fetch("/api/notices");
    const data = await res.json();
    node.innerHTML = data.notices
        .map((n) => `<div class="qa-item"><strong>${n.title}</strong><p>Due: ${n.due}</p></div>`)
        .join("");
}

async function loadSeniorQuestions() {
    const listNode = document.getElementById("seniorQuestions");
    if (!listNode) return;

    try {
        const res = await fetch("/api/seniors");
        const data = await res.json();

        if (!data.questions.length) {
            listNode.innerHTML = `<p class="muted">No questions yet. Be the first one.</p>`;
            return;
        }

        listNode.innerHTML = data.questions
            .map(
                (q) => `
            <div class="qa-item">
                <strong>${q.name}</strong>
                <p>${q.question}</p>
            </div>
        `
            )
            .join("");
    } catch (err) {
        listNode.innerHTML = `<p class="muted">Could not load senior questions.</p>`;
    }
}

async function submitSeniorQuestion(event) {
    event.preventDefault();
    const nameNode = document.getElementById("studentName");
    const questionNode = document.getElementById("studentQuestion");
    const statusNode = document.getElementById("formStatus");

    try {
        const res = await fetch("/api/seniors", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: nameNode.value,
                question: questionNode.value
            })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to post question");

        statusNode.textContent = "Question posted. A senior can respond soon.";
        questionNode.value = "";
        await loadSeniorQuestions();
    } catch (err) {
        statusNode.textContent = err.message;
    }
}

async function submitMentorRequest(event) {
    event.preventDefault();
    const result = document.getElementById("mentorResult");
    const res = await fetch("/api/mentor-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: document.getElementById("mentorName").value,
            branch: document.getElementById("mentorBranch").value,
            language: document.getElementById("mentorLanguage").value
        })
    });
    const data = await res.json();
    result.textContent = res.ok
        ? `Assigned mentor: ${data.mentor.name} | Contact: ${data.mentor.contact}`
        : data.error;
}

async function submitProctorAppointment(event) {
    event.preventDefault();
    const status = document.getElementById("proctorStatus");

    const res = await fetch("/api/proctor/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            studentName: document.getElementById("proctorStudentName").value,
            preferredTime: document.getElementById("proctorPreferredTime").value,
            reason: document.getElementById("proctorReason").value
        })
    });

    const data = await res.json();
    status.textContent = res.ok
        ? `Appointment booked for ${data.booking.preferredTime}.`
        : data.error;
    if (res.ok) {
        document.getElementById("proctorReason").value = "";
        await loadProctorInfo();
    }
}

async function loadIssues() {
    const node = document.getElementById("issueList");
    if (!node) return;
    const res = await fetch("/api/issues");
    const data = await res.json();
    if (!data.issues.length) {
        node.innerHTML = `<p class="muted">No issues reported yet.</p>`;
        return;
    }
    node.innerHTML = data.issues
        .map((i) => `<div class="qa-item"><strong>${i.category}</strong><p>${i.details}</p><p>Status: ${i.status} | ETA: ${i.eta}</p></div>`)
        .join("");
}

async function submitIssue(event) {
    event.preventDefault();
    await fetch("/api/issues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            category: document.getElementById("issueCategory").value,
            details: document.getElementById("issueDetails").value
        })
    });
    document.getElementById("issueDetails").value = "";
    await loadIssues();
}

async function loadResources() {
    const node = document.getElementById("resourceList");
    if (!node) return;
    const res = await fetch("/api/resources");
    const data = await res.json();
    node.innerHTML = data.resources
        .map((r) => `<div class="qa-item"><strong>${r.subject}</strong><p>${r.type}: <a href="${r.link}" target="_blank" rel="noopener noreferrer">${r.link}</a></p></div>`)
        .join("");
}

async function loadEvents() {
    const node = document.getElementById("eventList");
    if (!node) return;
    const res = await fetch("/api/events");
    const data = await res.json();
    node.innerHTML = data.events
        .map((e) => `<div class="qa-item"><strong>${e.name}</strong><p>${e.time} | ${e.place}</p></div>`)
        .join("");
}

async function loadCampusLive() {
    const node = document.getElementById("liveInfo");
    if (!node) return;
    const res = await fetch("/api/campus-live");
    const data = await res.json();
    node.innerHTML = `
        <div class="qa-item">
            <strong>Crowd</strong>
            <p>Mess: ${data.crowd.mess}, Library: ${data.crowd.library}, Gym: ${data.crowd.gym}</p>
        </div>
        <div class="qa-item">
            <strong>Shuttle Timings</strong>
            <p>${data.shuttles.join("<br>")}</p>
        </div>
    `;
}

async function submitSupport(event) {
    event.preventDefault();
    const status = document.getElementById("supportStatus");
    const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: document.getElementById("supportName").value,
            concern: document.getElementById("supportConcern").value
        })
    });
    const data = await res.json();
    status.textContent = res.ok ? data.message : data.error;
}

async function loadAssistantTips() {
    const list = document.getElementById("assistantTips");
    const input = document.getElementById("assistantInput");
    const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input.value })
    });
    const data = await res.json();
    list.innerHTML = data.tips.map((tip) => `<li>${tip}</li>`).join("");
}

function setupLanguageToggle() {
    const btn = document.getElementById("langToggle");
    const heroText = document.getElementById("heroText");
    if (!btn || !heroText) return;
    let hindi = false;
    btn.addEventListener("click", () => {
        hindi = !hindi;
        heroText.textContent = hindi
            ? "मैप, भोजन, सुरक्षा, पढ़ाई और सहायता के लिए आपका स्मार्ट कैंपस साथी।"
            : "Your smart campus assistant for maps, food updates, safety, academics, and support.";
        btn.textContent = hindi ? "Switch to English" : "Switch to Hindi";
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    const form = document.getElementById("seniorForm");
    if (form) {
        form.addEventListener("submit", submitSeniorQuestion);
    }
    const mentorForm = document.getElementById("mentorForm");
    if (mentorForm) mentorForm.addEventListener("submit", submitMentorRequest);
    const proctorForm = document.getElementById("proctorForm");
    if (proctorForm) proctorForm.addEventListener("submit", submitProctorAppointment);
    const issueForm = document.getElementById("issueForm");
    if (issueForm) issueForm.addEventListener("submit", submitIssue);
    const supportForm = document.getElementById("supportForm");
    if (supportForm) supportForm.addEventListener("submit", submitSupport);
    const assistantBtn = document.getElementById("assistantBtn");
    if (assistantBtn) assistantBtn.addEventListener("click", loadAssistantTips);
    setupLanguageToggle();

    await loadMessMenu();
    await loadSeniorQuestions();
    await loadContacts();
    await loadProctorInfo();
    await loadChecklist();
    await loadNotices();
    await loadIssues();
    await loadResources();
    await loadEvents();
    await loadCampusLive();
});
