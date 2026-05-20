// Database schema and initial data
const DB = {
    researchers: {
        columns: [
            { name: 'researcher_id', type: 'number', pk: true },
            { name: 'first_name', type: 'text', required: true },
            { name: 'last_name', type: 'text', required: true },
            { name: 'department', type: 'text' },
            { name: 'email', type: 'email', required: true }
        ],
        data: [
            { researcher_id: 1, first_name: 'Peter', last_name: 'Anderson', department: 'Clinical Psychology', email: 'peter.anderson@university.edu' },
            { researcher_id: 2, first_name: 'Sarah', last_name: 'Bennett', department: 'Cognitive Psychology', email: 'sarah.bennett@university.edu' },
            { researcher_id: 3, first_name: 'Michael', last_name: 'Chen', department: 'Developmental Psychology', email: 'michael.chen@university.edu' },
            { researcher_id: 4, first_name: 'Emily', last_name: 'Davis', department: 'Neuropsychology', email: 'emily.davis@university.edu' },
            { researcher_id: 5, first_name: 'James', last_name: 'Evans', department: 'Social Psychology', email: 'james.evans@university.edu' }
        ]
    },
    ethics: {
        columns: [
            { name: 'ethics_approval_id', type: 'number', pk: true },
            { name: 'approval_code', type: 'text', required: true },
            { name: 'approval_date', type: 'date', required: true },
            { name: 'expiry_date', type: 'date', required: true }
        ],
        data: [
            { ethics_approval_id: 1, approval_code: 'ETH-2024-001', approval_date: '2024-01-15', expiry_date: '2026-01-15' },
            { ethics_approval_id: 2, approval_code: 'ETH-2024-042', approval_date: '2024-03-22', expiry_date: '2026-03-22' },
            { ethics_approval_id: 3, approval_code: 'ETH-2024-089', approval_date: '2024-06-10', expiry_date: '2026-06-10' },
            { ethics_approval_id: 4, approval_code: 'ETH-2024-156', approval_date: '2024-09-05', expiry_date: '2026-09-05' },
            { ethics_approval_id: 5, approval_code: 'ETH-2025-003', approval_date: '2025-01-10', expiry_date: '2027-01-10' }
        ]
    },
    studies: {
        columns: [
            { name: 'study_id', type: 'number', pk: true },
            { name: 'study_name', type: 'text', required: true },
            { name: 'description', type: 'textarea' },
            { name: 'start_date', type: 'date' },
            { name: 'end_date', type: 'date' },
            { name: 'researcher_id', type: 'number', fk: 'researchers' },
            { name: 'ethics_approval_id', type: 'number', fk: 'ethics' }
        ],
        data: [
            { study_id: 1, study_name: 'Impact of Sleep Deprivation on Cognitive Performance', description: 'Investigating how 24-hour sleep deprivation affects working memory and attention in young adults.', start_date: '2024-02-01', end_date: '2024-08-01', researcher_id: 2, ethics_approval_id: 1 },
            { study_id: 2, study_name: 'Childhood Trauma and Adult Attachment Styles', description: 'Longitudinal analysis of attachment patterns in adults with documented early childhood adversity.', start_date: '2024-04-01', end_date: '2025-04-01', researcher_id: 1, ethics_approval_id: 2 },
            { study_id: 3, study_name: 'Mindfulness Meditation for Academic Stress Reduction', description: 'Randomized controlled trial of 8-week mindfulness intervention among undergraduate students.', start_date: '2024-06-15', end_date: '2024-12-15', researcher_id: 5, ethics_approval_id: 3 },
            { study_id: 4, study_name: 'Neural Correlates of Decision Making Under Uncertainty', description: 'fMRI study examining brain activation during probabilistic gambling tasks.', start_date: '2024-10-01', end_date: '2025-10-01', researcher_id: 4, ethics_approval_id: 4 },
            { study_id: 5, study_name: 'Peer Influence on Adolescent Risk-Taking Behavior', description: 'Observational study measuring risk-taking in social vs. solitary contexts among teenagers.', start_date: '2025-01-20', end_date: '2025-07-20', researcher_id: 3, ethics_approval_id: 5 }
        ]
    },
    participants: {
        columns: [
            { name: 'participant_id', type: 'number', pk: true },
            { name: 'first_name', type: 'text', required: true },
            { name: 'last_name', type: 'text', required: true },
            { name: 'email', type: 'email', required: true },
            { name: 'dob', type: 'date' },
            { name: 'phone_number', type: 'text' },
            { name: 'gender', type: 'select', options: ['Male', 'Female', 'Non-binary', 'Prefer not to say'] }
        ],
        data: [
            { participant_id: 1, first_name: 'Alice', last_name: 'Johnson', email: 'alice.johnson@email.com', dob: '1998-05-12', phone_number: '+1-555-0101', gender: 'Female' },
            { participant_id: 2, first_name: 'Robert', last_name: 'Smith', email: 'robert.smith@email.com', dob: '1995-08-23', phone_number: '+1-555-0102', gender: 'Male' },
            { participant_id: 3, first_name: 'Maria', last_name: 'Garcia', email: 'maria.garcia@email.com', dob: '2000-01-30', phone_number: '+1-555-0103', gender: 'Female' },
            { participant_id: 4, first_name: 'David', last_name: 'Brown', email: 'david.brown@email.com', dob: '1997-11-05', phone_number: '+1-555-0104', gender: 'Male' },
            { participant_id: 5, first_name: 'Jennifer', last_name: 'Wilson', email: 'jennifer.wilson@email.com', dob: '1999-03-18', phone_number: '+1-555-0105', gender: 'Female' },
            { participant_id: 6, first_name: 'Thomas', last_name: 'Miller', email: 'thomas.miller@email.com', dob: '1996-07-09', phone_number: '+1-555-0106', gender: 'Male' },
            { participant_id: 7, first_name: 'Lisa', last_name: 'Taylor', email: 'lisa.taylor@email.com', dob: '2001-09-14', phone_number: '+1-555-0107', gender: 'Female' },
            { participant_id: 8, first_name: 'Christopher', last_name: 'Anderson', email: 'chris.anderson@email.com', dob: '1994-12-02', phone_number: '+1-555-0108', gender: 'Male' },
            { participant_id: 9, first_name: 'Amanda', last_name: 'Thomas', email: 'amanda.thomas@email.com', dob: '1998-04-27', phone_number: '+1-555-0109', gender: 'Female' },
            { participant_id: 10, first_name: 'Matthew', last_name: 'Jackson', email: 'matthew.jackson@email.com', dob: '1997-06-15', phone_number: '+1-555-0110', gender: 'Male' }
        ]
    },
    assignments: {
        columns: [
            { name: 'assignment_id', type: 'number', pk: true },
            { name: 'assignment_date', type: 'date' },
            { name: 'completion_status', type: 'select', options: ['Under progress', 'Completed', 'Withdrawn'], default: 'Under progress' },
            { name: 'participant_id', type: 'number', fk: 'participants', required: true },
            { name: 'study_id', type: 'number', fk: 'studies', required: true }
        ],
        data: [
            { assignment_id: 1, assignment_date: '2024-02-10', completion_status: 'Completed', participant_id: 1, study_id: 1 },
            { assignment_id: 2, assignment_date: '2024-02-12', completion_status: 'Completed', participant_id: 2, study_id: 1 },
            { assignment_id: 3, assignment_date: '2024-02-15', completion_status: 'Withdrawn', participant_id: 3, study_id: 1 },
            { assignment_id: 4, assignment_date: '2024-04-20', completion_status: 'Completed', participant_id: 4, study_id: 2 },
            { assignment_id: 5, assignment_date: '2024-04-22', completion_status: 'Under progress', participant_id: 5, study_id: 2 },
            { assignment_id: 6, assignment_date: '2024-04-25', completion_status: 'Under progress', participant_id: 6, study_id: 2 },
            { assignment_id: 7, assignment_date: '2024-06-25', completion_status: 'Completed', participant_id: 7, study_id: 3 },
            { assignment_id: 8, assignment_date: '2024-06-28', completion_status: 'Completed', participant_id: 8, study_id: 3 },
            { assignment_id: 9, assignment_date: '2024-07-01', completion_status: 'Under progress', participant_id: 9, study_id: 3 },
            { assignment_id: 10, assignment_date: '2024-10-15', completion_status: 'Completed', participant_id: 10, study_id: 4 },
            { assignment_id: 11, assignment_date: '2024-10-18', completion_status: 'Under progress', participant_id: 1, study_id: 4 },
            { assignment_id: 12, assignment_date: '2025-01-25', completion_status: 'Under progress', participant_id: 3, study_id: 5 },
            { assignment_id: 13, assignment_date: '2025-01-28', completion_status: 'Under progress', participant_id: 5, study_id: 5 }
        ]
    },
    credits: {
        columns: [
            { name: 'log_id', type: 'number', pk: true },
            { name: 'hours_awarded', type: 'number' },
            { name: 'award_date', type: 'date' },
            { name: 'assignment_id', type: 'number', fk: 'assignments', required: true }
        ],
        data: [
            { log_id: 1, hours_awarded: 2, award_date: '2024-02-10', assignment_id: 1 },
            { log_id: 2, hours_awarded: 2, award_date: '2024-02-12', assignment_id: 2 },
            { log_id: 3, hours_awarded: 5, award_date: '2024-04-20', assignment_id: 4 },
            { log_id: 4, hours_awarded: 3, award_date: '2024-06-25', assignment_id: 7 },
            { log_id: 5, hours_awarded: 3, award_date: '2024-06-28', assignment_id: 8 },
            { log_id: 6, hours_awarded: 4, award_date: '2024-10-15', assignment_id: 10 },
            { log_id: 7, hours_awarded: 1, award_date: '2024-02-15', assignment_id: 3 }
        ]
    }
};

let editingId = null;
let editingTable = null;

function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
}

// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const name = tab.getAttribute('data-tab');
        document.getElementById('panel-' + name).classList.add('active');
        if (name === 'export') updateExport();
    });
});

function getFkOptions(tableName) {
    const t = DB[tableName];
    const pkCol = t.columns.find(c => c.pk).name;
    return t.data.map(row => {
        const label = row.first_name ? `${row.first_name} ${row.last_name} (${row[pkCol]})` :
                       row.study_name ? `${row.study_name} (${row[pkCol]})` :
                       row.approval_code ? `${row.approval_code} (${row[pkCol]})` :
                       `#${row[pkCol]}`;
        return { value: row[pkCol], label };
    });
}

function renderTable(tableName) {
    const container = document.getElementById('table-' + tableName);
    const t = DB[tableName];
    if (t.data.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No records found.</p></div>';
        return;
    }
    let html = '<table><thead><tr>';
    t.columns.forEach(c => html += `<th>${c.name}</th>`);
    html += '<th style="width:120px">Actions</th></tr></thead><tbody>';
    t.data.forEach(row => {
        html += '<tr>';
        t.columns.forEach(c => {
            let val = row[c.name] || '';
            if (c.fk && val) {
                const opts = getFkOptions(c.fk);
                const found = opts.find(o => o.value == val);
                val = found ? found.label : val;
            }
            html += `<td>${val}</td>`;
        });
        const pk = t.columns.find(c => c.pk).name;
        html += `<td>
            <button class="btn-edit" onclick="editRow('${tableName}', ${row[pk]})">Edit</button>
            <button class="btn-delete" onclick="deleteRow('${tableName}', ${row[pk]})">Del</button>
        </td></tr>`;
    });
    html += '</tbody></table>';
    container.innerHTML = html;
}

function showForm(tableName, rowData = null) {
    editingTable = tableName;
    editingId = rowData ? rowData[DB[tableName].columns.find(c => c.pk).name] : null;
    const formDiv = document.getElementById('form-' + tableName);
    const t = DB[tableName];
    let html = `<h3>${editingId ? 'Edit' : 'Add New'} ${tableName.charAt(0).toUpperCase() + tableName.slice(1)}</h3><div class="form-row">`;

    t.columns.forEach(c => {
        const val = rowData ? (rowData[c.name] || '') : (c.default || '');
        html += `<div class="form-group">`;
        html += `<label>${c.name}${c.required ? ' *' : ''}${c.pk ? ' (PK)' : ''}${c.fk ? ' (FK)' : ''}</label>`;

        if (c.fk) {
            const opts = getFkOptions(c.fk);
            html += `<select id="inp-${c.name}"><option value="">-- Select --</option>`;
            opts.forEach(o => html += `<option value="${o.value}" ${o.value == val ? 'selected' : ''}>${o.label}</option>`);
            html += `</select>`;
        } else if (c.type === 'select') {
            html += `<select id="inp-${c.name}">`;
            c.options.forEach(o => html += `<option value="${o}" ${o === val ? 'selected' : ''}>${o}</option>`);
            html += `</select>`;
        } else if (c.type === 'textarea') {
            html += `<textarea id="inp-${c.name}" rows="3">${val}</textarea>`;
        } else {
            html += `<input type="${c.type}" id="inp-${c.name}" value="${val}" ${c.pk && editingId ? 'readonly style="background:#ecf0f1"' : ''}>`;
        }
        html += `</div>`;
    });

    html += `</div><div style="display:flex;gap:10px">
        <button class="btn-save" onclick="saveForm('${tableName}')">${editingId ? 'Update' : 'Save'}</button>
        <button class="btn-cancel" onclick="cancelForm('${tableName}')">Cancel</button>
    </div>`;

    formDiv.innerHTML = html;
    formDiv.classList.remove('hidden');
}

function cancelForm(tableName) {
    document.getElementById('form-' + tableName).classList.add('hidden');
    editingId = null;
    editingTable = null;
}

function saveForm(tableName) {
    const t = DB[tableName];
    const row = {};
    let pkCol = null;

    for (const c of t.columns) {
        const el = document.getElementById('inp-' + c.name);
        let val = el.value.trim();
        if (c.required && !val) {
            showToast(`Error: ${c.name} is required`);
            return;
        }
        if (c.type === 'number' && val) val = parseInt(val);
        row[c.name] = val || null;
        if (c.pk) pkCol = c.name;
    }

    if (editingId) {
        const idx = t.data.findIndex(r => r[pkCol] == editingId);
        if (idx >= 0) t.data[idx] = row;
        showToast('Updated successfully');
    } else {
        const maxId = t.data.length > 0 ? Math.max(...t.data.map(r => r[pkCol])) : 0;
        row[pkCol] = maxId + 1;
        t.data.push(row);
        showToast('Added successfully');
    }

    cancelForm(tableName);
    renderTable(tableName);
    updateStats();
}

function editRow(tableName, id) {
    const t = DB[tableName];
    const pkCol = t.columns.find(c => c.pk).name;
    const row = t.data.find(r => r[pkCol] == id);
    if (row) showForm(tableName, row);
}

function deleteRow(tableName, id) {
    if (!confirm('Are you sure you want to delete this record?')) return;
    const t = DB[tableName];
    const pkCol = t.columns.find(c => c.pk).name;
    t.data = t.data.filter(r => r[pkCol] != id);
    renderTable(tableName);
    updateStats();
    showToast('Deleted successfully');
}

function updateStats() {
    const stats = document.getElementById('stats');
    const counts = {
        'Researchers': DB.researchers.data.length,
        'Studies': DB.studies.data.length,
        'Participants': DB.participants.data.length,
        'Assignments': DB.assignments.data.length,
        'Ethics Approvals': DB.ethics.data.length,
        'Credit Logs': DB.credits.data.length
    };
    let html = '';
    for (const [label, num] of Object.entries(counts)) {
        html += `<div class="stat-card"><div class="number">${num}</div><div class="label">${label}</div></div>`;
    }
    stats.innerHTML = html;
}

function updateExport() {
    const out = {};
    for (const [k, v] of Object.entries(DB)) out[k] = v.data;
    document.getElementById('json-output').textContent = JSON.stringify(out, null, 2);
}

function copyToClipboard() {
    updateExport();
    const text = document.getElementById('json-output').textContent;
    navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard!'));
}

function downloadJSON() {
    updateExport();
    const text = document.getElementById('json-output').textContent;
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'psychology_research_db.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded!');
}

// Initialize
updateStats();
['researchers', 'ethics', 'studies', 'participants', 'assignments', 'credits'].forEach(renderTable);
