// PERFECT 50 WITHIN script.js - MODULO MAGIC! ✨
const loveResults = [
    "Perfect Soulmates ✨ Forever together in every lifetime!",
    "Eternal Love 💖 Your bond will last through stars and time!",
    "Magical Destiny 🌟 Written in the stars, unbreakable love!",
    "True Love Found 💕 Hearts perfectly matched for eternity!",
    "Fairy Tale Romance 🧚‍♀️ Your story is pure magic!",
    "Destined Lovers 🌹 Love that conquers all worlds!",
    "Star-Crossed Sweethearts ⭐ Perfect cosmic connection!",
    "Heavenly Match 😇 Angels approve this divine love!",
    "Enchanted Hearts 💜 Magic flows through your love!",
    "Forever & Always ♾️ Timeless love beyond imagination!",
    "Cosmic Soulmates 🌌 Universe created you for each other!",
    "Golden Destiny 🏆 Pure gold love that shines forever!",
    "Rainbow Romance 🌈 Every color of love belongs to you!",
    "Diamond Love 💎 Rarest and most precious connection!",
    "Moonlit Magic 🌙 Your love glows under every moon!",
    "Sunshine Sweethearts ☀️ Brightening each other's worlds!",
    "Crystal Clear Love 🔮 Future sparkles with happiness!",
    "Butterfly Kisses 🦋 Gentle love that transforms lives!",
    "Ocean Deep Bond 🌊 Love deeper than the deepest seas!",
    "Firework Romance 🎆 Explosive passion that never fades!",
    "Garden of Love 🌺 Blossoming forever in paradise!",
    "Stardust Sweethearts 🌠 Made from the same magic dust!",
    "Harmony Hearts 🎵 Perfect symphony of love!",
    "Wizard Love 🧙‍♂️ Magical spells of eternal devotion!",
    "Phoenix Passion 🔥 Rising stronger with every challenge!",
    "Aurora Romance 🌌 Dancing lights of perfect love!",
    "Treasure Lovers 💰 Priceless gems found in each other!",
    "Whispering Winds 💨 Love carried on magical breezes!",
    "Enchanted Forest 🏞️ Love grows wild and free!",
    "Celestial Connection ☁️ Heavenly bond from above!",
    "Mystic Match ✨ Ancient magic brought you together!",
    "Velvet Love 🖤 Soft, smooth, and endlessly romantic!",
    "Sapphire Souls 💙 Deep blue love that never ends!",
    "Emerald Embrace 💚 Growing richer every day!",
    "Ruby Romance ❤️ Passionate fire that burns eternal!",
    "Pearl Perfection 🪶 Pure and flawless love story!",
    "Amethyst Affection 🟣 Mystical purple passion!",
    "Topaz Tenderness 🟡 Warm golden love forever!",
    "Opal Oasis 🌊 Shimmering sanctuary of love!",
    "Garnet Glow ❤️ Deep red devotion unbreakable!",
    "Turquoise Treasure 🟢 Rare blue-green paradise!",
    "Quartz Quest 💎 Journey to perfect love complete!",
    "Jade Journey 🟢 Eternal path walked together!",
    "Lapis Love 🔵 Deep wisdom in your union!",
    "Moonstone Magic 🌙 Lunar blessings on your love!",
    "Sunstone Sparkle ☀️ Radiant future together!",
    "Rose Quartz Romance 🌹 Gentle healing love eternal!",
    "Citrine Sunshine 🟡 Bright future full of joy!",
    "Fluorite Fantasy 🟣 Magical multi-color love!",
    "Labradorite Luck 🌈 Destiny smiled on your love!"
];

document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('sparkles');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    function createSparkle() {
        const sparkle = {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speed: Math.random() * 0.5 + 0.1,
            opacity: Math.random() * 0.5 + 0.2,
            color: `hsl(${Math.random() * 60 + 300}, 100%, 70%)`
        };
        
        function animate() {
            sparkle.y -= sparkle.speed;
            sparkle.opacity -= 0.01;
            if (sparkle.opacity > 0) {
                ctx.save();
                ctx.globalAlpha = sparkle.opacity;
                ctx.fillStyle = sparkle.color;
                ctx.beginPath();
                ctx.arc(sparkle.x, sparkle.y, sparkle.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
                requestAnimationFrame(animate);
            }
        }
        animate();
    }

    setInterval(createSparkle, 200);

    const calculateBtn = document.getElementById('calculateBtn');
    const playAgainBtn = document.getElementById('playAgainBtn');
    const resultDiv = document.getElementById('result');
    const name1Input = document.getElementById('name1');
    const name2Input = document.getElementById('name2');
    const resultTitle = document.getElementById('resultTitle');
    const resultText = document.getElementById('resultText');
    const displayName1 = document.getElementById('displayName1');
    const displayName2 = document.getElementById('displayName2');

    calculateBtn.addEventListener('click', calculateDestiny);
    playAgainBtn.addEventListener('click', resetGame);

    // METHOD 1: Unique letters (1-26 max)
    function getUniqueAlphabetScore(name) {
        const cleanName = name.toUpperCase().replace(/[^A-Z]/g, '');
        const uniqueLetters = new Set();
        for (let i = 0; i < cleanName.length; i++) {
            uniqueLetters.add(cleanName[i]);
        }
        return uniqueLetters.size;
    }

    // METHOD 2: Simple numerology (small numbers)
    function getSimpleNumerologyScore(name1, name2) {
        const cleanName1 = name1.toUpperCase().replace(/[^A-Z]/g, '');
        const cleanName2 = name2.toUpperCase().replace(/[^A-Z]/g, '');
        
        let score1 = 0, score2 = 0;
        
        // Simple: A=1,B=2... but reduce to single digit
        for (let char of cleanName1) {
            score1 += char.charCodeAt(0) - 64;
        }
        for (let char of cleanName2) {
            score2 += char.charCodeAt(0) - 64;
        }
        
        // Reduce to single digits (1-9)
        score1 = score1 % 9 || 9;
        score2 = score2 % 9 || 9;
        
        return score1 + score2; // Max 18
    }

    function calculateDestiny() {
        const name1 = name1Input.value.trim();
        const name2 = name2Input.value.trim();

        if (!name1 || !name2) {
            alert('இரண்டு பேரையும் டைப் பண்ணுங்க bro! 💖');
            return;
        }

        const simpleScore = getUniqueAlphabetScore(name1) + getUniqueAlphabetScore(name2); // 2-26
        const numScore = getSimpleNumerologyScore(name1, name2); // 2-18
        
        // TOTAL always within 50! (Max 44)
        const finalDestinyScore = (simpleScore + numScore) % 50 || 50;
        
        const resultIndex = finalDestinyScore; // Perfect 1-50!
        
        displayName1.textContent = name1;
        displayName2.textContent = name2;
        
        resultTitle.textContent = `✨ Destiny Magic: ${finalDestinyScore}/50 ✨`;
        resultText.innerHTML = `
            🎯 <strong>Unique Letters:</strong> ${simpleScore}<br>
            🔮 <strong>Numerology:</strong> ${numScore}<br>
            💖 <strong>FINAL DESTINY:</strong> ${finalDestinyScore}<br><br>
            ${loveResults[resultIndex - 1]}
        `;
        
        document.querySelector('.input-group').style.display = 'none';
        resultDiv.classList.remove('hidden');
        
        for (let i = 0; i < 50; i++) {
            setTimeout(createSparkle, i * 30);
        }
    }

    function resetGame() {
        resultDiv.classList.add('hidden');
        document.querySelector('.input-group').style.display = 'flex';
        name1Input.value = '';
        name2Input.value = '';
        name1Input.focus();
    }

    name1Input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') name2Input.focus();
    });
    
    name2Input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') calculateDestiny();
    });

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
});
