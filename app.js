document.addEventListener('DOMContentLoaded', () => {
  initThemeController();
  initVaultController();
  initYearController();
});

function initYearController() {
  const yearSpan = document.querySelector('.js-current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

function initThemeController() {
  const themeToggleBtn = document.querySelector('.js-theme-toggle');
  if (!themeToggleBtn) return;

  const sunIconSVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="js-theme-icon">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  `;

  const moonIconSVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="js-theme-icon">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  `;

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('is-dark-mode');
    themeToggleBtn.innerHTML = sunIconSVG;
  } else {
    document.body.classList.remove('is-dark-mode');
    themeToggleBtn.innerHTML = moonIconSVG;
  }

  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('is-dark-mode');
    if (isDark) {
      localStorage.setItem('theme', 'dark');
      themeToggleBtn.innerHTML = sunIconSVG;
      createToast('Dark mode activated', 'info');
    } else {
      localStorage.setItem('theme', 'light');
      themeToggleBtn.innerHTML = moonIconSVG;
      createToast('Light mode activated', 'info');
    }
  });
}

function initVaultController() {
  const ideaInput = document.querySelector('.js-idea-input');
  const addBtn = document.querySelector('.js-add-btn');
  const listContainer = document.querySelector('.js-list-container');
  const countDisplay = document.querySelector('.js-count-display');
  const emptyState = document.querySelector('.js-empty-state');

  if (!ideaInput || !addBtn || !listContainer || !countDisplay) return;

  let ideasList = [];
  
  try {
    ideasList = JSON.parse(localStorage.getItem('ideasList')) || [];
  } catch (e) {
    ideasList = [];
  }

  if (ideasList.length > 0) {
    if (emptyState) {
      emptyState.style.display = 'none';
    }
    ideasList.forEach(idea => {
      renderNewIdea(idea);
    });
    updateCountDisplay();
  }

  addBtn.addEventListener('click', processInput);

  ideaInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      processInput();
    }
  });

  function processInput() {
    const rawText = ideaInput.value;
    const cleanText = rawText.trim();

    if (cleanText === '') {
      createToast('Idea cannot be blank', 'error');
      ideaInput.classList.add('is-invalid');
      setTimeout(() => {
        ideaInput.classList.remove('is-invalid');
      }, 500);
      return;
    }

    const newIdea = {
      id: Date.now(),
      text: cleanText,
      completed: false
    };

    ideasList.push(newIdea);
    localStorage.setItem('ideasList', JSON.stringify(ideasList));

    renderNewIdea(newIdea);
    updateCountDisplay();
    
    ideaInput.value = '';
    ideaInput.focus();

    createToast('Idea stored in vault', 'success');
  }

  function renderNewIdea(idea) {
    if (emptyState && emptyState.style.display !== 'none') {
      emptyState.style.display = 'none';
    }

    const li = document.createElement('li');
    li.className = 'list-item';
    li.setAttribute('data-id', idea.id);
    if (idea.completed) {
      li.classList.add('is-completed');
    }

    const checkbox = document.createElement('div');
    checkbox.className = 'item-checkbox';
    checkbox.setAttribute('role', 'checkbox');
    checkbox.setAttribute('aria-checked', idea.completed ? 'true' : 'false');
    checkbox.setAttribute('tabindex', '0');

    const textSpan = document.createElement('span');
    textSpan.className = 'item-text';
    textSpan.textContent = idea.text;

    const itemBody = document.createElement('div');
    itemBody.className = 'item-content';
    itemBody.appendChild(checkbox);
    itemBody.appendChild(textSpan);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger js-delete-btn';
    deleteBtn.setAttribute('aria-label', `Delete idea: ${idea.text}`);
    deleteBtn.innerHTML = `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      </svg>
    `;

    li.appendChild(itemBody);
    li.appendChild(deleteBtn);

    listContainer.appendChild(li);

    itemBody.addEventListener('click', () => toggleIdeaComplete(idea.id, li, checkbox));
    
    checkbox.addEventListener('keydown', (event) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        toggleIdeaComplete(idea.id, li, checkbox);
      }
    });

    deleteBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      deleteIdea(idea.id, li);
    });
  }

  function toggleIdeaComplete(id, listItemElement, checkboxElement) {
    const index = ideasList.findIndex(item => item.id === id);
    if (index === -1) return;

    ideasList[index].completed = !ideasList[index].completed;
    const isCompleted = ideasList[index].completed;
    
    localStorage.setItem('ideasList', JSON.stringify(ideasList));

    if (isCompleted) {
      listItemElement.classList.add('is-completed');
      checkboxElement.setAttribute('aria-checked', 'true');
      createToast('Idea completed', 'success');
    } else {
      listItemElement.classList.remove('is-completed');
      checkboxElement.setAttribute('aria-checked', 'false');
      createToast('Idea reactivated', 'info');
    }

    updateCountDisplay();
  }

  function deleteIdea(id, listItemElement) {
    listItemElement.style.opacity = '0';
    listItemElement.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
      ideasList = ideasList.filter(item => item.id !== id);
      localStorage.setItem('ideasList', JSON.stringify(ideasList));
      
      listItemElement.remove();
      updateCountDisplay();

      if (ideasList.length === 0 && emptyState) {
        emptyState.style.display = 'flex';
      }

      createToast('Idea deleted from vault', 'info');
    }, 200);
  }

  function updateCountDisplay() {
    const totalCount = ideasList.length;
    const completedCount = ideasList.filter(item => item.completed).length;
    
    let statsString = '';

    if (totalCount === 0) {
      statsString = '0 ideas';
    } else if (totalCount === 1) {
      statsString = completedCount === 1 ? '1 idea (1 done)' : '1 idea';
    } else {
      statsString = completedCount > 0 
        ? `${totalCount} ideas (${completedCount} done)` 
        : `${totalCount} ideas`;
    }

    countDisplay.textContent = statsString;
  }
}

function createToast(message, type = 'success') {
  const container = document.querySelector('.js-toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';

  let iconSVG = '';
  if (type === 'success') {
    iconSVG = `
      <svg class="toast-icon toast-icon-success" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    `;
  } else if (type === 'error') {
    iconSVG = `
      <svg class="toast-icon toast-icon-danger" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="fill: var(--color-danger)">
        <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/>
      </svg>
    `;
  } else {
    iconSVG = `
      <svg class="toast-icon toast-icon-info" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>
    `;
  }

  const messageSpan = document.createElement('span');
  messageSpan.textContent = message;

  toast.innerHTML = iconSVG;
  toast.appendChild(messageSpan);
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2500);
}
