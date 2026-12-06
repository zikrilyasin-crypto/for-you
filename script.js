// Daftar isi balon obrolan (Bisa kamu ubah teksnya sesuai keinginan!)
const pesanObrolan = [
    "Halo! Gimana kabarmu hari ini di sana? Semoga selalu baik-baik aja ya 🌷",
    "Walaupun kita lagi jauh, aku cuma mau bilang makasih udah selalu jadi orang yang baik banget ✨",
    "Jangan lupa makan teratur dan istirahat yang cukup kalau lagi capek 🍓",
    "Semangat terus jalani hari-harinya ya! Aku selalu dukung kamu dari sini 💌"
];

let indexPesan = 0;

const screenIntro = document.getElementById('screen-intro');
const screenLetter = document.getElementById('screen-letter');
const screenEnding = document.getElementById('screen-ending');

const btnBuka = document.getElementById('btn-buka');
const btnNext = document.getElementById('btn-next');
const btnUlang = document.getElementById('btn-ulang');
const chatBox = document.getElementById('chat-box');

// Fungsi memunculkan hujan emote
function luncurkanEmote(jumlah = 12) {
    const daftarEmote = ['💌', '🎀', '🌷', '💖', '🌸', '🍓', '✨'];
    const container = document.getElementById('emoji-container');

    for (let i = 0; i < jumlah; i++) {
        setTimeout(() => {
            const emote = document.createElement('div');
            emote.classList.add('floating-emoji');
            emote.innerText = daftarEmote[Math.floor(Math.random() * daftarEmote.length)];
            emote.style.left = Math.random() * 95 + 'vw';
            emote.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
            container.appendChild(emote);

            setTimeout(() => emote.remove(), 3500);
        }, i * 120);
    }
}

// Fungsi menambah balon obrolan satu per satu
function tambahBalonObrolan() {
    if (indexPesan < pesanObrolan.length) {
        const bubble = document.createElement('div');
        bubble.classList.add('chat-bubble');
        bubble.innerText = pesanObrolan[indexPesan];
        chatBox.appendChild(bubble);
        chatBox.scrollTop = chatBox.scrollHeight;

        luncurkanEmote(6);
        indexPesan++;

        if (indexPesan === pesanObrolan.length) {
            btnNext.innerText = "Lihat Penutup 🎀";
        }
    } else {
        // Pindah ke halaman terakhiran (kotak kotak merah)
        screenLetter.classList.add('hidden');
        screenEnding.classList.remove('hidden');
        document.body.classList.remove('bg-awal');
        document.body.classList.add('bg-akhir');
        luncurkanEmote(20);
    }
}

// Event Klik Tombol
btnBuka.addEventListener('click', () => {
    screenIntro.classList.add('hidden');
    screenLetter.classList.remove('hidden');
    tambahBalonObrolan(); // Langsung munculkan chat pertama
});

btnNext.addEventListener('click', tambahBalonObrolan);

btnUlang.addEventListener('click', () => {
    indexPesan = 0;
    chatBox.innerHTML = '';
    btnNext.innerText = "Lanjut Baca 💬";
    
    screenEnding.classList.add('hidden');
    screenIntro.classList.remove('hidden');
    document.body.classList.remove('bg-akhir');
    document.body.classList.add('bg-awal');
});