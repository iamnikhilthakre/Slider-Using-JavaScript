const slider = [
  "https://images.unsplash.com/photo-1724391114112-c83ad59f1d5f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym13JTIwbTUlMjB3YWxscGFwZXJ8ZW58MHx8MHx8fDA%3D",
  "https://i.pinimg.com/originals/65/3a/b9/653ab9dd1ef121f163c484d03322f1a9.jpg",
  "https://4kwallpapers.com/images/wallpapers/rolls-royce-phantom-series-ii-black-cars-black-background-3840x2160-8124.jpg",
  "https://images.unsplash.com/photo-1656420731047-3eb41c9d1dee?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cm95YWwlMjBlbmZpZWxkJTIwY29udGluZW50YWwlMjBndHxlbnwwfHwwfHx8MA%3D%3D"
];

let index = 0;

function showslider() {
  let image = document.getElementById("sliderImg");
  image.src = slider[index];
}

function next() {
  index++;
  if (index > slider.length - 1) {
    index = 0;
  }
  showslider();
}

function prev() {
  index--;
  if (index < 0) {
    index = slider.length - 1;
  }
  showslider();
}

showslider();
