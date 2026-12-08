import Arrow from "@/src/components/ui/Arrow";
import { site } from "@/src/config/site";

export default function ProductsSection() {
  return (
    <section className="products section-pad" id="products">
      <div className="shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> A LITTLE OF WHAT WE DO
            </div>
            <h2>
              Made by <span className="gold-text">OmniTech.</span>
            </h2>
          </div>
          <p>Products that turn ideas into experiences people can use.</p>
        </div>
        <div className="product-grid">
          <article className="product-card product-techware">
            <div className="product-art art-store">
              <div className="art-caption">A BETTER WAY TO SHOP</div>
              <div className="art-word">
                tech<span>ware</span>
                <i>®</i>
              </div>
              <div className="art-tiles">
                <span />
                <span />
                <span />
              </div>
              <div className="art-small">STYLE, SELECTED.</div>
            </div>
            <div className="product-info">
              <div>
                <span className="product-tag">E-COMMERCE</span>
                <h3>Techware</h3>
                <p>
                  An e-commerce website built to make discovery feel effortless.
                </p>
              </div>
              <a
                className="round-link"
                href={site.products.techware}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Techware"
              >
                <Arrow />
              </a>
            </div>
          </article>
          <article className="product-card product-seed">
            <div className="product-art art-academy">
              <div className="academy-orbit" />
              <div className="academy-chip">&lt;/&gt;</div>
              <div className="academy-text">
                <small>GROW YOUR SKILLS</small>
                <strong>
                  Build
                  <br />
                  what comes next.
                </strong>
                <span>LEARN. MAKE. REPEAT.</span>
              </div>
              <div className="academy-stars">✳ &nbsp; ✧ &nbsp; ✳</div>
            </div>
            <div className="product-info">
              <div>
                <span className="product-tag">EDUTECH</span>
                <h3>Seed AI Academy</h3>
                <p>A coding platform that helps learners start building.</p>
              </div>
              <a
                className="round-link"
                href={site.products.seed}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Seed AI Academy"
              >
                <Arrow />
              </a>
            </div>
          </article>
          <article className="product-card product-wedding">
            <div className="product-art art-wedding">
              <div className="wedding-frame">
                <span>A WEDDING WEBSITE</span>
                <strong>Our Day</strong>
                <i />
                <small>A DAY TO REMEMBER</small>
              </div>
              <div className="wedding-flower flower-one">✳</div>
              <div className="wedding-flower flower-two">✧</div>
            </div>
            <div className="product-info">
              <div>
                <span className="product-tag">WEDDING WEBSITE</span>
                <h3>Wedding Website</h3>
                <p>A wedding website made for a special day.</p>
              </div>
              <a
                className="round-link"
                href={site.products.wedding}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit the wedding website"
              >
                <Arrow />
              </a>
            </div>
          </article>
        </div>
        <p className="placeholder-note">
          Project links are managed in <code>src/config/site.ts</code>.
        </p>
      </div>
    </section>
  );
}
