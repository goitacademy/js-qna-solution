const actionsEl = document.querySelector('.js-actions');

actionsEl.addEventListener('click', event => {
  if (event.target.nodeName !== 'BUTTON') return;

  const action = event.target.getAttribute('data-action');
  // Або
  // const action = event.target.dataset.action;

  console.log(action);
});
