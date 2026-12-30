$(function () {
  function updateTheme(dark) {
    $('html').attr('data-theme', dark ? 'dark' : 'light');
    $('#theme-icon').text(dark ? '☀' : '☾');
    $('#theme-label').text(dark ? 'Light' : 'Dark');
    $('#theme').attr('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch (e) {}
  }
  let dark = false;
  try { dark = localStorage.getItem('portfolio-theme') === 'dark'; } catch (e) {}
  updateTheme(dark);
  $('#theme').on('click', function () {
    updateTheme($('html').attr('data-theme') !== 'dark');
  });
  $('#menu').on('click', function () {
    const open = $('#nav-links').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', String(open));
  });
  $('.filter').on('click', function () {
    const group = $(this).data('filter');
    $('.filter').removeClass('active').attr('aria-pressed', 'false');
    $(this).addClass('active').attr('aria-pressed', 'true');
    $('.skill').each(function () {
      $(this).toggle(group === 'All' || $(this).data('group') === group);
    });
    $('#skill-count').text('Showing ' + $('.skill:visible').length + ' skills');
  });
  $('.print').on('click', function () { window.print(); });
  const today = new Date();
  $('#year').text(today.getFullYear());
  $('#date').text(today.toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric'
  }));
});
