// Membuat peta
const map = L.map('map').setView([-6.990, 110.420], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {

    attribution: '&copy; OpenStreetMap'

}).addTo(map);


lokasiSPBU.forEach(function(data){

    let skor = (data.akses + data.laluLintas) / 2;

    let warna;

    if(skor >= 9){

        warna = "green";

    }else if(skor >= 7){

        warna = "orange";

    }else{

        warna = "red";
    }

    L.circleMarker([data.lat, data.lng], {

        radius: 10,
        color: warna,
        fillColor: warna,
        fillOpacity: 0.8

    })

    .addTo(map)

    .bindPopup(`

        <b>${data.nama}</b><br>

        Aksesibilitas : ${data.akses}<br>

        Lalu Lintas : ${data.laluLintas}<br>

        Skor Strategis : ${skor}

    `);

});