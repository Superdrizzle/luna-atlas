/* Luna Atlas — approximate traverse routes (lat, lng) from published NASA maps. */
(function () {
  window.ROVER_ROUTES = {
    apollo15: { color: '#35d3e8', label: 'Apollo 15 LRV route · ~28 km', points: [
      [26.132,3.634],[26.145,3.620],[26.160,3.605],[26.175,3.595],[26.190,3.600],
      [26.180,3.625],[26.165,3.645],[26.150,3.655],[26.138,3.648],[26.132,3.634]] },
    apollo16: { color: '#ffb054', label: 'Apollo 16 LRV route · ~27 km', points: [
      [-8.973,15.500],[-8.960,15.485],[-8.945,15.475],[-8.930,15.485],[-8.940,15.510],
      [-8.955,15.525],[-8.970,15.520],[-8.973,15.500]] },
    apollo17: { color: '#7ee787', label: 'Apollo 17 LRV route · ~36 km', points: [
      [20.190,30.772],[20.175,30.755],[20.160,30.740],[20.150,30.760],[20.165,30.785],
      [20.185,30.800],[20.205,30.795],[20.215,30.775],[20.200,30.760],[20.190,30.772]] },
    change4: { color: '#ff7eb6', label: 'Yutu-2 route · 1.6+ km', points: [
      [-45.444,177.599],[-45.450,177.590],[-45.458,177.582],[-45.466,177.575],[-45.474,177.568]] },
    chandrayaan3: { color: '#c792ff', label: 'Pragyan route · ~100 m', points: [
      [-69.373,32.319],[-69.375,32.325],[-69.377,32.332],[-69.379,32.340]] }
  };
  window.ROVER_GALLERY = {"apollo11": [{"file": "apollo11-1.jpg", "title": "Panoramas of Apollo sites ", "nasa_id": "jsc2007e045375", "dims": "3000x230"}, {"file": "apollo11-2.jpg", "title": "View of footpad of Apollo 11 Lunar Module as it rested on lunar surface", "nasa_id": "as11-40-5917", "dims": "3000x3000"}, {"file": "apollo11-3.jpg", "title": "View Apollo 11 Lunar Module as it rested on lunar surface", "nasa_id": "as11-40-5927", "dims": "3000x3000"}, {"file": "apollo11-4.jpg", "title": "Apollo 11 Command/Service modules photographed from Lunar Module in orbit", "nasa_id": "as11-37-5445", "dims": "1899x1926"}], "apollo15": [{"file": "apollo15-1.jpg", "title": "Apollo 15 Mission image - Panoramic view north of Station 1, northwest of Hadley Rille", "nasa_id": "as15-85-11425", "dims": "2952x3000"}, {"file": "apollo15-2.jpg", "title": "Astronaut James Irwin works at Lunar Roving Vehicle during Apollo 15 EVA", "nasa_id": "as15-86-11603", "dims": "3000x3000"}, {"file": "apollo15-3.jpg", "title": "Astronaut James Irwin works at Lunar Roving Vehicle during Apollo 15 EVA", "nasa_id": "as15-86-11602", "dims": "3000x3000"}, {"file": "apollo15-4.jpg", "title": "View of Hadley-Apennine area as photographed by Apollo 15", "nasa_id": "S71-44671", "dims": "2704x3000"}], "apollo17": [{"file": "apollo17-1.jpg", "title": "Apollo 17,Sta 5,Panoramic", "nasa_id": "as17-145-22162", "dims": "2990x3000"}, {"file": "apollo17-2.jpg", "title": "Astronaut Eugene Cernan inside the lunar module on lunar surface after EVA", "nasa_id": "AS17-145-22224", "dims": "3000x3000"}, {"file": "apollo17-3.jpg", "title": "View of Astronaut Eugene Cernan beside lunar roving vehicle during EVA", "nasa_id": "as17-134-20476", "dims": "3000x2934"}, {"file": "apollo17-4.jpg", "title": "Apollo 17 Mission image - Sta 6,Panoramic,LRV", "nasa_id": "AS17-140-21493", "dims": "3000x2942"}], "change4": [{"file": "change4-1.jpg", "title": "Lunar Flyby Observations \u2013 NASA astronauts Victor Glover and Christina Koch", "nasa_id": "art002e016247", "dims": "3000x2000"}, {"file": "change4-2.jpg", "title": "Lunar Flyby Observations \u2013 NASA astronauts Victor Glover and Christina Koch", "nasa_id": "art002e016195", "dims": "3000x2000"}, {"file": "change4-3.jpg", "title": "Choreographed Camera Work", "nasa_id": "art002e009293", "dims": "3000x2000"}, {"file": "change4-4.jpg", "title": "Poynting and Keeler Craters on the Lunar Far Side", "nasa_id": "art002e012702", "dims": "3000x2000"}]};
})();
