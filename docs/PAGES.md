## Final image presentation

At the user’s request, all photographs, charts and animations are displayed inline at responsive sizes. There is no detail viewer, zoom, image link or inspection button, including the hero and motion gallery. Original animations play inline when reduced motion is off and use still frames when it is on. Earlier viewer descriptions below are superseded.

# Pages and original sources

The home page uses the supplied React Hero at its beginning, retaining the Laser DGA headline and product content. Its surfaces are white with red accents; the Laser precision spectroscopy section has a black background and white text. Shared dark Navigation follows the user's screenshot on every page, implemented by `Navigation`, `src/navigation.css` and `src/site-navigation.ts`. The entire site is English-only. Legacy language parameters are removed without changing the route or anchor.

| Destination | Demo route | Original content |
| --- | --- | --- |
| Laser DGA | `index.html#product` | https://laser-dga.com/ |
| Technology | `technology.html` | https://laser-dga.com/technology/ |
| About us | `about.html` | https://laser-dga.com/laser-sense-dga/ |
| Contacts | `contacts.html` | https://laser-dga.com/contact/ |
| TCIM MAYAK | `tcim-mayak.html` | https://laser-dga.com/tcim-mayak/ |

The original About us menu link (`?page_id=391`) returns a missing page; `/about-us/` redirects to the home page. The published WordPress page titled About us is `/laser-sense-dga/`, supplying team history, pilot projects, results comparison, vision, idea and modern solution sections.

Technology preserves the original section order: infrared molecular spectroscopy, TDLAS technology, five key features and the comparison with NDIR/PAS in the presence of VOCs. All seven original diagrams are included.

Contacts preserves the name/email/message fields, email address, Helsinki location, telephone and worldwide dealer map. On this static demo, the form prepares an email for the visitor's email application and offers a text download. It never claims to send from a backend. Text is escaped by React, and mail parameters are URL-encoded.

English text retains the original meaning with grammar corrected. The language switch has been removed. Time-dependent claims about pilot projects and manufacturing are attributed to the original website rather than presented as independently verified current facts. Images retain source colors and use self-hosted WebP previews. Images have responsive sizing and no inspection controls.

The supplied React template remains independently viewable at `template-demo.html`, and its real Hero export powers the home page. Home-only CSS is scoped to preserve legacy charts and form controls without applying Tailwind's reset.
