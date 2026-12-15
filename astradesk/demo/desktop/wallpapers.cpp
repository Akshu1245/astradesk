// Render one original wallpaper as RGB24 on stdout. See README for the encoder.
// The palette index selects Tidal, Orbit, Eclipse or Daybreak in that order.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
using namespace std;
using F = double;
struct C {
  F r, g, b;
  C operator*(F f) const { return {r * f, g * f, b * f}; }
  C operator+(C a) const { return {r + a.r, g + a.g, b + a.b}; }
};
C mix(C a, C b, F t) {
  t = clamp(t, 0., 1.);
  return a * (1. - t) + b * t;
}
F blend(F a, F b, F t) { return a + (b - a) * t; }
F sq(F x) { return x * x; }
F soft(F x) {
  x = clamp(x, 0., 1.);
  return x * x * (3 - 2 * x);
}
F rn(int i, int j = 0) {
  uint32_t s = unsigned(i) * 0xd168aaad + unsigned(j) * 0xa39214fd;
  s = (s ^ s >> 16) * 0x7feb352du;
  s = (s ^ s >> 15) * 0x846ca68bu;
  return (s ^ s >> 16) * 2.3283064365386963e-10;
}
F noise(F x, F y) {
  int i = floor(x), j = floor(y);
  F u = soft(x - i), v = soft(y - j);
  return blend(blend(rn(i, j), rn(i + 1, j), u),
               blend(rn(i, j + 1), rn(i + 1, j + 1), u), v);
}
F fb(F x, F y, int n) {
  F f = 0, d = .54;
  for (int i = 0; i < n; i++) {
    f += d * noise(x, y);
    F z = x * 1.77 + y * 1.11 + 9.42;
    y = -x * 1.11 + y * 1.77;
    x = z;
    d *= .49;
  }
  return f;
}
int v;
F h = .777;
C sky(F x, F y) {
  bool r = v == 1, ice = v == 0;
  F xx = x + (r     ? -.04
              : ice ? .14
                    : -.02),
    yy = y - (r     ? .393
              : ice ? .441
                    : .485);
  F l = xx * xx + yy * yy, dist = sqrt(l);
  F halo = exp(-4 * l), air = exp(-abs(h - y) * 6.5);
  C top = ice ? C{3, 5, 23} : r ? C{5, 10, 31} : C{47, 12, 48};
  C mid = ice ? C{14, 72, 118} : r ? C{66, 40, 103} : C{168, 34, 54};
  C band = ice ? C{108, 244, 246} : r ? C{255, 94, 111} : C{255, 111, 34};
  C low = ice ? C{245, 237, 224} : r ? C{255, 203, 140} : C{255, 214, 94};
  F haze = fb(x * 3, y * 4 + v * 50, 6);
  C c = mix(top, mid, -.09 + y * .9 + .415 * halo + .22 * haze);
  c = mix(c, band, air * .78 + .28 * halo + .24 * haze * haze);
  c = mix(c, low, air * (.26 + .79 * exp(-4 * abs(xx))));
  F w = fb(2.3 * x, y * 2 - 3, 4), sw = y + xx * (v == 1 ? .33 : -.7) + w * .2;
  F galaxy = exp(-sq((sw - .395) / .147)) * pow(max(0., haze - .19), 2);
  c = c + (ice ? C{74, 165, 255}
           : r ? C{90, 137, 245}
               : C{240, 120, 100}) *
              (galaxy * 1.3);
  for (int i = 0; i < 3; i++) {
    F scale = i == 0 ? 85 : i == 1 ? 31 : 9;
    F sx = x * scale, sy = y * scale;
    int a = floor(sx), b = floor(sy);
    F br = rn(a + 2, b + 609 + i);
    if (br < .785)
      continue;
    F u = sx - a - rn(a, b + 89), q = sy - b - rn(a + 78, b);
    F k = scale * (.00029 + br * br * .00024) *
          (i == 2   ? 2.25
           : i == 1 ? 1.2
                    : .69);
    F d = (u * u + q * q) / (k * k);
    F f = exp(-d) + .1 * exp(-d * .055);
    if (i == 2 && br > .93)
      f += .29 * exp(-(abs(u) + abs(q)) / (k * 2.5)) *
           (exp(-abs(u) / k) + exp(-abs(q) / k));
    c = c + C{229, 235, 255} * (f * pow(br, 9) * 1.8 * soft(1.16 - y * 1.6));
  }
  F R = r ? .272 : ice ? .34 : .221;
  F d = dist / R;
  F a = (r ? .39 : ice ? -.39 : 0.), s = sin(a), b = cos(a);
  F u = (xx * b - yy * s) / R, t = (xx * s + yy * b) / R;
  C gl = r ? C{254, 104, 45} : ice ? C{94, 199, 255} : C{255, 174, 48};
  c = c + gl * (.28 * exp(-abs(d - 1) * 9) + .65 * exp(-abs(d - 1) * 115));
  if (d < 1.0) {
    F z = sqrt(1 - d * d);
    if (v != 2) {
      F lat = t + z * .19;
      F wind = fb(5 * u, 11 * lat + 7, 5);
      F k = lat + .025 * wind + .008 * sin(u * 6 + wind * 6);
      F stripe = .54 + .13 * sin(27 * k) + .13 * sin(51 * k) +
                 .29 * (noise(44 * k, 1) - .5) +
                 .09 * (noise(540 * k, 2) - .5) + .1 * wind;
      F light = clamp((r ? (.59 * u - .74 * t - .36 * z)
                         : (-.602 * u - .71 * t - .505 * z)) +
                          .045,
                      0., 1.);
      C rock = r ? mix(C{201, 70, 56}, C{255, 213, 140}, stripe)
                 : mix(C{5, 91, 140}, C{192, 249, 255}, wind);
      F shift = pow(light, .38);
      C shadow = r ? C{14, 11, 46} : C{2, 8, 28};
      c = mix(shadow, rock, shift) + (r ? C{85, 16, 46} : C{0, 50, 110}) *
                                         (pow(max(0., t), 3) + .20 * wind);
      c = c + gl * (.46 * pow(d, 9) + .91 * pow(d, 67)) * (shift + .14);
      c = c + C{255, 230, 180} * (pow(d, 28) * pow(light, 3.) * .8);
      if (ice)
        c = c +
            C{105, 202, 255} * (pow(d, 5) * max(0., -.51 * u - .92 * t) * .6);
    } else
      c = C{43, 12, 37} + C{119, 14, 17} * (1. + t) * .25 +
          C{251, 60, 3} * pow(d, 26.);
    c = mix(c, low, air * air * .68);
  }
  if (r && (t > 0 || d > 1.)) {
    F rad = sqrt(u * u + sq(t / .207));
    F shade = soft((rad - 1.135) * 8) * soft((3.03 - rad) * 4);
    if (shade > 0) {
      F stripes = .62 + .24 * noise(rad * 169, 6) + .13 * sin(rad * 583) +
                  .075 * sin(rad * 1738);
      F w = .08 + .35 * soft((rad - 1.3) * 5) * soft((2.46 - rad) * 4) +
            .55 * exp(-sq((rad - 1.835) * 3.8)) +
            .39 * exp(-sq((rad - 2.357) * 6)) +
            .70 * exp(-sq((rad - 2.70) * 97));
      w *= 1 - .96 * soft((rad - 2.095) * 155) * soft((2.17 - rad) * 112);
      w *= 1 - .72 * exp(-sq((rad - 2.414) * 110));
      w *= 1 - .55 * exp(-sq((rad - 1.451) * 141));
      C ring = mix({234, 68, 47}, {255, 210, 126},
                   .29 + .77 * (u / 2.9) + .25 * stripes + .3 * (rad - 1.5));
      F bright = .75 + .16 * sin(u * 1.2) + .5 * exp(-sq(u - 1.32));
      c = mix(c, ring, shade * stripes * w) + ring * (shade * w * bright * .31);
      c = c + C{255, 231, 176} * (.57 * exp(-sq((rad - 2.090) * 560)));
    }
  }
  F moon = hypot(xx + (ice ? -.536
                       : r ? .467
                           : .355),
                 yy + (ice ? .277
                       : r ? .214
                           : .266));
  F m = ice ? .043 : r ? .026 : .036;
  if (moon < m) {
    double nx = (xx + (ice ? -.536
                       : r ? .467
                           : .355)) /
                m,
           ny = (yy + (ice ? .277
                       : r ? .214
                           : .266)) /
                m;
    double lit = soft(.53 + (ice ? -nx : nx) * .92 - ny * .52 -
                      .12 * sqrt(1 - sq(moon / m)));
    c = mix(top, C{255, 218, 174}, lit * (.9 + .16 * noise(nx * 4, ny * 4))) +
        gl * (.34 * pow(moon / m, 6.));
  }
  c = c + gl * (.20 * exp(-moon / (m * 1.65)));
  return c;
}
C land(F x, F y, F n) {
  bool alpine = v == 3;
  if (alpine) {
    C sky = mix({8, 77, 176}, {138, 214, 244}, .25 + y * 1.25);
    sky = mix(sky, {255, 235, 189},
              pow(exp(-sq((y - .58) * 5) - sq((x - .24) * 1.2)), 1.15));
    C c = sky;
    F d = hypot(x - .23, y - .40);
    if (d < .087)
      c = {255, 252, 229};
    for (int i = 0; i < 10; i++) {
      F t = i / 9.;
      F r = .48 + t * .55 + .086 * sin(x * 6 + 4.4 * i) +
            .045 * sin(x * 4.1 + 2.4 * i);
      r -= max(0., abs(x) - .18) * .16;
      r += .132 * (fb(3 * x + 27 * i, i, 7) - .54);
      if (y > r) {
        F k = .63 * t + .32 * (y - r);
        c = mix(mix({112, 183, 225}, {7, 88, 185}, k * 2.2), {6, 15, 73},
                t * t);
        c = mix(c, {255, 223, 167},
                (1 - t) * (1 - t) * (.57 + .32 * exp(-sq(3 * (x - .26)))));
      }
    }
    return c;
  }
  bool r = v == 1, ice = v == 0;
  C fog = r ? C{236, 90, 115} : ice ? C{95, 196, 235} : C{238, 61, 29};
  C dark = r ? C{5, 8, 30} : ice ? C{2, 13, 27} : C{24, 8, 31};
  F z = max(0., y - h);
  F ripple = fb(20 * x, log(z + .025) * 72, 4) - .51;
  F b = z > 0 ? h - z * .90 + (.007 + z * .17) * ripple : y;
  C c = sky(x, b);
  for (int i = 0; i < 5; i++) {
    F relief = fb(x * 5.2 + i * 6.4 + v * 25, v * 3 + i * 34, 9);
    F base = h - .009 + (.012 * i) -
             (.08 + .156 * i) * pow(abs(x + .03), 1.85) * (.44 + .97 * relief);
    F crest = base - (.075 + .021 * i) * relief * relief;
    if (b >= crest) {
      F sl =
          (relief - fb(x * 5.2 + .013 + i * 6.4 + v * 25, v * 3 + i * 34, 8)) *
          9;
      c = mix(dark, fog,
              .70 * exp(-.89 * i) * (.82 + .65 * soft((b - crest) * 27)) +
                  .14 * soft(sl) * exp(-.68 * i));
    }
  }
  if (z > 0)
    c = mix(c, dark, .29 + .42 * ripple + .52 * z) +
        fog * (.065 + .33 * max(0., ripple) * exp(-sq(x * 2)));
  for (int i = 0; i < 3; i++) {
    F hill = .83 + .095 * i -
             pow(abs(x + .025), 2.) *
                 (.3 + .63 * (1 - i * .155) *
                           fb(x * 2.7 + 34 + v * 19, i * 6.4, 8)) +
             .16 * fb(5 * x, i * 65 + 9 + v * 13, 9);
    if (y > hill)
      c = dark * (.68 - .13 * i) + fog * (.018 + .048 * n * (1 - i * .4));
  }
  return c;
}
int main(int argc, char **argv) {
  if (argc != 3) {
    fprintf(stderr, "usage: wallpapers INDEX WIDTH\n");
    return 1;
  }
  v = atoi(argv[1]);
  int W = atoi(argv[2]);
  if (v < 0 || v > 3 || W < 16 || W > 16384 || W % 16 != 0)
    return 1;
  int H = W * 9 / 16;
  for (int j = 0; j < H; j++)
    for (int i = 0; i < W; i++) {
      F n = rn(i, j);
      C c = land((i - W * .5) / H, F(j) / H, n);
      F d = (n - .5) * 5;
      for (F f : {c.r, c.g, c.b})
        putchar((int)clamp(f + d, 0., 255.));
    }
}
