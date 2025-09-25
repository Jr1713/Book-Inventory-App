// Cycle status on click
document.querySelectorAll('span.status').forEach(statusSpan => {
  statusSpan.addEventListener('click', () => {
    const tr = statusSpan.closest('tr');
    let newClass;
    let newText;
    switch(tr.className) {
      case 'read':
        newClass = 'in-progress';
        newText = 'In Progress';
        break;
      case 'in-progress':
        newClass = 'to-read';
        newText = 'To Read';
        break;
      case 'to-read':
        newClass = 'read';
        newText = 'Read';
        break;
    }
    tr.className = newClass;
    statusSpan.textContent = newText;
  });
});

// Click on stars to set rating
document.querySelectorAll('span.rate').forEach(rateSpan => {
  const stars = rateSpan.querySelectorAll('span');
  stars.forEach((star, index) => {
    star.addEventListener('click', () => {
      const classes = ['one', 'two', 'three'];
      rateSpan.classList.remove('one', 'two', 'three');
      rateSpan.classList.add(classes[index]);
    });
  });
});
