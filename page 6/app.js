/* ==========================================================================
   CYBERPULSE ARENA - GAMING HUB & BOOKING LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    const inits = [
        initNavigation,
        initBookingCalculator,
        initDefaultDate
    ];

    inits.forEach(fn => {
        try {
            fn();
        } catch (err) {
            console.error(`CyberPulse init error in ${fn.name}:`, err);
        }
    });

    /* ==========================================
       1. NAVIGATION LOGIC
       ========================================== */
    function initNavigation() {
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (navbar) {
                if (window.scrollY > 40) {
                    navbar.style.background = 'rgba(11, 14, 23, 0.98)';
                    navbar.style.boxShadow = '0 10px 30px rgba(0, 240, 255, 0.2)';
                } else {
                    navbar.style.background = 'rgba(11, 14, 23, 0.92)';
                    navbar.style.boxShadow = 'none';
                }
            }
        });
    }

    /* ==========================================
       2. BOOKING CALCULATOR & LIVE PRICING
       ========================================== */
    function initBookingCalculator() {
        const zoneSelect = document.getElementById('bookZoneSelect');
        const hoursRange = document.getElementById('hoursRange');
        const durationText = document.getElementById('durationText');
        const totalPriceText = document.getElementById('totalPriceText');

        if (hoursRange && durationText && zoneSelect && totalPriceText) {
            
            function updatePrice() {
                const rate = parseInt(zoneSelect.value, 10);
                const hours = parseInt(hoursRange.value, 10);
                const total = rate * hours;

                durationText.textContent = `${hours} ${hours === 1 ? 'Hour' : 'Hours'}`;
                totalPriceText.textContent = `${total} ₾`;
            }

            hoursRange.addEventListener('input', updatePrice);
            zoneSelect.addEventListener('change', updatePrice);

            updatePrice();
        }
    }

    /* ==========================================
       3. DEFAULT DATE INITIALIZER
       ========================================== */
    selectZoneInBooking(new URLSearchParams(location.search).get('zone'));
    function initDefaultDate() {
        const dateInput = document.getElementById('bookDateInput');
        if (dateInput) {
            const today = new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Tbilisi'});
            dateInput.value = today;
            dateInput.min = today;
        }
    }

});

/* ==========================================
   GLOBAL BOOKING FUNCTIONS
   ========================================== */
function selectZoneInBooking(zoneKey) {
    const zoneSelect = document.getElementById('bookZoneSelect');
    if (zoneSelect) {
        if (zoneKey === 'basic') zoneSelect.value = '3';
        if (zoneKey === 'premium') zoneSelect.value = '5';
        if (zoneKey === 'pro') zoneSelect.value = '8';
        if (zoneKey === 'ultra') zoneSelect.value = '12';

        zoneSelect.dispatchEvent(new Event('change'));
    }
}

function submitBooking() {
    const zoneSelect = document.getElementById('bookZoneSelect');
    const hoursRange = document.getElementById('hoursRange');
    const dateInput = document.getElementById('bookDateInput');
    const gameSelect = document.getElementById('bookGameSelect');
    const timeSelect = document.getElementById('bookTimeSelect');

    const rate = parseInt(zoneSelect.value, 10);
    const hours = parseInt(hoursRange.value, 10);
    const total = rate * hours;
    const game = gameSelect.value;
    const date = dateInput.value || 'Today';
    const time = timeSelect.value;

    let zoneName = "PRO ARENA";
    if (rate === 3) zoneName = "BASIC ZONE";
    if (rate === 5) zoneName = "PREMIUM ZONE";
    if (rate === 8) zoneName = "PRO ARENA";
    if (rate === 12) zoneName = "ULTRA VIP POD";

    const summary=document.getElementById('booking-summary');
    summary.textContent = `${document.querySelector("#bookingForm").dataset.seat} · ${zoneName} · ${game} · ${date} at ${time} · ${hours} h · ${total} ₾. Demo only. No reservation made.`;
    summary.scrollIntoView({block:'nearest'});
}

const floorPlan=document.querySelector('.rig-layout');
if(floorPlan){
    const zone=document.querySelector('#bookZoneSelect');
    const label=document.querySelector('#seat-label');
    const form=document.querySelector('#bookingForm');
    const rows=['A','B','C','D'];
    function selectSeat(seat){
        for(const button of floorPlan.children)button.setAttribute('aria-pressed',String(button===seat));
        form.dataset.seat=seat.textContent;
        label.textContent=seat.textContent+' · '+zone.selectedOptions[0].textContent;
    }
    rows.forEach((row,i)=>{
        for(let number=1;number<=4;number++){
            const btn=document.createElement('button');
            btn.type='button';
            btn.textContent=row+number;
            btn.disabled=['A2','B4','C3','D1'].includes(btn.textContent);
            btn.setAttribute('aria-label',btn.textContent+' · '+zone.options[i].text);
            btn.onclick=()=>{
                zone.selectedIndex=i;
                zone.dispatchEvent(new Event('change'));
                selectSeat(btn);
            };
            floorPlan.append(btn);
        }
    });
    function syncSeat(){
        const available=[...floorPlan.children].find(btn=>!btn.disabled&&btn.textContent.startsWith(rows[zone.selectedIndex]));
        if(available)selectSeat(available);
    }
    zone.addEventListener('change',syncSeat);
    form.addEventListener('input',()=>document.querySelector('#booking-summary').textContent='');
    form.addEventListener('change',()=>document.querySelector('#booking-summary').textContent='');
    syncSeat();
}
