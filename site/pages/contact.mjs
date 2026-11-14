import { site } from "../data/site.mjs";
import { linker, icon, esc } from "../lib/html.mjs";
import { pageHead, emailLink } from "../lib/layout.mjs";

const roles = ["an employer", "a recruiter", "a professor or researcher", "a collaborator", "a curious visitor"];
const topics = ["a thesis internship", "a part-time job", "a PhD position", "a research assistant role", "a collaboration", "something else"];

export function contact() {
  const L = linker(1);
  const options = (arr) => arr.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("");

  const main = `
${pageHead({
  eyebrow: "Contact",
  title: "Write me a letter",
  lead: "Open to a thesis internship (spring 2027) and part-time work now, with a PhD in view from autumn 2027. If that fits your team or lab, fill in the letter below. It opens in your email app, ready to send.",
})}
<section class="section">
  <div class="wrap contact-grid">
    <form class="letter js-only reveal" data-letter data-user="${site.email.user}" data-host="${site.email.host}" novalidate aria-labelledby="letter-h">
      <h2 class="sr-only" id="letter-h">A letter to Firoz</h2>
      <div class="letter-top" aria-hidden="true"><span class="postmark">Stockholm<br>Sweden</span><span class="stamp">${icon("mark")}</span></div>
      <p class="salute">Dear Firoz,</p>
      <p class="flow">
        I’m <label class="field f-name"><span class="sr-only">Your name</span><input name="name" type="text" placeholder="your name" autocomplete="name" required></label>
        <span class="opt">from <label class="field f-org"><span class="sr-only">Organisation or university (optional)</span><input name="org" type="text" placeholder="organisation (optional)" autocomplete="organization"></label>,</span>
        writing as <label class="field f-role"><span class="sr-only">I am writing as</span><select name="role">${options(roles)}</select></label>
        about <label class="field f-topic"><span class="sr-only">About</span><select name="topic">${options(topics)}</select></label>.
      </p>
      <label class="msg"><span class="sr-only">Your message</span><textarea name="msg" rows="7" placeholder="Tell me a little about the role, the lab or the idea…" required></textarea></label>
      <p class="closing">Best regards,<br><span class="sign" data-letter-name>your name</span></p>
      <p class="letter-error" data-letter-error role="alert" hidden></p>
      <div class="letter-actions">
        <button class="btn btn-primary" type="submit">${icon("send")}Open in my email app</button>
        <button class="btn" type="button" data-copy-letter>${icon("copy")}<span>Copy the message</span></button>
      </div>
      <p class="fine">Nothing is sent from this page and nothing is stored. Your email app does the sending.</p>
    </form>
    <noscript><p class="note-box">JavaScript is off, so the letter form is hidden. You can write to ${esc(site.email.user)} [at] ${esc(site.email.host.replace(".", " [dot] "))}.</p></noscript>
    <aside class="contact-side">
      <div class="card side-card reveal">
        <h2>Prefer to write it yourself?</h2>
        <ul class="contact-links">
          <li>${emailLink(L, { cls: "cl-main", showAddress: true, html: `${icon("mail")}<span data-addr>Email</span>` })}<button class="icon-btn small" type="button" data-copy-email aria-label="Copy email address">${icon("copy")}</button></li>
          <li><a href="${site.linkedin}" target="_blank" rel="noopener">${icon("linkedin")}LinkedIn<span class="sr-only"> (opens in a new tab)</span></a></li>
          <li><a href="${site.github}" target="_blank" rel="noopener">${icon("github")}GitHub<span class="sr-only"> (opens in a new tab)</span></a></li>
          <li><a href="${L(site.cv)}" download>${icon("download")}CV, PDF</a></li>
        </ul>
      </div>
      <div class="card side-card reveal">
        <h2>Good to know</h2>
        <ul class="plain-list">
          <li>Based in ${esc(site.city)}</li>
          <li>English and Bengali</li>
          <li>Interested in computer vision, deep learning, machine learning and autonomous systems</li>
        </ul>
      </div>
    </aside>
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
  const L = linker(0);
  const main = `
<section class="section nf">
  <div class="wrap nf-inner">
    ${icon("rover", "rover big")}
    <p class="eyebrow">404</p>
    <h1>This page took a wrong turn.</h1>
    <p class="lead">The rover could not find it. Here are the places that do exist.</p>
    <p class="cta">
      <a class="btn btn-primary" href="/">Back to the start ${icon("arrow")}</a>
      <a class="btn" href="/projects/">See my work</a>
      <a class="btn" href="/contact/">Contact</a>
    </p>
  </div>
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
