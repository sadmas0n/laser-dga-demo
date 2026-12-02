# Pages and original sources

The home page uses the supplied React Hero at its beginning, retaining the Laser DGA headline and product content. Its surfaces are white with red accents. Shared dark Navigation follows the user's screenshot on every page, implemented by `Navigation`, `src/navigation.css` and `src/site-navigation.ts`. Links retain the selected Russian language.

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

English text retains the original meaning with grammar corrected. Russian translations are provided. Time-dependent claims about pilot projects and manufacturing are attributed to the original website rather than presented as independently verified current facts. Images are self-hosted WebP in grayscale. Links open the local image files at full size.

The supplied React template remains independently viewable at `template-demo.html`, and its real Hero export powers the home page. Home-only CSS is scoped to preserve legacy charts and form controls without applying Tailwind's reset.
