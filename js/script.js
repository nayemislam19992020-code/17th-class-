
const menu = document.querySelector('.nav-menu');
const openBtn = document.querySelector('#open-menu-btn');
const closeBtn = document.querySelector('#close-menu-btn');

openBtn.addEventListener('click', () => {
  menu.style.display = 'flex';
  openBtn.style.display = 'none';
  closeBtn.style.display = 'inline-block';
});

closeBtn.addEventListener('click', () => {
  menu.style.display = 'none';
  closeBtn.style.display = 'none';
  openBtn.style.display = 'inline-block';
});

//nave color change on scrol

window.addEventListener('scroll', () => {
  document.querySelector('nav').classList.
  toggle('window-scroll', window.scrollY>100);
});

<script>
const service = document.querySelector('.service-dropdown');
const link = service.querySelector('.dropdown-toggle');

link.addEventListener('click', function(e){
  e.preventDefault();
  service.classList.toggle('active');
});
</script>

const selectedLang = document.getElementById("selectedLang");
const langOptions = document.querySelectorAll(".lang-menu ul li a");

/* default flag (English) */
selectedLang.style.setProperty(
  "--flag",
  "url(https://flagcdn.com/w20/us.png)"
);

langOptions.forEach(option => {
  option.addEventListener("click", function(e){
    e.preventDefault();

    const langText = this.dataset.lang;
    const flagCode = this.dataset.flag;

    /* change text */
    selectedLang.textContent = langText;

    /* change flag */
    selectedLang.style.setProperty(
      "--flag",
      `url(https://flagcdn.com/w20/${flagCode}.png)`
    );
  });
});

this.closest(".lang-menu").classList.remove("open");

</script>
