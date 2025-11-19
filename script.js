console.log("World Clock App Initialized");

const timezones = [
    { name: 'キリスィマスィ島', region: 'キリバス', zone: 'Pacific/Kiritimati', offset: '+14:00' },
    { name: 'チャタム諸島', region: 'ニュージーランド', zone: 'Pacific/Chatham', offset: '+12:45' },
    { name: 'オークランド', region: 'ニュージーランド', zone: 'Pacific/Auckland', offset: '+12:00' },
    { name: 'ヌメア', region: 'ニューカレドニア', zone: 'Pacific/Noumea', offset: '+11:00' },
    { name: 'シドニー', region: 'オーストラリア', zone: 'Australia/Sydney', offset: '+10:00' },
    { name: '東京', region: '日本', zone: 'Asia/Tokyo', offset: '+09:00' },
    { name: '上海', region: '中国', zone: 'Asia/Shanghai', offset: '+08:00' },
    { name: 'バンコク', region: 'タイ', zone: 'Asia/Bangkok', offset: '+07:00' },
    { name: 'ダッカ', region: 'バングラデシュ', zone: 'Asia/Dhaka', offset: '+06:00' },
    { name: 'カラチ', region: 'パキスタン', zone: 'Asia/Karachi', offset: '+05:00' },
    { name: 'ドバイ', region: 'アラブ首長国連邦', zone: 'Asia/Dubai', offset: '+04:00' },
    { name: 'モスクワ', region: 'ロシア', zone: 'Europe/Moscow', offset: '+03:00' },
    { name: 'カイロ', region: 'エジプト', zone: 'Africa/Cairo', offset: '+02:00' },
    { name: 'パリ', region: 'フランス', zone: 'Europe/Paris', offset: '+01:00' },
    { name: 'ロンドン', region: 'イギリス', zone: 'Europe/London', offset: '+00:00' },
    { name: 'プライア', region: 'カーボベルデ', zone: 'Atlantic/Cape_Verde', offset: '-01:00' },
    { name: 'フェルナンド・デ・ノローニャ', region: 'ブラジル', zone: 'America/Noronha', offset: '-02:00' },
    { name: 'サンパウロ', region: 'ブラジル', zone: 'America/Sao_Paulo', offset: '-03:00' },
    { name: 'ニューヨーク', region: 'アメリカ', zone: 'America/New_York', offset: '-05:00' },
    { name: 'シカゴ', region: 'アメリカ', zone: 'America/Chicago', offset: '-06:00' },
    { name: 'デンバー', region: 'アメリカ', zone: 'America/Denver', offset: '-07:00' },
    { name: 'ロサンゼルス', region: 'アメリカ', zone: 'America/Los_Angeles', offset: '-08:00' },
    { name: 'アンカレッジ', region: 'アメリカ', zone: 'America/Anchorage', offset: '-09:00' },
    { name: 'ホノルル', region: 'アメリカ', zone: 'Pacific/Honolulu', offset: '-10:00' },
    { name: 'ミッドウェー環礁', region: 'アメリカ領小離島', zone: 'Pacific/Midway', offset: '-11:00' }
];

function updateClocks() {
    const grid = document.getElementById('clock-grid');
    if (!grid) return;

    // If grid is empty, create cards
    if (grid.children.length === 0) {
        timezones.forEach((tz, index) => {
            const card = document.createElement('div');
            card.className = 'clock-card';
            card.id = `clock-${index}`;

            const title = document.createElement('h2');
            title.textContent = tz.name;

            const timeDiv = document.createElement('div');
            timeDiv.className = 'time';

            const dateDiv = document.createElement('div');
            dateDiv.className = 'date';

            const offsetDiv = document.createElement('div');
            offsetDiv.className = 'offset';
            offsetDiv.textContent = `UTC ${tz.offset}`;

            card.appendChild(title);
            card.appendChild(timeDiv);
            card.appendChild(dateDiv);
            card.appendChild(offsetDiv);
            grid.appendChild(card);
        });
    }

    // Update time
    const now = new Date();
    timezones.forEach((tz, index) => {
        const card = document.getElementById(`clock-${index}`);
        if (card) {
            const timeDiv = card.querySelector('.time');
            const dateDiv = card.querySelector('.date');

            const optionsTime = {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
                timeZone: tz.zone
            };
            const optionsDate = {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                timeZone: tz.zone
            };

            try {
                const timeString = new Intl.DateTimeFormat('ja-JP', optionsTime).format(now);
                const dateString = new Intl.DateTimeFormat('ja-JP', optionsDate).format(now);

                timeDiv.textContent = timeString;
                dateDiv.textContent = dateString;
            } catch (e) {
                console.error(`Error formatting time for ${tz.name}:`, e);
                timeDiv.textContent = "Error";
            }
        }
    });
}

function init() {
    updateClocks();
    setInterval(updateClocks, 1000);
}

document.addEventListener('DOMContentLoaded', init);
