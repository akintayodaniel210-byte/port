// script.js

// 1. Navbar active link highlight
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
    if(link.href === window.location.href){
        link.classList.add('active');
    }
});

// 2. Contact form validation
const form = document.querySelector('form');
if(form){
    form.addEventListener('submit', e => {
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();
        if(!name || !email || !message){
            alert('Please fill out all fields!');
            e.preventDefault();
        }
    }); 
}

// 3. Gallery lightbox
const modal = document.createElement('div');
modal.id = 'modal';
modal.style.display = 'none';
modal.style.position = 'fixed';
modal.style.top = '0';
modal.style.left = '0';
modal.style.width = '100%';
modal.style.height = '100%';
modal.style.background = 'rgba(0,0,0,0.8)';
modal.style.zIndex = '1000';
modal.innerHTML = '<span class="close" style="position:absolute;top:20px;right:35px;color:#fff;font-size:40px;cursor:pointer;">&times;</span><img id="modal-img" style="margin:auto;display:block;max-width:80%;max-height:80%;"><div id="caption" style="color:#fff;text-align:center;margin-top:10px;"></div>';
document.body.appendChild(modal);

const modalImg = document.getElementById('modal-img');
const captionText = document.getElementById('caption');
const closeBtn = modal.querySelector('.close');

if(document.querySelectorAll('.gallery img').length > 0){
    document.querySelectorAll('.gallery img').forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            modal.style.display = 'block';
            modalImg.src = img.src;
            captionText.textContent = img.alt;
        });
    });
}

closeBtn.onclick = (yes) => { modal.style.display = 'none'; };
