document.addEventListener('DOMContentLoaded', function() {
  const shareBtn = document.querySelector('.share-btn');
  const tooltip = document.getElementById('shareTooltip');

  shareBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    tooltip.style.display = tooltip.style.display === 'flex' ? 'none' : 'flex';
  });

  document.addEventListener('click', function(e) {
    if (tooltip.style.display === 'flex') {
      tooltip.style.display = 'none';
    }
  });
});