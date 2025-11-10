const API_BASE = '/api';

// DOM elements
const modal = document.getElementById('resourceModal');
const addResourceBtn = document.getElementById('addResourceBtn');
const closeBtn = document.querySelector('.close');
const cancelBtn = document.getElementById('cancelBtn');
const resourceForm = document.getElementById('resourceForm');
const refreshBtn = document.getElementById('refreshBtn');

// Modal control
addResourceBtn.addEventListener('click', () => {
    document.getElementById('modalTitle').textContent = '新增資源 (Add Resource)';
    resourceForm.reset();
    document.getElementById('resourceId').value = '';
    modal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

cancelBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Refresh button
refreshBtn.addEventListener('click', () => {
    loadResources();
});

// Form submission
resourceForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const resourceData = {
        name: document.getElementById('name').value,
        category: document.getElementById('category').value,
        quantity: parseInt(document.getElementById('quantity').value),
        unit: document.getElementById('unit').value,
        status: document.getElementById('status').value,
        location: document.getElementById('location').value,
        description: document.getElementById('description').value
    };

    const resourceId = document.getElementById('resourceId').value;
    
    try {
        let response;
        if (resourceId) {
            // Update existing resource
            response = await fetch(`${API_BASE}/resources/${resourceId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(resourceData)
            });
        } else {
            // Create new resource
            response = await fetch(`${API_BASE}/resources`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(resourceData)
            });
        }

        if (response.ok) {
            modal.style.display = 'none';
            loadResources();
            alert(resourceId ? '資源更新成功！' : '資源新增成功！');
        } else {
            const error = await response.json();
            alert('錯誤: ' + error.error);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('操作失敗，請稍後再試。');
    }
});

// Load resources
async function loadResources() {
    try {
        const response = await fetch(`${API_BASE}/resources`);
        const resources = await response.json();
        
        displayResources(resources);
        updateStats(resources);
    } catch (error) {
        console.error('Error loading resources:', error);
        document.getElementById('resourcesTable').innerHTML = 
            '<p class="empty-state">載入資源時發生錯誤</p>';
    }
}

// Display resources in table
function displayResources(resources) {
    const container = document.getElementById('resourcesTable');
    
    if (resources.length === 0) {
        container.innerHTML = '<p class="empty-state">目前沒有資源。請新增第一個資源！</p>';
        return;
    }

    const table = `
        <table>
            <thead>
                <tr>
                    <th>名稱</th>
                    <th>類別</th>
                    <th>數量</th>
                    <th>狀態</th>
                    <th>位置</th>
                    <th>操作</th>
                </tr>
            </thead>
            <tbody>
                ${resources.map(resource => `
                    <tr>
                        <td>${escapeHtml(resource.name)}</td>
                        <td>${getCategoryLabel(resource.category)}</td>
                        <td>${resource.quantity} ${escapeHtml(resource.unit)}</td>
                        <td><span class="status-badge status-${resource.status}">${getStatusLabel(resource.status)}</span></td>
                        <td>${escapeHtml(resource.location || '-')}</td>
                        <td>
                            <button class="action-btn edit-btn" onclick="editResource(${resource.id})">編輯</button>
                            <button class="action-btn delete-btn" onclick="deleteResource(${resource.id})">刪除</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    container.innerHTML = table;
}

// Update statistics
function updateStats(resources) {
    document.getElementById('totalResources').textContent = resources.length;
    document.getElementById('availableResources').textContent = 
        resources.filter(r => r.status === 'available').length;
    document.getElementById('inUseResources').textContent = 
        resources.filter(r => r.status === 'in-use').length;
}

// Edit resource
async function editResource(id) {
    try {
        const response = await fetch(`${API_BASE}/resources/${id}`);
        const resource = await response.json();
        
        document.getElementById('modalTitle').textContent = '編輯資源 (Edit Resource)';
        document.getElementById('resourceId').value = resource.id;
        document.getElementById('name').value = resource.name;
        document.getElementById('category').value = resource.category;
        document.getElementById('quantity').value = resource.quantity;
        document.getElementById('unit').value = resource.unit;
        document.getElementById('status').value = resource.status;
        document.getElementById('location').value = resource.location || '';
        document.getElementById('description').value = resource.description || '';
        
        modal.style.display = 'block';
    } catch (error) {
        console.error('Error loading resource:', error);
        alert('載入資源資料失敗');
    }
}

// Delete resource
async function deleteResource(id) {
    if (!confirm('確定要刪除此資源嗎？')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/resources/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadResources();
            alert('資源刪除成功！');
        } else {
            alert('刪除失敗');
        }
    } catch (error) {
        console.error('Error deleting resource:', error);
        alert('刪除失敗，請稍後再試。');
    }
}

// Helper functions
function getCategoryLabel(category) {
    const labels = {
        'electronics': '電子產品',
        'furniture': '家具',
        'materials': '材料',
        'equipment': '設備',
        'other': '其他'
    };
    return labels[category] || category;
}

function getStatusLabel(status) {
    const labels = {
        'available': '可用',
        'in-use': '使用中',
        'maintenance': '維護中',
        'disposed': '已處理'
    };
    return labels[status] || status;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize
loadResources();
