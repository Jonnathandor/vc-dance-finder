# VC Dance · Find your rhythm

A Winnipeg Kizomba class-finder portfolio concept. A visitor chooses their experience in a 300 × 250 HTML5 ad and lands on a matching class. The page also includes an interactive four-count weight-transfer study.

## Run and review

Open `index.html` for the landing page or `ad/index.html` for the display creative. Both use relative paths. There are no build dependencies. To preview over HTTP from this folder, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open [the ad](http://localhost:8000/ad/) or [the finder](http://localhost:8000/).

1. Pick **I’ve danced** in the ad and continue. The landing page should open at **Level 1.5**. Change the experience to beginner and the recommendation should become **Level 1**.
2. Visit **Movement preview**. Play counts, pause or advance one count at a time. The diagram begins paused, removes interpolated motion when reduced motion is preferred and pauses when the page is hidden.
3. Tab through the controls. Use arrow keys in the native radio groups. Contact goes to the studio’s public Instagram profile.

## Scope and media

The class finder shows the December 5, 2026 time as a past session. Visitors contact the studio for current availability and venue. The class descriptions are proposed copy for this portfolio concept. The studio photograph is AI-generated artwork. The dancers pictured are illustrative. The silent footprint animation is an original timing study.

The banner targets a 300 × 250 portfolio placement with a same-site click-through. A live advertising buy would supply its own size cap, tracking URL and packaging requirements.

## Checks

With Node.js 18 or newer:

```sh
node --test tests/*.cjs
```

The tests exercise the level parameter, both recommendations, the form destination under project-site and file URLs, and the preview controls using lightweight DOM fixtures. The site can be published directly from the repository root on a static host.
