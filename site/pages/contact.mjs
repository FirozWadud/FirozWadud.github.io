import { site } from "../data/site.mjs";
import { linker, icon, esc } from "../lib/html.mjs";
import { emailLink } from "../lib/layout.mjs";
import { hand, mark, tick, drawing } from "../lib/parts.mjs";
import { rover } from "../lib/art.mjs";

const topics = ["a thesis internship", "a part-time job", "a PhD position", "a research assistant role", "a collaboration", "just saying hello"];

export function contact() {
  const L = linker(1);

  // "Tick what fits": boxes drawn with the pen, a red tick when you tick one, lines to write on.
  // Nothing is sent from the page. The button opens your email app with the message already written.
  const main = `
<section class="nb-pagehead">
  <h1>Say hello</h1>
  ${hand("tick what fits, write a few lines")}
</section>
<section class="nb-contact">
  <form class="nb-compose js-only" data-compose data-user="${site.email.user}" data-host="${site.email.host}" novalidate aria-label="Write to Firoz">
    <fieldset class="cp-topics">
      <legend class="hand">I’m writing about</legend>
      <ul>
        ${topics
          .map(
            (t, i) => `<li><label><input type="checkbox" name="topic" value="${esc(t)}"><span class="cp-box" aria-hidden="true">${mark("bx", i, "box")}${tick(i + 1)}</span><span class="cp-text">${esc(t)}</span></label></li>`
          )
          .join("")}
      </ul>
    </fieldset>
    <div class="cp-row">
      <label class="cp-line"><span class="hand">my name</span><input name="name" type="text" autocomplete="name" required></label>
      <label class="cp-line"><span class="hand">from (optional)</span><input name="org" type="text" autocomplete="organization"></label>
    </div>
    <label class="cp-lines"><span class="hand">a few lines</span><textarea name="msg" rows="6" required></textarea></label>
    <p class="cp-error" role="alert" hidden></p>
    <div class="cp-actions">
      <button class="nb-btn primary" type="submit">${icon("mail")}Open in my email app</button>
      <button class="nb-btn" type="button" data-copy-compose>${icon("copy")}<span>Copy the message</span></button>
    </div>
    <p class="nb-fine">Nothing is sent from this page. Your email app does the sending.</p>
  </form>
  <noscript><p class="nb-fine">JavaScript is off, so the writing form is hidden. You can write to ${esc(site.email.user)} [at] ${esc(site.email.host.replace(".", " [dot] "))}.</p></noscript>
  <div class="cp-direct">
    ${hand("or the plain way")}
    <ul>
      <li class="addr">${emailLink(L, { showAddress: true, html: `${icon("mail")}<span data-addr>Email me</span>` })}<button class="nb-icon" type="button" data-copy-email aria-label="Copy email address">${icon("copy")}</button></li>
      <li><a href="${site.linkedin}" target="_blank" rel="noopener">${icon("linkedin")}LinkedIn<span class="sr-only"> (opens in a new tab)</span></a></li>
      <li><a href="${site.github}" target="_blank" rel="noopener">${icon("github")}GitHub<span class="sr-only"> (opens in a new tab)</span></a></li>
      <li><a href="${L(site.cv)}" download>${icon("download")}CV, PDF</a></li>
    </ul>
    <p class="nb-fine">${esc(site.availability.now)}. ${esc(site.availability.later)}.</p>
  </div>
</section>`;

  return {
    path: "contact/",
    depth: 1,
    key: "contact",
    title: `Contact · ${site.name}`,
    description:
      "Contact Md Firoz Wadud about a thesis internship, part-time work, PhD positions or collaboration in computer vision, deep learning and autonomous systems.",
    main,
  };
}

export function notFound() {
  const main = `
<section class="nb-pagehead nf">
  <div class="nf-art">${rover({ notes: false })}</div>
  <h1>This page took a wrong turn.</h1>
  ${hand("the rover could not find it either")}
  <p class="nb-cta">
    <a class="nb-btn primary" href="/">Back to the start ${icon("arrow")}</a>
    <a class="nb-btn" href="/projects/">See my work</a>
    <a class="nb-btn" href="/contact/">Say hello</a>
  </p>
</section>`;
  return {
    path: "404.html",
    depth: 0,
    key: "none",
    root: true,
    title: `Page not found · ${site.name}`,
    description: "Page not found.",
    main,
  };
}
