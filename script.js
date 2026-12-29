const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.navigation');

menuButton.addEventListener('click', () => {
  const opened = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.querySelector('span').textContent = opened ? '－' : '＋';
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.querySelector('span').textContent = '＋';
  });
});


const gmailAddress = "vortex.esportsofficial.team@gmail.com";

const subject = "VORTEX 加入面接応募";

const body = `
【VORTEX 加入面接応募】

■ 名前(本名 利用はされません)： 

■ 年齢： 

■ 希望部門（競技選手・クリエイター・その他）： 

■ Fortnite ID： 

■ 現在のランク(競技希望のみ)： 

■ 大会出場経験・実績(競技希望のみ)： 

■ 週の活動可能日数： 

■ Discord ID： 

■ 自己PR・志望動機(競技,クリエイター希望のみ)： 

■ その他・質問： 

■ 折り返し用メールアドレス： 
`;

document.getElementById("gmail-contact").addEventListener("click", function(event) {
  event.preventDefault();

  const url = "https://mail.google.com/mail/u/0/?view=cm&fs=1"
    + "&to=" + encodeURIComponent(gmailAddress)
    + "&su=" + encodeURIComponent(subject)
    + "&body=" + encodeURIComponent(body);

  window.open(url, "_blank");

  const gmailURL =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" +
    encodeURIComponent(gmailAddress);

  window.open(gmailURL, "_blank", "noopener,noreferrer");
});

