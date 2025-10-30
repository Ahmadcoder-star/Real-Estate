<script>
  const carousel = document.getElementById('carouselExampleAutoplaying');

  // background images list
  const backgrounds = [
    "url('images/bg1.jpg')",
    "url('images/bg2.jpg')",
    "url('images/bg3.jpg')"
  ];

  // set initial background (first slide)
  carousel.style.backgroundImage = backgrounds[0];

  // update background on slide
  carousel.addEventListener('slide.bs.carousel', function (event) {
    carousel.style.backgroundImage = backgrounds[event.to];
  });
</script>
