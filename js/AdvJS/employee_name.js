"use strict";

let employees = [];
let currentView = 'grid'; // State tracker

// 1. Initialize and Fetch Data
function init() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'employees.json', true);
    xhr.onload = function() {
        if (this.status === 200) {
            employees = JSON.parse(this.responseText).map(e => {
                e.isEditing = false;
                return e;
            });
            render();
        }
    };
    xhr.send();
}

// 2. Toggle Switch Logic
function handleToggleView() {
    const btn = document.getElementById('view-toggle-btn');
    const gridEl = document.getElementById('grid-view');
    const listEl = document.getElementById('list-view');

    if (currentView === 'grid') {
        currentView = 'list';
        btn.innerHTML = '⠿'; // Icon switches to Grid
        gridEl.classList.add('hidden');
        listEl.classList.remove('hidden');
    } else {
        currentView = 'grid';
        btn.innerHTML = '〓'; // Icon switches to List
        gridEl.classList.remove('hidden');
        listEl.classList.add('hidden');
    }
}

// 3. Delete Record
function deleteEmployee(index) {
    if (confirm("Permanently delete this employee?")) {
        employees.splice(index, 1);
        render();
    }
}

// 4. Edit/Save All Fields
function toggleEditSave(index, prefix) {
    if (employees[index].isEditing) {
        // Semicolons used strictly to prevent assignment errors
        employees[index].name = document.getElementById(prefix + 'name-' + index).value;
        employees[index].id = document.getElementById(prefix + 'id-' + index).value;
        employees[index].skills = document.getElementById(prefix + 'skills-' + index).value;
        employees[index].project = document.getElementById(prefix + 'project-' + index).value;
        employees[index].hcm = document.getElementById(prefix + 'hcm-' + index).value;
    }
    employees[index].isEditing = !employees[index].isEditing;
    render();
}

// 5. Render Function
function render() {
    const gridContainer = document.getElementById('grid-view');
    const tableBody = document.getElementById('table-body');
    
    gridContainer.innerHTML = '';
    tableBody.innerHTML = '';

    employees.forEach((emp, i) => {
        // Gender-based placeholder logic
        const avatar = emp.gender === 'male' 
            ? 'https://cdn-icons-png.flaticon.com/512/4042/4042356.png' 
            : 'https://cdn-icons-png.flaticon.com/512/4042/4042422.png';

        // --- Grid View Card ---
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <span class="del-icon" onclick="deleteEmployee(${i})">ⓧ</span>
            <img src="${avatar}" alt="profile">
            <div><label>Name : </label>${emp.isEditing ? `<input id="g-name-${i}" value="${emp.name}">` : emp.name}</div>
            <div><label>ID : </label>${emp.isEditing ? `<input id="g-id-${i}" value="${emp.id}">` : emp.id}</div>
            <div><label>Skills: </label>${emp.isEditing ? `<input id="g-skills-${i}" value="${emp.skills}">` : emp.skills}</div>
            <div><label>Project : </label>${emp.isEditing ? `<input id="g-project-${i}" value="${emp.project}">` : emp.project}</div>
            <div><label>HCM : </label>${emp.isEditing ? `<input id="g-hcm-${i}" value="${emp.hcm}">` : emp.hcm}</div>
            <div class="card-action" onclick="toggleEditSave(${i}, 'g-')">${emp.isEditing ? 'Save' : 'Edit'}</div>
        `;
        gridContainer.appendChild(card);

        // --- List View Row ---
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${emp.isEditing ? `<input id="l-name-${i}" value="${emp.name}">` : emp.name}</td>
            <td>${emp.isEditing ? `<input id="l-id-${i}" value="${emp.id}">` : emp.id}</td>
            <td>${emp.isEditing ? `<input id="l-skills-${i}" value="${emp.skills}">` : emp.skills}</td>
            <td>${emp.isEditing ? `<input id="l-project-${i}" value="${emp.project}">` : emp.project}</td>
            <td>${emp.isEditing ? `<input id="l-hcm-${i}" value="${emp.hcm}">` : emp.hcm}</td>
            <td class="row-actions">
                <span onclick="toggleEditSave(${i}, 'l-')">${emp.isEditing ? '💾' : '📝'}</span>
                <span style="color:#d9534f" onclick="deleteEmployee(${i})">ⓧ</span>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Entry Point
init();