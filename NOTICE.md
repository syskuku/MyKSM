# Notice — public starter boundaries

**My Kit Style Manual (MyKSM)** is a public **starter** for a design-system documentation site. The MIT license in `LICENSE` applies to the program code in this repository.

Not included in the open-source grant:

- the MyKSM name, logo and brand identity;
- the full private MyKSM field guide and its complete set of 57 designed component pages;
- the private demo content, images and copy that are not present in this repository;
- any internal source material used to prepare the private edition.

The public starter intentionally keeps all 57 component **slots** in its directory for structure and navigation, while only six slots — Button, Checkbox, Switch, Badge, Tabs and Toast — have complete demo pages. The other 51 slots lead to an **Empty slot** page. They are meant to be filled with your own copy, components and examples.

The English labels (`ui-en.js`, `data-en.js`) are a best-effort machine-assisted draft for demonstration and may need review before production use. No third-party UI code, private font files or artwork is bundled or redistributed by this starter source.

For typography, `misans-fonts.css` contains `@font-face` entries generated from the open npm package [`misans@5.0.0`](https://github.com/dsrkafuu/misans) (Apache-2.0; MiSans © Xiaomi / Beijing Xiaomi Mobile Software), with their WOFF2 URLs pointing at jsDelivr. The browser requests those font chunks from the third-party CDN at runtime; the binaries are not stored in this repository. If the CDN cannot be reached, the stylesheet falls back to system fonts. See the README "Fonts and credits" section for details.

If you adapt MyKSM for your own design system, replace the name, sample copy and demo content with your own material.
