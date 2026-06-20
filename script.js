// Sidebar Controller Code
const sidebar = document.getElementById('categorySidebar');
const overlay = document.getElementById('sidebarOverlay');
const trigger = document.getElementById('sidebarToggle');
const closeBtn = document.getElementById('closeSidebar');

function toggleSidebar() {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
}

trigger.addEventListener('click', toggleSidebar);
closeBtn.addEventListener('click', toggleSidebar);
overlay.addEventListener('click', toggleSidebar);

// Modal Panel Controls
function openDishModal(name, price, imgSrc, description) {
    document.getElementById('modalName').innerText = name;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('modalImg').style.backgroundImage = `url('${imgSrc}')`;
    document.getElementById('modalDesc').innerText = description;
    
    document.getElementById('dishModal').classList.add('open');
}

function closeDishModal() {
    document.getElementById('dishModal').classList.remove('open');
}

window.onclick = function(event) {
    const targetModal = document.getElementById('dishModal');
    if (event.target == targetModal) {
        targetModal.classList.remove('open');
    }
}