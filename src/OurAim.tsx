```css
/* =================================
   PRITHVAYANA - PREMIUM ANIMATIONS
================================= */

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Homepage entrance */
@keyframes prithvayanaEntrance {
  from {
    opacity: 0;
    transform: translateY(25px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.home-entrance {
  animation: prithvayanaEntrance 0.9s ease-out both;
}

/* Scroll reveal */
.reveal,
.reveal-up {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.reveal.visible,
.reveal-up.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Product image zoom */
.product-image,
.product-card img {
  transition: transform 0.6s ease;
}

.product-card:hover img {
  transform: scale(1.06);
}

/* Animated buttons */
button,
.btn-primary,
.btn-secondary,
.btn-accent {
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    background-color 0.3s ease;
}

.btn-primary:hover,
.btn-secondary:hover,
.btn-accent:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(38, 59, 45, 0.15);
}

/* Navigation animation */
nav a {
  position: relative;
  transition: color 0.3s ease;
}

nav a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -5px;
  width: 0;
  height: 2px;
  background: #D9C99A;
  transition: width 0.3s ease;
}

nav a:hover::after {
  width: 100%;
}

/* Respect reduced-motion preferences */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
