/* ============================================================
   Tacticity Advisors — Newsletter Data
   ============================================================
   HOW TO ADD A NEW ARTICLE:
   1. Add one new object to the top of the "newsletterArticles"
      array below.
   2. Run:  python tools/build-articles.py
      This writes the static SEO page newsletter/<id>.html and
      refreshes the article links on newsletter.html.
   3. Add the new URL to sitemap.xml and commit the generated files.
   (newsletter.html's card grid also reads from this array.)

   FIELDS:
   - id:      a unique, URL-safe slug (lowercase, hyphens only)
   - title:   the article title
   - image:   path to a representative image (place image files in
              the assets/newsletter/ folder), or a full image URL
   - date:    "YYYY-MM-DD" — used for display and sort order
   - summary: 1–3 sentence summary shown on the listing page
   - content: the full article body, written as HTML
   OPTIONAL SEO FIELDS:
   - seoTitle:        text for the <title> tag, ~50-60 characters, lead
                      with the search keyword (site name is appended)
   - metaDescription: ~150-160 characters shown in Google results
   - modified:        "YYYY-MM-DD" when the article was last updated
   - imageFit:        "full" to show the header image uncropped
   ============================================================ */

const newsletterArticles = [

  {
    id: "asca-accredited-testing-laboratory-verification",
    title: "ASCA-Accredited Testing Laboratories: How to Verify Status Before Your FDA Submission",
    image: "assets/newsletter/asca-accredited-testing-laboratory-verification.jpg",
    date: "2026-12-04",
    seoTitle: "ASCA-Accredited Testing Labs: Verify Before FDA Submission",
    metaDescription: "What FDA ASCA accreditation covers, why FDA withdraws it, and a seven-step process to verify a testing laboratory's status and scope before your FDA submission.",
    summary: "FDA alone grants ASCA Accreditation, it covers only the tests in a laboratory's approved scope, and FDA can withdraw it at any time. This guide explains the three credentials that sound alike, common misconceptions, why accreditation is withdrawn, and a seven-step process to verify a laboratory before you sign and before you submit.",
    content: `
<p>What ASCA accreditation means, why FDA withdraws it, and how manufacturers can protect their submissions.</p>

<div class="article-callout">
  <span class="article-callout-label">In Short</span>
  <p><strong>FDA alone grants ASCA Accreditation.</strong> It covers only the tests in a laboratory&rsquo;s approved scope, and FDA can withdraw it at any time.</p>
  <p><strong>Verify your laboratory on FDA&rsquo;s public database</strong> before you sign a contract, and again before you submit.</p>
</div>

<h2><span class="num">01</span> What Is ASCA Accreditation?</h2>
<p>The Accreditation Scheme for Conformity Assessment (ASCA) is a voluntary FDA program for medical device testing, set up under section 514(d) of the Federal Food, Drug, and Cosmetic Act.</p>
<ul>
  <li><strong>Who provides it:</strong> FDA grants ASCA Accreditation to testing laboratories. Before applying, a laboratory must be assessed by an ASCA-recognized accreditation body against ISO/IEC 17025 and FDA&rsquo;s ASCA specifications.</li>
  <li><strong>Who can apply:</strong> Independent laboratories, including those outside the US, and manufacturers&rsquo; in-house laboratories.</li>
  <li><strong>What it covers:</strong> Specific FDA-recognized standards and test methods, such as those for Basic Safety and Essential Performance and for Biocompatibility.</li>
  <li><strong>Why it matters to you:</strong> When testing falls within a laboratory&rsquo;s ASCA scope, FDA generally relies on the results without asking for more information on conformance to the standard. That means fewer review questions, and more confidence early in development that your testing will meet FDA expectations.</li>
</ul>

<h3>Key Terms</h3>
<ul>
  <li><strong>Premarket submission:</strong> Your application to FDA, such as a 510(k), De Novo or PMA.</li>
  <li><strong>ASCA scope:</strong> The exact tests a laboratory is accredited for.</li>
  <li><strong>ASCA Summary Test Report:</strong> A short results report that generally lets you submit without the full test report.</li>
  <li><strong>Declaration of Conformity:</strong> Your statement that the device meets a recognized standard.</li>
</ul>

<h2><span class="num">02</span> Distinguishing the Three Credentials</h2>
<p>Three credentials sound alike, but only one comes from FDA. ISO/IEC 17025 accreditation and an ASCA assessment are prerequisites; only FDA&rsquo;s own decision makes a laboratory ASCA-accredited.</p>
<figure class="article-flow" aria-label="Flowchart: the ASCA credential path">
  <span class="article-callout-label">Only FDA&rsquo;s Own Decision Makes a Lab ASCA-Accredited</span>
  <div class="flow-scroll"><svg class="flow-svg" viewBox="0 0 640 528" role="img" aria-label="Flowchart: assessment, then application to FDA. If FDA grants, the laboratory is ASCA-accredited; if not, it is not ASCA-accredited. If an FDA audit finds gaps, accreditation is withdrawn." font-family="Inter, system-ui, sans-serif"><defs><marker id="asca-arrow-1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#f3f6f2" fill-opacity=".7"/></marker></defs><rect x="140" y="8" width="360" height="62" rx="3" fill="#f3f6f2" fill-opacity=".05" stroke="#f3f6f2" stroke-opacity=".4" stroke-width="1.2"/><text x="320.0" y="36.0" text-anchor="middle" font-size="15" font-weight="500" fill="#f3f6f2">Assessment</text><text x="320.0" y="55.0" text-anchor="middle" font-size="12" fill="#f3f6f2" fill-opacity=".75">ISO/IEC 17025 + ASCA specs, checked by an ASCA-recognized body</text><polyline points="320,70 320,98" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-1)"/><rect x="140" y="100" width="360" height="58" rx="3" fill="#f3f6f2" fill-opacity=".05" stroke="#f3f6f2" stroke-opacity=".4" stroke-width="1.2"/><text x="320.0" y="126.0" text-anchor="middle" font-size="15" font-weight="500" fill="#f3f6f2">Application</text><text x="320.0" y="145.0" text-anchor="middle" font-size="12" fill="#f3f6f2" fill-opacity=".75">Lab applies to FDA as a separate step</text><polyline points="320,158 320,186" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-1)"/><polygon points="320,188 420,238 320,288 220,238" fill="#a7c4b5" fill-opacity=".14" stroke="#a7c4b5" stroke-width="1.4"/><text x="320" y="243" text-anchor="middle" font-size="14.5" font-weight="500" fill="#f3f6f2">FDA grants?</text><polyline points="220,238 150,238 150,326" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-1)"/><text x="185" y="228" text-anchor="middle" font-size="11" letter-spacing="1.6" fill="#a7c4b5">YES</text><polyline points="420,238 490,238 490,326" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-1)"/><text x="455" y="228" text-anchor="middle" font-size="11" letter-spacing="1.6" fill="#a7c4b5">NO</text><rect x="20" y="328" width="260" height="74" rx="3" fill="#a7c4b5" fill-opacity="1" stroke="#a7c4b5" stroke-opacity="1" stroke-width="1.2"/><text x="150.0" y="354.0" text-anchor="middle" font-size="15" font-weight="500" fill="#173a2c">ASCA-accredited</text><text x="150.0" y="373.0" text-anchor="middle" font-size="12" fill="#173a2c" fill-opacity=".85">On FDA&#8217;s public list</text><text x="150.0" y="388.0" text-anchor="middle" font-size="12" fill="#173a2c" fill-opacity=".85">Reports valid in scope</text><rect x="360" y="328" width="260" height="74" rx="3" fill="#f3f6f2" fill-opacity=".05" stroke="#f3f6f2" stroke-opacity=".4" stroke-width="1.2"/><text x="490.0" y="354.0" text-anchor="middle" font-size="15" font-weight="500" fill="#f3f6f2">Not ASCA-accredited</text><text x="490.0" y="373.0" text-anchor="middle" font-size="12" fill="#f3f6f2" fill-opacity=".75">ISO/IEC 17025 or</text><text x="490.0" y="388.0" text-anchor="middle" font-size="12" fill="#f3f6f2" fill-opacity=".75">assessment only</text><polyline points="150,402 150,456" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-1)"/><text x="162" y="433" text-anchor="start" font-size="11" letter-spacing="1.6" fill="#a7c4b5">FDA AUDIT FINDS GAPS</text><rect x="20" y="458" width="260" height="62" rx="3" fill="#f3f6f2" fill-opacity=".05" stroke="#e8a39b" stroke-opacity="1" stroke-width="1.2"/><text x="150.0" y="486.0" text-anchor="middle" font-size="15" font-weight="500" fill="#f3f6f2">Withdrawn</text><text x="150.0" y="505.0" text-anchor="middle" font-size="12" fill="#f1c4be" fill-opacity=".85">Reports no longer accepted under ASCA</text></svg></div>
  <figcaption>ASCA credential path &middot; 2 steps, 1 FDA decision</figcaption>
</figure>
<p>Think of a passport. Your identity documents (ISO/IEC 17025) and the check at the application center (ASCA assessment) are necessary, but only the government (FDA) issues the passport, and it can cancel it.</p>

<div class="article-callout">
  <span class="article-callout-label">The Key Point</span>
  <p><strong>Only a laboratory with FDA ASCA Accreditation can issue an ASCA Summary Test Report, and only for the tests listed in its scope.</strong></p>
  <p>So if a laboratory calls itself &ldquo;ASCA-certified&rdquo; or &ldquo;FDA-approved&rdquo;, ask exactly what status it holds and who issued it.</p>
</div>

<h2><span class="num">03</span> Common Misconceptions</h2>
<div class="article-table-wrap">
<table>
  <tr><th>Myth</th><th>Fact</th></tr>
  <tr><td>&ldquo;An ASCA laboratory is accredited for everything it tests.&rdquo;</td><td>Accreditation covers only the standards and methods in its approved scope.</td></tr>
  <tr><td>&ldquo;ASCA testing means my device is FDA-cleared.&rdquo;</td><td>ASCA is not approval or clearance; the manufacturer must still demonstrate safety and performance.</td></tr>
  <tr><td>&ldquo;A non-ASCA report is useless.&rdquo;</td><td>It can still support a submission; it does not, however, receive ASCA treatment.</td></tr>
</table>
</div>

<h2><span class="num">04</span> What Can Go Wrong</h2>
<ul>
  <li><strong>Delay:</strong> FDA asks for more data, and your report may lose ASCA treatment.</li>
  <li><strong>Wasted cost:</strong> You pay for ASCA benefits you never receive.</li>
  <li><strong>Extra work:</strong> Out-of-scope or withdrawn tests need further support.</li>
</ul>

<h3>Warning Signs</h3>
<p>Pause before signing if you notice any of these:</p>
<ul>
  <li>An &ldquo;ASCA-certified&rdquo; claim with no FDA ASCA lab ID</li>
  <li>Not on FDA&rsquo;s accredited list, or listed as withdrawn</li>
  <li>A vague or outdated scope document</li>
  <li>Reluctance to share raw data or subcontracting plans</li>
  <li>ASCA benefits promised for every test, even out-of-scope ones</li>
</ul>

<h2><span class="num">05</span> When FDA Refuses or Withdraws Accreditation</h2>
<p><strong>Laboratory accreditation is not permanent.</strong> <a href="https://www.fda.gov/medical-devices/division-standards-and-conformity-assessment/testing-laboratories-how-participate-asca" target="_blank" rel="noopener">In September 2025</a>, FDA withdrew ASCA Accreditation from several laboratories following audits, in some cases citing data-integrity concerns, and stopped accepting their ASCA Summary Test Reports. Further FDA-initiated withdrawals followed in January and May 2026.</p>
<p>FDA aims to decide on applications within 60 days, and its decision is discretionary. Applications typically stall when the requested scope does not match the scope issued by the accreditation body, when the application is incomplete, or when the laboratory does not answer FDA&rsquo;s questions within 90 days, in which case FDA treats the application as withdrawn.</p>
<p>FDA&rsquo;s <a href="https://www.fda.gov/media/182017/download" target="_blank" rel="noopener">draft ASCA program guidance</a> lists the usual grounds for withdrawal:</p>
<ul>
  <li>Data-integrity concerns or fraudulent activity</li>
  <li>Presenting out-of-scope tests as ASCA testing</li>
  <li>Repeated failure to correct nonconformities</li>
  <li>Failure to notify FDA of changes, as the laboratory agreed to do</li>
  <li>Loss of ISO/IEC 17025 accreditation or of key competent staff</li>
</ul>
<p>Voluntary withdrawals are different. They are usually business decisions, such as closing or relocating a laboratory.</p>

<h2><span class="num">06</span> Where to Track Laboratory Status</h2>
<p>FDA publishes two lists. Bookmark both and check them before you sign, before you submit, and at regular intervals in between.</p>
<ul>
  <li><strong><a href="https://www.fda.gov/medical-devices/division-standards-and-conformity-assessment/asca-accredited-testing-laboratories" target="_blank" rel="noopener">ASCA-Accredited Testing Laboratories</a>:</strong> Current laboratories and the exact scope of each.</li>
  <li><strong><a href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfStandards/withdrawn-asca-testing-laboratories.cfm" target="_blank" rel="noopener">Withdrawn ASCA Testing Laboratories</a>:</strong> Laboratories that have left the program, with the date and whether the withdrawal was voluntary or FDA-initiated.</li>
</ul>

<h2><span class="num">07</span> A Seven-Step Laboratory Verification Process</h2>
<p>Get every answer in writing and keep it on file.</p>
<div class="article-table-wrap">
<table>
  <tr><th>Step</th><th>What to Do</th><th>Ask the Laboratory</th></tr>
  <tr><td>1. Confirm FDA status</td><td>Check the <a href="https://www.fda.gov/medical-devices/division-standards-and-conformity-assessment/asca-accredited-testing-laboratories" target="_blank" rel="noopener">FDA ASCA list</a>, not the brochure.</td><td>&ldquo;What is your FDA ASCA lab ID?&rdquo;</td></tr>
  <tr><td>2. Match the scope</td><td>Your exact standard and test method must be listed.</td><td>&ldquo;Is every test within your scope?&rdquo;</td></tr>
  <tr><td>3. Collect documents</td><td>ISO/IEC 17025 certificate, ASCA scope and proof of FDA accreditation.</td><td>&mdash;</td></tr>
  <tr><td>4. Check data integrity</td><td>Look for traceable raw data, documented deviations and calibration records.</td><td>&ldquo;How do you record failed or repeated tests?&rdquo;</td></tr>
  <tr><td>5. Confirm deliverables</td><td>The laboratory supplies the Summary Test Report and full results; you prepare the Declaration of Conformity.</td><td>&mdash;</td></tr>
  <tr><td>6. Review subcontracting</td><td>Non-ASCA subcontractors are allowed for Basic Safety, but only ASCA laboratories for Biocompatibility.</td><td>&ldquo;Will any testing be subcontracted?&rdquo;</td></tr>
  <tr><td>7. Re-verify before submitting</td><td>Status can change.</td><td>&ldquo;Will you tell us if your status or scope changes?&rdquo;</td></tr>
</table>
</div>

<figure class="article-flow" aria-label="Flowchart: three checks before a laboratory's reports carry ASCA weight">
  <span class="article-callout-label">Three Checks Before a Lab&rsquo;s Reports Carry ASCA Weight</span>
  <div class="flow-scroll"><svg class="flow-svg" viewBox="0 0 640 546" role="img" aria-label="Flowchart: three checks. Listed by FDA? If no, not ASCA-accredited. Test in ASCA scope? If no, out of scope. Data integrity sound? If no, pause before signing. If all yes, sign the agreement, then re-check before you submit." font-family="Inter, system-ui, sans-serif"><defs><marker id="asca-arrow-2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#f3f6f2" fill-opacity=".7"/></marker></defs><polygon points="170,8 305,52 170,96 35,52" fill="#a7c4b5" fill-opacity=".14" stroke="#a7c4b5" stroke-width="1.4"/><text x="170" y="57" text-anchor="middle" font-size="14.5" font-weight="500" fill="#f3f6f2">Listed by FDA?</text><polyline points="305,52 378,52" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-2)"/><text x="342" y="43" text-anchor="middle" font-size="11" letter-spacing="1.6" fill="#a7c4b5">NO</text><rect x="380" y="15" width="250" height="74" rx="3" fill="#f3f6f2" fill-opacity=".05" stroke="#f3f6f2" stroke-opacity=".4" stroke-width="1.2"/><text x="505.0" y="41.0" text-anchor="middle" font-size="15" font-weight="500" fill="#f3f6f2">Not ASCA-accredited</text><text x="505.0" y="60.0" text-anchor="middle" font-size="12" fill="#f3f6f2" fill-opacity=".75">Report may help, without</text><text x="505.0" y="75.0" text-anchor="middle" font-size="12" fill="#f3f6f2" fill-opacity=".75">ASCA treatment</text><polyline points="170,96 170,138" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-2)"/><text x="182" y="122" text-anchor="start" font-size="11" letter-spacing="1.6" fill="#a7c4b5">YES</text><polygon points="170,140 305,184 170,228 35,184" fill="#a7c4b5" fill-opacity=".14" stroke="#a7c4b5" stroke-width="1.4"/><text x="170" y="189" text-anchor="middle" font-size="14.5" font-weight="500" fill="#f3f6f2">Test in ASCA scope?</text><polyline points="305,184 378,184" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-2)"/><text x="342" y="175" text-anchor="middle" font-size="11" letter-spacing="1.6" fill="#a7c4b5">NO</text><rect x="380" y="147" width="250" height="74" rx="3" fill="#f3f6f2" fill-opacity=".05" stroke="#f3f6f2" stroke-opacity=".4" stroke-width="1.2"/><text x="505.0" y="173.0" text-anchor="middle" font-size="15" font-weight="500" fill="#f3f6f2">Out of scope</text><text x="505.0" y="192.0" text-anchor="middle" font-size="12" fill="#f3f6f2" fill-opacity=".75">That test gets no</text><text x="505.0" y="207.0" text-anchor="middle" font-size="12" fill="#f3f6f2" fill-opacity=".75">ASCA treatment</text><polyline points="170,228 170,270" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-2)"/><text x="182" y="254" text-anchor="start" font-size="11" letter-spacing="1.6" fill="#a7c4b5">YES</text><polygon points="170,272 305,316 170,360 35,316" fill="#a7c4b5" fill-opacity=".14" stroke="#a7c4b5" stroke-width="1.4"/><text x="170" y="321" text-anchor="middle" font-size="14.5" font-weight="500" fill="#f3f6f2">Data integrity sound?</text><polyline points="305,316 378,316" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-2)"/><text x="342" y="307" text-anchor="middle" font-size="11" letter-spacing="1.6" fill="#a7c4b5">NO</text><rect x="380" y="279" width="250" height="74" rx="3" fill="#f3f6f2" fill-opacity=".05" stroke="#e8a39b" stroke-opacity="1" stroke-width="1.2"/><text x="505.0" y="305.0" text-anchor="middle" font-size="15" font-weight="500" fill="#f3f6f2">Pause before signing</text><text x="505.0" y="324.0" text-anchor="middle" font-size="12" fill="#f1c4be" fill-opacity=".85">Close gaps in raw data, deviations</text><text x="505.0" y="339.0" text-anchor="middle" font-size="12" fill="#f1c4be" fill-opacity=".85">and subcontracting first</text><polyline points="170,360 170,402" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-2)"/><text x="182" y="386" text-anchor="start" font-size="11" letter-spacing="1.6" fill="#a7c4b5">YES</text><rect x="50" y="404" width="240" height="50" rx="3" fill="#f3f6f2" fill-opacity=".05" stroke="#f3f6f2" stroke-opacity=".4" stroke-width="1.2"/><text x="170.0" y="434.0" text-anchor="middle" font-size="15" font-weight="500" fill="#f3f6f2">Sign the agreement</text><polyline points="170,454 170,486" fill="none" stroke="#f3f6f2" stroke-opacity=".6" stroke-width="1.4" marker-end="url(#asca-arrow-2)"/><rect x="50" y="488" width="240" height="50" rx="3" fill="#a7c4b5" fill-opacity="1" stroke="#a7c4b5" stroke-opacity="1" stroke-width="1.2"/><text x="170.0" y="518.0" text-anchor="middle" font-size="15" font-weight="500" fill="#173a2c">Re-check before you submit</text></svg></div>
  <figcaption>Lab verification flow &middot; 3 checks</figcaption>
</figure>
<p>A &ldquo;no&rdquo; need not end the relationship, but it changes what the report can do for you.</p>

<h2><span class="num">08</span> Already Using a Laboratory?</h2>
<p>Review your existing evidence before relying on it:</p>
<ul class="article-checklist">
  <li>Check the laboratory&rsquo;s status and scope at the time of testing.</li>
  <li>Gather the certificates and scope documents.</li>
  <li>Confirm the Summary Test Report and Declaration of Conformity are in place.</li>
  <li>If accreditation was withdrawn, seek regulatory advice before submitting.</li>
</ul>

<h2><span class="num">09</span> If Accreditation Is Withdrawn During Your Engagement</h2>
<ul>
  <li><strong>New testing loses ASCA status:</strong> Tests run after withdrawal cannot be presented as ASCA testing, and you cannot submit an ASCA Declaration of Conformity for them.</li>
  <li><strong>Existing reports may be affected:</strong> For FDA-initiated withdrawals, FDA has said it will no longer accept the laboratory&rsquo;s ASCA Summary Test Reports.</li>
  <li><strong>You still have a route:</strong> You can submit a standard Declaration of Conformity, but expect FDA to ask for supporting documentation such as complete test reports.</li>
  <li><strong>Cleared devices may be reviewed:</strong> Depending on why the laboratory was withdrawn, FDA may follow up on devices already on the market.</li>
</ul>

<div class="article-callout">
  <span class="article-callout-label">Protect Yourself Before Testing Starts</span>
  <p>FDA suggests including a contract clause that requires the laboratory to tell you promptly if its accreditation is suspended or withdrawn.</p>
</div>

<h2><span class="num">10</span> Conclusion</h2>
<p>ASCA helps only when the laboratory&rsquo;s status, scope and data hold up, and due diligence stays with you, not your testing vendor.</p>
<p><strong>Before you sign, verify the accreditation. Before you accept a report, verify the scope. Before you submit, verify the integrity.</strong></p>

<div class="article-callout">
  <span class="article-callout-label">Need a Second Opinion?</span>
  <p>Tacticity Advisors reviews a laboratory&rsquo;s certificates and scope against your test plan, so you know what qualifies before you sign.</p>
  <p><a href="/contact.html">Request a laboratory verification review</a></p>
</div>

<h2><span class="num">11</span> Official FDA References</h2>
<ul class="article-sources">
  <li><a href="https://www.fda.gov/medical-devices/division-standards-and-conformity-assessment/accreditation-scheme-conformity-assessment-asca" target="_blank" rel="noopener">FDA &mdash; Accreditation Scheme for Conformity Assessment (ASCA)</a></li>
  <li><a href="https://www.fda.gov/medical-devices/division-standards-and-conformity-assessment/manufacturers-how-participate-asca" target="_blank" rel="noopener">FDA &mdash; Manufacturers: How to Participate in ASCA</a></li>
  <li><a href="https://www.fda.gov/medical-devices/division-standards-and-conformity-assessment/testing-laboratories-how-participate-asca" target="_blank" rel="noopener">FDA &mdash; Testing Laboratories: How to Participate in ASCA</a></li>
  <li><a href="https://www.fda.gov/medical-devices/division-standards-and-conformity-assessment/asca-accredited-testing-laboratories" target="_blank" rel="noopener">FDA &mdash; ASCA-Accredited Testing Laboratories</a></li>
  <li><a href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfStandards/withdrawn-asca-testing-laboratories.cfm" target="_blank" rel="noopener">FDA &mdash; Withdrawn ASCA Testing Laboratories</a></li>
  <li><a href="https://www.fda.gov/media/182017/download" target="_blank" rel="noopener">FDA &mdash; The ASCA Program: Draft Guidance (September 2024)</a></li>
</ul>

<p><em><strong>Regulatory note:</strong> This article is intended for regulatory information and discussion. Manufacturers should consult current FDA requirements and verify a laboratory&rsquo;s ASCA status and scope directly with FDA before relying on its test reports.</em></p>

<div class="article-closing">
  Regulatory Strategy is Product Strategy.
  <span class="tagline">Better Evidence. Safer Devices. A Healthier Tomorrow.</span>
</div>

    `
  },

  {
    id: "saudi-sfda-regulatory-reliance-medical-devices",
    title: "Regulatory Reliance in Saudi Arabia: An Opportunity for Medical Device Manufacturers to Rethink Market Entry",
    image: "assets/newsletter/saudi-sfda-regulatory-reliance-medical-devices.jpg",
    imageFit: "full",
    date: "2026-11-23",
    modified: "2026-11-26",
    seoTitle: "SFDA Regulatory Reliance for Medical Devices (MDS-G-030)",
    metaDescription: "How the SFDA's September 2026 Reliance Approach (MDS-G-030) lets medical device manufacturers use existing FDA, EU, UK, Canada, TGA or PMDA approvals for a Saudi MDMA.",
    summary: "The SFDA's September 2026 Reliance Approach for Medical Devices (MDS-G-030) allows eligible manufacturers to leverage existing approvals from six reference jurisdictions when applying for a Saudi MDMA. This guide covers eligibility, exclusions, reusable evidence, the 35–60 working-day review timeline and a practical pre-submission check.",
    content: `
<p>How the SFDA&rsquo;s September 2026 guidance allows manufacturers to leverage existing regulatory approvals when planning entry into the Saudi market.</p>

<div class="article-callout">
  <span class="article-callout-label">At a Glance &mdash; Why Assess Reliance Eligibility?</span>
  <p><strong>Reduce duplicated assessment work</strong> by allowing the SFDA to consider relevant evaluations already completed by recognized authorities.</p>
  <p><strong>Make better use of existing approvals</strong> and supporting evidence, including MDSAP certificates and audit reports where accepted as QMS evidence.</p>
  <p><strong>Support launch planning</strong> with a defined review period for complete, eligible reliance applications.</p>
  <p><strong>Identify gaps early</strong> by checking device identity, approval basis and Saudi-specific requirements before submission.</p>
  <p><strong>Important:</strong> reliance is not automatic recognition. The SFDA retains decision-making authority and local requirements continue to apply.</p>
</div>

<h2><span class="num">01</span> Why Regulatory Reliance Matters</h2>
<p>Obtaining approval in one market does not necessarily make entry into another straightforward. Medical device manufacturers may need to prepare similar technical documentation, submit safety and performance evidence, and undergo assessments that overlap with work already completed elsewhere.</p>
<p>For a manufacturer that already holds approval from the US Food and Drug Administration (FDA) or conformity assessment under the European framework, repeating substantial parts of the process can add time, cost and administrative effort.</p>
<p>On 9 September 2026, the Saudi Food and Drug Authority (SFDA) published its <strong>Reliance Approach for Medical Devices (MDS-G-030)</strong>. It allows eligible manufacturers to use existing regulatory approvals and assessment evidence from recognized authorities to support a Saudi Medical Device Marketing Authorization (MDMA) application.</p>

<h2><span class="num">02</span> What Regulatory Reliance Means</h2>
<p>Regulatory reliance allows an authority to take account of an assessment already conducted by another trusted regulator, rather than repeating every part of the review. For medical devices, this may include existing marketing authorizations, conformity assessments, quality audits and other regulatory evidence.</p>
<p>It is not automatic recognition. The receiving authority remains responsible for deciding whether the device can be marketed locally and whether the evidence is sufficient. National requirements continue to apply.</p>
<p>The IMDRF Playbook for Medical Device Regulatory Reliance Programs (IMDRF/GRRP WG/N89), published in February 2026, provides a framework for regulators seeking to reduce unnecessary duplication while maintaining appropriate oversight.</p>

<h2><span class="num">03</span> Which Reference Jurisdictions Does the SFDA Recognize?</h2>
<p>MDS-G-030 identifies six reference jurisdictions whose regulatory decisions and assessment evidence may be considered under the reliance approach:</p>
<div class="article-table-wrap">
<table>
  <tr><th>Jurisdiction</th><th>Reference Authority</th></tr>
  <tr><td>United States</td><td>US Food and Drug Administration (FDA)</td></tr>
  <tr><td>European Union / EEA</td><td>Relevant EEA competent authorities</td></tr>
  <tr><td>United Kingdom</td><td>Medicines and Healthcare products Regulatory Agency (MHRA)</td></tr>
  <tr><td>Canada</td><td>Health Canada</td></tr>
  <tr><td>Australia</td><td>Therapeutic Goods Administration (TGA)</td></tr>
  <tr><td>Japan</td><td>Pharmaceuticals and Medical Devices Agency (PMDA)</td></tr>
</table>
</div>

<div class="article-callout">
  <span class="article-callout-label">What This Means in Practice</span>
  <p>An approval from one of these jurisdictions is a starting point for the assessment, not proof that the product automatically qualifies. Manufacturers still need to show that the specific device and its approval route meet the SFDA&rsquo;s eligibility criteria.</p>
</div>

<h2><span class="num">04</span> Start With the Device: Does It Qualify?</h2>
<p>The SFDA expects the device to have identical technical aspects to the device authorized by the reference authority. Manufacturers should be able to demonstrate consistency in the following areas:</p>
<ul>
  <li><strong>Design:</strong> The device configuration covered by the reference authorization.</li>
  <li><strong>Manufacturing process:</strong> The manufacturing arrangements relevant to the authorized device.</li>
  <li><strong>Intended use:</strong> The intended purpose covered by the reference authorization.</li>
</ul>
<p>The manufacturer must also provide evidence that the reference authorization remains valid. The brand name alone is not enough: the manufacturer needs to establish that the device submitted to the SFDA is the same device covered by the reference approval.</p>

<div class="article-callout">
  <span class="article-callout-label">A Useful Eligibility Question</span>
  <p>Do not ask only, &ldquo;Do we already have an approval?&rdquo; Ask instead, &ldquo;Is this exact device, under this approval route and with this supporting evidence, eligible under the SFDA&rsquo;s reliance criteria?&rdquo;</p>
</div>

<h2><span class="num">05</span> Exclusions: Where Manufacturers Need to Pause</h2>
<p>MDS-G-030 does not make the reliance pathway available to every medical device or every type of regulatory approval. Review these exclusions before committing to the pathway:</p>
<ul>
  <li><strong>Predicate-equivalence approvals:</strong> Products authorized primarily through substantial equivalence to a predicate device are excluded. This is particularly relevant to US FDA 510(k) clearances. A 510(k) should not be assumed to qualify automatically; assess the actual approval basis against the SFDA guidance.</li>
  <li><strong>Self-registration or self-declaration:</strong> Routes without independent assessment by a regulatory authority or recognized third-party conformity assessment body are excluded.</li>
  <li><strong>Custom-made devices:</strong> Devices that meet the applicable custom-made definition are excluded.</li>
  <li><strong>Significant post-market safety concerns:</strong> Products associated with significant recalls, suspensions, withdrawals or other regulatory restrictions by a reference authority may be excluded.</li>
  <li><strong>Certain SaMD and AI-enabled devices:</strong> Eligibility may depend on intended use, risk, novelty, complexity and other SFDA considerations.</li>
</ul>

<div class="article-callout">
  <span class="article-callout-label">Do Not Treat This as a Tick-Box Exercise</span>
  <p>An approval from a recognized jurisdiction does not override an exclusion. Check the basis of the original decision and the product&rsquo;s regulatory history before selecting the reliance route.</p>
</div>

<h2><span class="num">06</span> What Evidence Can Manufacturers Reuse?</h2>
<p>Manufacturers may already hold technical information, quality records, risk management documentation, performance evidence and product information from earlier submissions. The practical task is to identify what can support the Saudi application and what needs to be updated or supplemented.</p>
<p>The SFDA recognizes MDSAP certificates and audit reports issued by recognized MDSAP Auditing Organizations as evidence of conformity with quality management system requirements. This can help manufacturers avoid duplicating QMS assessment activities.</p>

<div class="article-callout">
  <span class="article-callout-label">Important Distinction</span>
  <p>MDSAP evidence supports the quality management system element. It is not an exemption from the full Saudi MDMA application or other applicable local requirements.</p>
</div>

<h2><span class="num">07</span> How the Application Process Works</h2>
<p>The reliance pathway does not remove the need for an MDMA application. It changes how the SFDA can use existing regulatory evidence during review.</p>
<div class="article-table-wrap">
<table>
  <tr><th>Step</th><th>Manufacturer&rsquo;s Action</th></tr>
  <tr><td>1. Check eligibility</td><td>Review the reference approval, approval basis, device identity and relevant exclusions.</td></tr>
  <tr><td>2. Confirm classification</td><td>Determine the applicable SFDA risk classification.</td></tr>
  <tr><td>3. Prepare the evidence</td><td>Compile valid reference-approval evidence, the completed Reliance Form and required supporting documents.</td></tr>
  <tr><td>4. Submit</td><td>Apply through SFDA E-Services and address establishment and local requirements.</td></tr>
  <tr><td>5. Respond to questions</td><td>Be prepared to provide further information if requested by the SFDA.</td></tr>
</table>
</div>
<p>The SFDA may request further information depending on the device&rsquo;s novelty, complexity and risk profile. A reliance application is therefore not simply a documentation-transfer exercise.</p>

<h2><span class="num">08</span> What Does the 35&ndash;60 Working-Day Timeline Mean?</h2>
<div class="article-callout">
  <span class="article-callout-label">SFDA Reliance Review Timeline</span>
  <p><strong>35&ndash;60 working days:</strong> the specified review period for complete reliance applications across Classes A, B, C and D.</p>
  <p><strong>Potentially 35 working days:</strong> where the SFDA relies on the prior reference-authority approval instead of conducting a full independent assessment, subject to the applicable conditions.</p>
  <p>This is a review timeline, not a guaranteed approval date. It applies to complete applications and remains subject to eligibility and any additional information requests.</p>
</div>
<p>For manufacturers, regulatory timelines affect launch planning, distributor arrangements, commercial commitments and the sequence of international market entry. The timeline should therefore be treated as a planning input, not as a confirmed market authorization date.</p>

<h2><span class="num">09</span> Reliance After Market Authorization</h2>
<p>The guidance also addresses the use of information from reference authorities for post-market surveillance and regulatory oversight. Safety signals, recalls, field safety corrective actions and other regulatory developments in one market may have implications for the same device in another.</p>
<p>Reliance may help the SFDA make use of information already available from recognized authorities, but it does not transfer the manufacturer&rsquo;s responsibility for device safety or remove its Saudi post-market obligations.</p>

<h2><span class="num">10</span> Does Reliance Extend to Therapeutics and Combination Products?</h2>
<p>The pathway discussed in this article is specific to medical devices under MDS-G-030. The SFDA Drug Sector has a separate Verification and Abridged Pathways guidance (DS-G-020, Version 3.0) for eligible new chemical entities and biological medicines for human and veterinary use. The verification pathway uses approvals from both the FDA and EMA, while the abridged pathway may rely on approval from either authority. Certain categories, including blood products, advanced therapy medicinal products and veterinary vaccines, are excluded.</p>
<p>Combination products require a product-specific assessment. The SFDA has separate guidance on their classification and registration, but this should not be read as confirmation that every combination product qualifies for a reliance pathway. Manufacturers should first establish the product&rsquo;s SFDA classification and responsible sector, then check the applicable sector-specific requirements.</p>

<h2><span class="num">11</span> A Practical Pre-Submission Check</h2>
<p>Before preparing a reliance application, manufacturers should be able to answer these questions:</p>
<div class="article-table-wrap">
<table>
  <tr><th>Area to Check</th><th>Question to Resolve</th></tr>
  <tr><td>Reference approval</td><td>Is there a valid authorization from one of the six recognized jurisdictions?</td></tr>
  <tr><td>Approval basis</td><td>Was the product independently assessed, or does its route fall within an exclusion?</td></tr>
  <tr><td>Device consistency</td><td>Do design, manufacturing process and intended use match the reference-authorized device?</td></tr>
  <tr><td>Documentation</td><td>Which existing records can be reused, and what needs to be supplemented?</td></tr>
  <tr><td>Saudi requirements</td><td>Are local labeling, IFU, language, electrical and storage requirements addressed?</td></tr>
  <tr><td>Post-market readiness</td><td>Are safety monitoring and post-market arrangements appropriate for Saudi Arabia?</td></tr>
</table>
</div>

<h2><span class="num">12</span> What This Means for Manufacturers</h2>
<p>MDS-G-030 gives medical device manufacturers a reason to review their existing regulatory portfolios before preparing a new Saudi submission. The opportunity is to make better use of work already completed, while recognizing that device identity, approval basis, supporting evidence and Saudi requirements remain central to eligibility.</p>

<div class="article-callout">
  <span class="article-callout-label">Considering the Saudi Reliance Pathway?</span>
  <p>Tacticity Advisors can help manufacturers assess the appropriate regulatory route, review existing approvals, identify documentation gaps and prepare the submission package in line with applicable SFDA requirements. If you are unsure whether your technology qualifies or would like support preparing a reliance package, speak with Tacticity Advisors.</p>
</div>

<h2><span class="num">13</span> References</h2>
<ul class="article-sources">
  <li>Saudi Food and Drug Authority (SFDA). Reliance Approach for Medical Devices (MDS-G-030), Version 1.0, 9 September 2026.</li>
  <li>International Medical Device Regulators Forum (IMDRF). Playbook for Medical Device Regulatory Reliance Programs (IMDRF/GRRP WG/N89 FINAL:2026), 26 February 2026.</li>
  <li>World Health Organization (WHO). Good Reliance Practices in the Regulation of Medical Products, WHO Technical Report Series 1033, Annex 10, 2021.</li>
  <li>US Food and Drug Administration (FDA). CDRH Regulatory Reliance Portal for Medical Devices.</li>
  <li>Saudi Food and Drug Authority (SFDA). Requirements for Medical Devices Marketing Authorization (MDS-REQ 1).</li>
  <li>Saudi Food and Drug Authority (SFDA). Verification and Abridged Pathways, Drug Sector, DS-G-020-V03/170201, Version 3.0, issued 20 October 2025; implementation date 20 January 2026.</li>
  <li>Saudi Food and Drug Authority (SFDA). Guidance for Combination Products Classification and Registration, 2026.</li>
</ul>

<p><em><strong>Regulatory note:</strong> This article is intended for regulatory information and discussion. Manufacturers should consult current SFDA requirements and assess device-specific eligibility before selecting a regulatory pathway.</em></p>

<div class="article-closing">
  Regulatory Strategy is Product Strategy.
  <span class="tagline">Better Evidence. Safer Devices. A Healthier Tomorrow.</span>
</div>

    `
  },

  {
    id: "fda-to-australia-market-entry-strategy",
    title: "Can One FDA Submission Open Doors to Multiple Markets?",
    image: "assets/newsletter/fda-to-australia-market-entry-strategy.jpg",
    imagePosition: "left top",
    date: "2026-11-03",
    summary: "FDA clearance or approval does not automatically authorize sale in Australia. This guide explains how existing FDA evidence may support a TGA application for ARTG inclusion, walks through an eight-step path from FDA decision to Australian market entry, and sets out who is responsible for what.",
    content: `
<div class="article-callout">
  <span class="article-callout-label">Key Distinction</span>
  <p>FDA clearance or approval is a U.S.-specific regulatory decision; it does not automatically authorize sale in Australia. For eligible devices, specified overseas regulatory decisions and supporting evidence may support an application for inclusion in the Australian Register of Therapeutic Goods (ARTG), subject to the applicable TGA pathway and requirements.</p>
</div>

<h2><span class="num">01</span> What Is the FDA-to-Australia Regulatory Strategy?</h2>
<p>A medical device that has received FDA clearance or approval may already have a substantial body of technical and regulatory documentation behind it. When the manufacturer plans to enter Australia, the next question is how much of that work can support the Australian application.</p>
<p>The Therapeutic Goods Administration (TGA) has pathways that allow certain overseas regulatory decisions and assessments to be considered. However, the applicable requirements depend on the device, its classification and the evidence pathway.</p>
<p>For manufacturers, the work starts with reviewing the existing FDA decision, checking the evidence against Australian requirements and identifying what still needs to be addressed before applying for inclusion in the Australian Register of Therapeutic Goods (ARTG).</p>

<h2><span class="num">02</span> FDA Authorization Does Not Equal Australian Approval</h2>
<p>The FDA and TGA operate under separate regulatory systems. FDA clearance or approval does not automatically result in ARTG inclusion. Before supplying a device in Australia, the manufacturer must satisfy the applicable Australian requirements and follow the relevant ARTG process.</p>
<div class="article-table-wrap">
<table>
  <tr><th>Regulatory Area</th><th>United States (FDA)</th><th>Australia (TGA)</th></tr>
  <tr><td>Classification</td><td>FDA classification and applicable device rules</td><td>Australian medical-device classification under Schedule 2; IVD classification under Schedule 2A, as applicable</td></tr>
  <tr><td>Local representation</td><td>U.S. Agent may be relevant for foreign establishments, depending on FDA requirements</td><td>Australian Sponsor generally required for overseas manufacturers seeking ARTG inclusion</td></tr>
  <tr><td>Regulatory evidence</td><td>510(k) clearance or PMA, depending on the device and pathway</td><td>Applicable TGA evidence pathway; overseas evidence may be considered where eligible</td></tr>
  <tr><td>Labelling and IFU</td><td>Applicable FDA labelling requirements</td><td>Australian requirements and applicable Essential Principles</td></tr>
  <tr><td>Post-market</td><td>Applicable FDA post-market obligations</td><td>Applicable Australian manufacturer and Sponsor obligations</td></tr>
</table>
</div>

<h3>What this means in practice</h3>
<p>Before preparing the Australian application, the manufacturer should confirm the device&rsquo;s Australian classification, identify the applicable TGA evidence pathway, and check whether the FDA decision and supporting documentation meet the relevant requirements. Any differences in intended purpose, indications, labelling or device configuration should be assessed and documented. The manufacturer should also establish the Australian Sponsor arrangements and identify any outstanding Australian-specific requirements.</p>

<h2><span class="num">03</span> What FDA Evidence May Be Useful in Australia?</h2>
<p>An FDA submission may already contain technical and regulatory documentation that can support an Australian market-entry strategy. Before generating new evidence, manufacturers should review the existing package and determine which documents are relevant to the applicable TGA pathway.</p>
<div class="article-table-wrap">
<table>
  <tr><th>Evidence Area</th><th>What to Review in the FDA Package</th><th>What to Check for Australia</th></tr>
  <tr><td>FDA decision</td><td>510(k) clearance, PMA approval or applicable decision documentation</td><td>Confirm relevance to the applicable TGA evidence pathway</td></tr>
  <tr><td>Device description</td><td>Specifications, models, intended purpose and indications</td><td>Confirm the device and claims correspond to those proposed for Australia</td></tr>
  <tr><td>Safety and performance</td><td>Bench testing, electrical safety, biocompatibility and other applicable test reports</td><td>Identify applicable Australian requirements not adequately addressed by existing evidence</td></tr>
  <tr><td>Clinical evidence</td><td>Clinical data and literature supporting the device&rsquo;s intended use</td><td>Check whether the evidence supports the proposed Australian intended purpose and indications</td></tr>
  <tr><td>Risk management</td><td>Risk analysis, risk controls and residual-risk documentation</td><td>Review relevance and completeness against applicable requirements</td></tr>
  <tr><td>Software and cybersecurity</td><td>Software validation and cybersecurity documentation, where applicable</td><td>Identify any additional evidence or documentation needed</td></tr>
  <tr><td>Quality and manufacturing</td><td>Quality-system records and manufacturing documentation</td><td>Confirm applicable requirements and consistency with the device being supplied</td></tr>
  <tr><td>Labelling and IFU</td><td>FDA labelling and Instructions for Use</td><td>Identify changes needed for Australian requirements</td></tr>
  <tr><td>Intended population and demographic considerations</td><td>Intended population, demographics evaluated, and available safety and performance data</td><td>Assess population-specific differences and determine whether existing evidence is sufficient or additional data or justification is needed</td></tr>
</table>
</div>

<div class="article-callout">
  <span class="article-callout-label">Gap Assessment</span>
  <p>Record each evidence item as suitable for use, requiring further justification, or requiring additional work. Assign an owner and action to each identified gap.</p>
</div>

<h2><span class="num">04</span> From FDA Authorization to Australian Market Entry</h2>
<p>Obtaining FDA clearance or approval is an important milestone, but manufacturers still need to establish the appropriate regulatory route for Australia.</p>
<p>The first step is to confirm the device&rsquo;s Australian classification and identify the TGA evidence pathway that applies. The regulatory team can then determine which existing FDA documents may support the application and what additional Australian requirements need to be addressed.</p>

<h3>Step 1 &mdash; Confirm the FDA decision and device</h3>
<p>Identify the exact FDA decision and verify the device model, design configuration, intended purpose and indications it covers.</p>
<h3>Step 2 &mdash; Determine the Australian classification</h3>
<p>Classify the device under the applicable Australian rules. Do not assume the U.S. classification will be the same.</p>
<h3>Step 3 &mdash; Identify the applicable TGA evidence pathway</h3>
<p>Review the current TGA guidance to determine whether the FDA decision or supporting overseas assessment evidence can be used for the proposed application.</p>
<h3>Step 4 &mdash; Review Manufacturer Evidence requirements</h3>
<p>Determine which conformity assessment documentation is required and whether a Manufacturer Evidence identifier is needed for the device and pathway.</p>
<h3>Step 5 &mdash; Complete the evidence gap assessment</h3>
<p>Use the review in Section 03 to document evidence that can be used, documents that need further justification and requirements that remain outstanding.</p>
<h3>Step 6 &mdash; Coordinate with the Australian Sponsor</h3>
<p>Confirm the Sponsor arrangements and agree on the documentation and information required for the ARTG application.</p>
<h3>Step 7 &mdash; Prepare the ARTG application</h3>
<p>Compile the required evidence, address outstanding requirements and submit the application through the applicable process. Be prepared for any TGA assessment or audit that applies.</p>
<h3>Step 8 &mdash; Plan for post-market compliance</h3>
<p>Confirm the responsibilities of the manufacturer and Australian Sponsor for applicable reporting, recordkeeping and ongoing compliance obligations.</p>
<p>The work required at each stage depends on the device, its classification and the applicable TGA pathway.</p>

<h2><span class="num">05</span> Two Ways to Approach International Expansion</h2>

<h3>Option A: Sequential planning</h3>
<p><strong>U.S. FDA submission &rarr; Australia TGA/ARTG strategy &rarr; Other priority markets</strong></p>
<p>Companies focus on one market at a time and assess additional markets after the initial submission. While practical, this approach may identify differences in classification, evidence requirements or labelling late in the process, potentially increasing costs and rework.</p>

<h3>Option B: Multi-market evidence planning</h3>
<p>Consider international regulatory requirements early in product development to support efficient evidence planning and reduce duplication.</p>
<ul>
  <li><strong>Identify target markets:</strong> Review the regulatory requirements of priority markets, including Australia.</li>
  <li><strong>Plan evidence generation:</strong> Align design verification, validation, clinical evidence, risk management, software documentation, manufacturing records and labelling with applicable market requirements.</li>
  <li><strong>Build the FDA submission:</strong> Maintain clear records of the FDA decision, device configuration and supporting evidence.</li>
  <li><strong>Assess Australian requirements:</strong> Identify the applicable TGA pathway and determine which existing evidence may support the Australian application.</li>
  <li><strong>Address evidence gaps:</strong> Identify additional documentation, data or justification needed for each market.</li>
</ul>

<div class="article-callout">
  <span class="article-callout-label">Why Start Early?</span>
  <p>Considering Australia during product development and evidence planning can help manufacturers identify regulatory gaps early and coordinate Regulatory Affairs, Quality and manufacturing activities. Existing evidence may be reused when it relates to the same device and meets the applicable requirements; acceptance should not be assumed, and any reuse must be justified.</p>
</div>
<p>The objective is to minimise unnecessary duplication while ensuring that each target market&rsquo;s regulatory requirements are adequately addressed.</p>

<h2><span class="num">06</span> Reviewing an FDA-Cleared Device for Australia</h2>
<p>For a device with FDA 510(k) clearance, the Regulatory Affairs team identifies the applicable TGA evidence pathway and assesses the existing FDA documentation against Australian requirements. Any evidence gaps are documented, along with the additional data, documentation or justification required. This assessment supports Australian market-entry planning but does not guarantee acceptance of the evidence or ARTG inclusion.</p>
<div class="article-table-wrap">
<table>
  <tr><th>Evidence Area</th><th>Existing FDA Package to Review</th><th>TGA-Facing Action</th></tr>
  <tr><td>Device identity and intended purpose</td><td>FDA decision, indications, model/version and configuration</td><td>Confirm alignment with the proposed Australian device and intended purpose.</td></tr>
  <tr><td>Safety/performance testing</td><td>Relevant test plans, reports and conclusions</td><td>Map each report to the applicable Australian requirement; justify reuse or identify a gap.</td></tr>
  <tr><td>Clinical evidence</td><td>Clinical data, literature review and claims supported</td><td>Check relevance to Australian intended purpose and identify any additional evidence needs.</td></tr>
  <tr><td>Risk and software</td><td>Risk file, software validation and cybersecurity documentation</td><td>Check completeness, applicability and alignment with the Australian submission.</td></tr>
  <tr><td>Quality/manufacturing</td><td>Quality-system and manufacturing records</td><td>Confirm applicable requirements and consistency with the device being supplied.</td></tr>
  <tr><td>Labelling and local obligations</td><td>FDA labelling and IFU; post-market processes</td><td>Review Australian labelling, Sponsor responsibilities and post-market obligations.</td></tr>
</table>
</div>

<h2><span class="num">07</span> Responsibilities: Regulatory Affairs, Manufacturer and Sponsor</h2>
<div class="article-table-wrap">
<table>
  <tr><th>Responsibility</th><th>Typical Action / Owner</th></tr>
  <tr><td>Regulatory evidence strategy</td><td>Regulatory Affairs/consultant: identify the pathway, map FDA evidence to TGA requirements and maintain the gap assessment.</td></tr>
  <tr><td>Device and evidence control</td><td>Manufacturer: confirm device identity, design/version, evidence traceability and change-control records.</td></tr>
  <tr><td>Quality and manufacturing evidence</td><td>Manufacturer/Quality: provide applicable quality-system and manufacturing documentation and address identified gaps.</td></tr>
  <tr><td>Australian application coordination</td><td>Australian Sponsor with the manufacturer: coordinate the ARTG application and required information under the applicable arrangements.</td></tr>
  <tr><td>Post-market compliance</td><td>Manufacturer and Sponsor: define responsibilities for applicable Australian post-market and reporting obligations.</td></tr>
</table>
</div>

<h2><span class="num">08</span> Founder FAQ</h2>

<div class="article-faq-item">
  <p class="article-faq-q">Does FDA clearance automatically give access to Australia?</p>
  <p class="article-faq-a">No. FDA clearance or approval does not automatically authorize sale in Australia. The applicable Australian requirements and ARTG inclusion process must still be followed.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Can every FDA 510(k) be used for an Australian application?</p>
  <p class="article-faq-a">No. Eligibility depends on the specific FDA decision, device and applicable TGA evidence pathway. Check the current TGA criteria before relying on a 510(k) clearance.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Does FDA evidence eliminate the need to meet Australian requirements?</p>
  <p class="article-faq-a">No. Eligible overseas evidence may support an Australian application, but applicable Australian requirements including classification, Essential Principles, labelling, Sponsor arrangements and post-market obligations must still be addressed.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Does using overseas evidence eliminate TGA fees?</p>
  <p class="article-faq-a">Not necessarily. Using overseas regulatory evidence does not automatically eliminate Australian application or assessment fees. Confirm the applicable fees for the intended pathway.</p>
</div>

<h2><span class="num">09</span> Key Takeaway</h2>
<div class="article-callout">
  <span class="article-callout-label">The Practical Rule</span>
  <p>FDA clearance or approval can provide a useful starting point for Australian market entry, but it does not replace the TGA process. Manufacturers should confirm the applicable pathway, assess the existing evidence against Australian requirements and resolve identified gaps before preparing the ARTG application.</p>
</div>

<div class="article-callout">
  <span class="article-callout-label">Planning Your Next Market Move?</span>
  <p>Whether you are exploring Australia for the first time or expanding into new markets with an already authorised medical device, Tacticity Advisors can help you navigate the regulatory pathway and turn market opportunities into a clear, actionable strategy. Let&rsquo;s talk about your global expansion plans.</p>
</div>

<h2><span class="num">10</span> Primary Regulatory Resources</h2>
<ul class="article-sources">
  <li><a href="https://www.tga.gov.au/node/289428" target="_blank" rel="noopener">TGA &mdash; Using assessments from comparable overseas regulators for medical devices</a></li>
  <li><a href="https://www.tga.gov.au/products/medical-devices/manufacturing/obtain-and-maintain-regulatory-evidence/overseas-regulatory-evidence-options-medical-device-application" target="_blank" rel="noopener">TGA &mdash; Overseas regulatory evidence options for a medical device application</a></li>
  <li><a href="https://www.tga.gov.au/products/medical-devices/manufacturing/obtain-and-maintain-regulatory-evidence/australian-regulatory-evidence-options-medical-device-application" target="_blank" rel="noopener">TGA &mdash; Australian regulatory evidence options for a medical device application</a></li>
  <li><a href="https://www.tga.gov.au/resources/guidance/use-market-authorisation-evidence-comparable-overseas-regulators-and-assessment-bodies-medical-devices-including-ivds" target="_blank" rel="noopener">TGA &mdash; Detailed comparable-overseas-regulator guidance, including IVDs</a></li>
  <li><a href="https://www.legislation.gov.au/F2002B00237/latest/text" target="_blank" rel="noopener">Federal Register of Legislation &mdash; Therapeutic Goods (Medical Devices) Regulations 2002</a></li>
</ul>

<div class="article-closing">
  Regulatory Strategy is Product Strategy.
  <span class="tagline">Better Evidence. Safer Devices. A Healthier Tomorrow.</span>
</div>

    `
  },

  {
    id: "your-first-market-fda-vs-eu-mdr",
    title: "Your First Market: Why The US May Be a More Practical Starting Point for MedTech",
    image: "assets/newsletter/your-first-market-fda-vs-eu-mdr.jpg",
    date: "2026-10-16",
    summary: "Choosing a first regulatory market shapes your launch timeline, budget, evidence strategy and route to international growth. This guide compares the FDA pathway with EU MDR for startups, covering FY2027 fees, Notified Body planning, and a practical checklist for deciding which market comes first.",
    content: `
<p>Choosing your first regulatory market is more than a compliance decision. It can shape your launch timeline, regulatory budget, evidence strategy, and route to international growth. For a medical device company preparing to enter international markets, two important options are the United States and the European Union. Both offer significant commercial opportunities, but their regulatory systems work differently.</p>
<p>The <strong>US</strong> Food and Drug Administration (FDA) follows a <strong>pathway-based approach</strong> to medical device marketing authorisation. In the <strong>EU</strong>, manufacturers must demonstrate <strong>conformity</strong> with the applicable Medical Device Regulation (MDR), <strong>with Notified Body</strong> involvement required for many devices.</p>
<p>For startups and resource-constrained manufacturers, these differences matter. A suitable FDA pathway, potential small-business fee reductions, and opportunities to seek early regulatory feedback can make the US an attractive first market.</p>
<p>The EU remains an important market, but Notified Body availability, certification costs, and assessment timelines can introduce additional planning requirements for devices that require third-party assessment. The key question is not which market is universally easier, but which market offers the most practical starting point for your device, budget, and business goals.</p>

<h2><span class="num">01</span> Why Consider the US First?</h2>
<p>A clearer starting point for regulatory planning. The FDA offers several medical device marketing pathways, including:</p>
<ul>
  <li><strong>510(k):</strong> For devices that can demonstrate substantial equivalence to a legally marketed predicate device.</li>
  <li><strong>De Novo:</strong> For eligible novel, low- to moderate-risk devices without a suitable predicate.</li>
  <li><strong>Premarket Approval (PMA):</strong> For devices subject to the applicable Class III requirements.</li>
</ul>
<p>The appropriate pathway depends on the device&rsquo;s intended use, classification, characteristics, and available evidence.</p>
<p><strong>For example,</strong> a manufacturer developing a device similar to an existing legally marketed device may investigate whether a 510(k) is appropriate. A genuinely novel device may require a different regulatory strategy. Identifying the correct pathway early helps a company determine what testing, documentation, and potentially clinical evidence it needs before submission.</p>

<h3>Small-business fee reductions can ease the initial financial burden</h3>
<p>For smaller medical device manufacturers, the cost of regulatory submissions can influence when and where they launch. FDA&rsquo;s Small Business Determination (SBD) Program offers reduced fees for qualifying businesses. For fiscal year 2027, the FDA 510(k) submission fee is:</p>

<div class="article-table-wrap">
<table>
  <tr><th>Fee type</th><th>FY2027 fee</th></tr>
  <tr><td>Standard 510(k) fee</td><td>$28,653</td></tr>
  <tr><td>Qualifying small-business fee</td><td>$7,163</td></tr>
  <tr><td>Potential saving</td><td>$21,490</td></tr>
</table>
</div>

<p>These fees apply from <strong>October 1, 2026,</strong> through <strong>September 30, 2027</strong>.</p>
<p>For eligible manufacturers, the reduced fee can free up resources for testing, regulatory preparation, and commercial development. Eligibility depends on FDA&rsquo;s SBD criteria, including the relevant financial information for the business and its affiliates. Testing, quality-system activities, clinical evidence where needed, and regulatory support remain separate costs.</p>

<h3>Early FDA feedback can help answer important questions</h3>
<p>What testing will the FDA expect? Is the proposed clinical study appropriate? Are there unresolved questions about the intended use or regulatory pathway?</p>
<p>These are questions manufacturers should consider before investing heavily in a submission.</p>
<p>Through its <strong>Q-Submission</strong> Program, FDA provides mechanisms for requesting feedback and meetings on certain medical device regulatory questions. Depending on the circumstances, manufacturers can seek feedback related to proposed testing, clinical evidence, study design, and planned submissions.</p>
<p>For instance, a manufacturer developing a novel device may wish to discuss its proposed testing strategy before committing to a costly study.</p>
<p>Early feedback can help clarify important regulatory questions, although it does not guarantee clearance or remove the need to generate adequate evidence.</p>

<h3>Published review goals support more informed planning</h3>
<p>Regulatory timelines influence launch plans, financing, manufacturing, and distributor commitments.</p>
<p>FDA publishes pathway-specific review performance goals, providing a reference for planning the formal review stage. Actual review outcomes depend on the submission, the questions raised during review, and whether additional information is required.</p>
<p>It is important to distinguish <strong>FDA review time from total time to market</strong>. Product development, testing, clinical investigations where applicable, quality-system readiness, and submission preparation may take substantial time before the formal review begins.</p>
<p>The EU process also varies according to device classification, conformity assessment route, Notified Body availability, and the time needed to resolve assessment findings.</p>

<h2><span class="num">02</span> Why an EU-First Strategy May Require More Planning</h2>
<p>The EU is an important market, but manufacturers should understand the additional planning involved in demonstrating conformity with the MDR before choosing CE marking as their first international milestone.</p>

<h3>Notified Body availability can affect the plan</h3>
<p>Under the EU MDR, many devices require assessment by a designated Notified Body before CE marking. The specific requirements depend on the device&rsquo;s classification and applicable conformity assessment procedure.</p>
<p>Manufacturers must identify a Notified Body whose designation covers the relevant device and assessment activities. They must also establish the scope of the assessment and plan for the documentation review, audits where applicable, and resolution of findings. This introduces an additional dependency into the regulatory plan.</p>

<div class="article-callout">
  <span class="article-callout-label">Before You Select</span>
  <p>Before selecting a Notified Body, manufacturers should confirm that its designation and scope cover the relevant device and assessment activities.</p>
</div>

<h3>Certification timelines may be harder to predict</h3>
<p>An EU MDR certification schedule depends on several factors, including the manufacturer&rsquo;s readiness, the selected conformity assessment route, Notified Body capacity, audit scheduling, and the complexity of the technical documentation. The European Commission&rsquo;s 2025 evaluation of the MDR and IVDR examined concerns about the efficiency and predictability of the conformity assessment system.</p>
<p>These issues are relevant to manufacturers planning their first international launch, especially where revenue forecasts depend on a specific certification date.</p>
<p>However, there is no single EU certification timeline that applies to every device, and it would be misleading to claim that every MDR assessment takes longer than an FDA review.</p>

<h3>Certification costs require a broader budget</h3>
<p>Unlike FDA&rsquo;s published submission fee schedule, Notified Body charges vary according to the organisation, device, assessment scope, audit effort, and ongoing certification activities.</p>
<p>Manufacturers may also need to budget for:</p>
<ul>
  <li>Technical documentation preparation and maintenance.</li>
  <li>Clinical evaluation and additional clinical evidence where required.</li>
  <li>Quality-management-system implementation and assessment.</li>
  <li>Post-market surveillance and post-market clinical follow-up, where applicable.</li>
  <li>Regulatory support and responses to assessment findings.</li>
</ul>
<p>Some of these activities are also required for the US market. The relevant question is what additional work and expenditure are necessary to meet the applicable EU requirements.</p>

<h3>FDA documentation does not automatically satisfy EU MDR requirements</h3>
<p>A company may already have developed testing data, risk-management documentation, or clinical evidence for an FDA submission. Some of this evidence may be relevant to an EU submission, but the manufacturer must still demonstrate conformity with the applicable MDR requirements.</p>
<p>The EU MDR includes requirements relating to technical documentation, General Safety and Performance Requirements, clinical evaluation, and post-market obligations.</p>
<p>For example, a manufacturer preparing a 510(k) submission should not assume that the same documentation package, without further assessment or adaptation, will be sufficient for CE marking.</p>

<h2><span class="num">03</span> US vs EU: What Should Manufacturers Compare?</h2>

<div class="article-table-wrap">
<table>
  <tr><th>Factor</th><th>US: FDA</th><th>EU: MDR</th></tr>
  <tr><td>Regulatory route</td><td>510(k), De Novo, PMA, or another applicable route</td><td>Applicable MDR conformity assessment procedure</td></tr>
  <tr><td>Third-party assessment</td><td>FDA reviews applicable marketing submissions</td><td>Notified Body involvement required for many devices</td></tr>
  <tr><td>Submission and certification fees</td><td>Published FDA user fees; eligible small businesses may receive reductions</td><td>Notified Body charges vary by assessment and scope</td></tr>
  <tr><td>Timeline planning</td><td>Pathway-specific review goals are available <strong>6 to 9 Months (Highly predictable review clock)</strong></td><td>Certification schedule depends on the assessment route, capacity, readiness, and findings <strong>12 to 24 Months (Highly unpredictable NB backlogs)</strong></td></tr>
  <tr><td>QMS Audit Requirement</td><td><strong>Post-Market Oversight:</strong> FDA reviews the applicable premarket submission before granting clearance or approval, where required. Facility inspections may occur before or after market entry, depending on the device, facility, applicable requirements, and FDA&rsquo;s inspection priorities. They are not routinely scheduled within a fixed 1&ndash;2-year period.</td><td><strong>Pre-Market Assessment:</strong> Before issuing a CE certificate, the Notified Body conducts the required quality management system audit of the manufacturer and may audit critical suppliers where necessary. Any identified non-conformities must be adequately addressed and accepted by the Notified Body before certification can proceed.</td></tr>
  <tr><td>Regulatory Lead Role</td><td><strong>Designated Submitter:</strong> An authorized individual must sign the Truthful and Accuracy Statement.</td><td><strong>PRRC Requirement:</strong> Under Article 15 of the EU MDR, manufacturers must designate a Person Responsible for Regulatory Compliance (PRRC) to oversee specified regulatory obligations.</td></tr>
  <tr><td>Commercial considerations</td><td>Appropriate when US demand and launch priorities support the investment</td><td>Appropriate when European demand and distribution priorities support the investment</td></tr>
</table>
</div>

<p>Neither route guarantees a faster or less expensive launch. The comparison should be based on the actual device, available evidence, and total expected regulatory expenditure.</p>

<h2><span class="num">04</span> When Does the US Make Sense as the First Market?</h2>
<p>A US-first strategy may be worth prioritising when:</p>
<ul>
  <li>The device has a suitable and well-understood FDA pathway.</li>
  <li>The manufacturer has a credible testing and evidence plan.</li>
  <li>The company qualifies for applicable small-business fee reductions.</li>
  <li>The US represents a strong initial commercial opportunity.</li>
  <li>The company wants to focus its initial regulatory resources before expanding into other markets.</li>
</ul>
<p>A small manufacturer with a suitable predicate, a credible 510(k) evidence strategy, and strong US customer demand may reasonably evaluate an FDA-first approach. It should separately assess any additional requirements for subsequent EU market entry.</p>

<h2><span class="num">05</span> When Should the EU Come First?</h2>
<p>The EU may be the more practical first market if European customers represent the company&rsquo;s immediate commercial priority, distribution partnerships are already established, or the manufacturer has already prepared the necessary MDR documentation and secured a credible Notified Body assessment plan.</p>
<p>The decision should also reflect the device&rsquo;s classification and evidence requirements. Lower-risk devices that do not require Notified Body involvement may face a different regulatory planning burden from higher-risk devices that require third-party assessment.</p>
<p>The EU regulatory framework is also evolving. The European Commission&rsquo;s December 2025 proposal for targeted MDR/IVDR changes should be monitored, but proposed changes should not be treated as binding requirements until adopted and applicable.</p>

<h2><span class="num">06</span> A Simple Checklist Before Choosing Your First Market</h2>
<p>Before committing to either route, ask:</p>
<ul class="article-checklist">
  <li><span><strong>What is the intended use?</strong> Define the device&rsquo;s purpose, users, claims, and patient population.</span></li>
  <li><span><strong>Which pathway applies?</strong> Assess the likely FDA route and the applicable EU MDR classification and conformity assessment procedure.</span></li>
  <li><span><strong>Is the evidence ready?</strong> Identify available testing and clinical evidence, as well as any gaps.</span></li>
  <li><span><strong>What is the full cost?</strong> Include fees, testing, documentation, quality systems, and ongoing compliance.</span></li>
  <li><span><strong>What is the realistic timeline?</strong> Account for preparation, review or assessment, and possible additional questions.</span></li>
  <li><span><strong>Where is demand strongest?</strong> Consider customers, distributors, commercial commitments, and launch priorities.</span></li>
  <li><span><strong>Can the company support the process?</strong> Assess its regulatory expertise, funding, and ability to maintain compliance after market entry.</span></li>
</ul>
<p>These questions turn market selection into a practical business decision rather than a general debate about which regulatory system is easier.</p>

<h2><span class="num">07</span> Conclusion</h2>
<p>Choosing the first market for a medical device requires balancing regulatory readiness with commercial opportunity. For companies with a suitable FDA pathway, a credible evidence strategy, and strong US demand, the US may be a practical starting point. The EU may be more appropriate when European demand and MDR readiness support an EU-first approach.</p>

<div class="article-callout">
  <span class="article-callout-label">Bottom Line</span>
  <p>The best first market is the one that offers a credible route to regulatory compliance and sustainable commercial entry, not simply the one that appears fastest or least expensive.</p>
</div>

<h2><span class="num">08</span> Reliable Sources</h2>
<ul class="article-sources">
  <li><a href="https://www.fda.gov/industry/fda-user-fee-programs/medical-device-user-fee-amendments-mdufa-fees" target="_blank" rel="noopener">Medical Device User Fee Amendments</a></li>
  <li><a href="newsletter-article.html?id=fda-small-business-determination-guide">Small Business Determination Program</a></li>
  <li><a href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/requests-feedback-and-meetings-medical-device-submissions-q-submission-program" target="_blank" rel="noopener">Q-Submission Program, Final Guidance</a></li>
  <li><a href="https://health.ec.europa.eu/medical-devices-topics-interest/notified-bodies-medical-devices_en" target="_blank" rel="noopener">Notified Bodies for Medical Devices</a></li>
  <li><a href="https://health.ec.europa.eu/document/download/ef4d9af7-78a7-4e7f-8f78-50cdc910db93_en?filename=md_com_2025-1023-evaluation_en.pdf" target="_blank" rel="noopener">Evaluation of the MDR and IVDR</a></li>
  <li><a href="https://health.ec.europa.eu/medical-devices-new-regulations/overview_en" target="_blank" rel="noopener">MDR and IVDR Overview</a></li>
  <li><a href="https://health.ec.europa.eu/medical-devices-sector/new-regulations/guidance-mdcg-endorsed-documents-and-other-guidance_en" target="_blank" rel="noopener">MDR Guidance and MDCG Documents</a></li>
</ul>

<div class="article-closing">
  Regulatory Strategy is Product Strategy.
  <span class="tagline">Better Evidence. Safer Devices. A Healthier Tomorrow.</span>
</div>

    `
  },

  {
    id: "fda-2026-human-factors-guidance-update",
    title: "FDA's 2026 Human Factors Guidance Update: What Medical Device Manufacturers Need to Know",
    image: "assets/newsletter/fda-2026-human-factors-guidance-update.jpg",
    date: "2026-09-23",
    summary: "FDA's August 2026 update to its Human Factors and Usability Engineering guidance refreshes terminology, separates HFE development from submission content, and removes the fixed 2016 report structure in favor of risk-proportionate documentation. This guide walks through what changed, what has not, and a practical five-step review for manufacturers with an existing HFE program.",
    content: `

<div class="article-table-wrap">
<table>
  <tr><th>Area</th><th>2016 Framework</th><th>2026 Update</th><th>What It Means</th></tr>
  <tr><td>Terminology</td><td>More FDA-specific</td><td>Closer international alignment</td><td>Easier integration with existing QMS/risk/usability work.</td></tr>
  <tr><td>Report structure</td><td>Appendix A template</td><td>Risk-based submission information</td><td>More flexibility in how evidence is presented.</td></tr>
  <tr><td>Definitions</td><td>Less extensive</td><td>Expanded and clarified</td><td>Better consistency in interpretation.</td></tr>
  <tr><td>Alignment</td><td>More standalone</td><td>Closer ISO alignment</td><td>Less duplicated translation between frameworks.</td></tr>
  <tr><td>Documentation</td><td>Could feel one-size-fits-all</td><td>More proportionate to risk</td><td>Potentially less submission material for lower-risk situations.</td></tr>
  <tr><td>Core safety objective</td><td>Identify and reduce use-related risk</td><td>Retained</td><td>No fundamental change in the safety goal.</td></tr>
</table>
</div>

<h2><span class="num">01</span> What Is Human Factors Engineering?</h2>
<p>A medical device can meet technical specifications and still pose risks if users cannot operate it safely. This is where Human Factors Engineering (HFE) and Usability Engineering (UE) become critical &mdash; ensuring devices are designed for real users, real environments, and safe use. Imagine a patient at home using a medical device while tired, stressed, or in pain. The lighting may be poor, their vision or dexterity may be limited, and they may be distracted or unfamiliar with the device. Human factors engineering starts with this reality: medical devices must be designed for the people and environments in which they will actually be used.</p>

<div class="article-callout">
  <span class="article-callout-label">Definition</span>
  <p>HFE applies knowledge about human behavior, abilities, limitations, and other characteristics to the design of medical devices, systems, and tasks to achieve adequate usability.</p>
</div>

<div class="article-table-wrap">
<table>
  <tr><th>Concept</th><th>In Simple Terms</th><th>Real-Life Example</th></tr>
  <tr><td>Human behavior</td><td>What people actually do when using a device</td><td><strong>Designer expects:</strong> Users will read the manual first. <strong>Reality:</strong> Many users start pressing buttons and check the manual only when something goes wrong.</td></tr>
  <tr><td>Abilities and limitations</td><td>What users can and cannot easily see, hear, understand, remember, or physically do</td><td><strong>Designer expects:</strong> Users can easily see the buttons. <strong>Reality:</strong> In low light, a user may struggle to distinguish them.</td></tr>
  <tr><td>Design</td><td>What the device provides for users to interact with</td><td><strong>Designer expects:</strong> A red button clearly means &ldquo;STOP.&rdquo; <strong>Reality:</strong> If it looks like another control, users may press the wrong button.</td></tr>
  <tr><td>Usability</td><td>How easily and safely users can complete a task</td><td><strong>Designer expects:</strong> Users will understand the alarm. <strong>Reality:</strong> If the sound or message is unclear, they may not know what action to take.</td></tr>
</table>
</div>

<h3>Human Factors (HFE) vs. User Experience (UX)</h3>
<div class="article-table-wrap">
<table>
  <tr><th>UX Emphasis</th><th>HFE Emphasis</th></tr>
  <tr><td>Ease, satisfaction, and efficiency</td><td>Safe and effective use</td></tr>
  <tr><td>User preference and experience</td><td>Use-related risk and error prevention</td></tr>
  <tr><td>&ldquo;Is the experience good?&rdquo;</td><td>&ldquo;Can the device be used safely and effectively?&rdquo;</td></tr>
</table>
</div>

<h2><span class="num">02</span> The FDA&rsquo;s Risk-Based Approach: How FDA Applies HFE</h2>
<h3>Does Every Device Need HFE?</h3>
<p>The scope of human-factors work depends on the device, its user interface, intended users, use environment, and use-related risks. Documentation of the usability-engineering rationale should be maintained within the quality system, while the extent of evaluation and validation depends on the identified risks.</p>
<p>The FDA&rsquo;s human-factors approach is fundamentally risk-based. If a user interaction can lead to serious harm, the design should address that risk as directly as possible.</p>

<h3>Design First and Identify Critical Risks</h3>
<p>Do not rely on a warning, label, or training program when the underlying design can be improved to reduce the use-related risk.</p>

<h3>The Risk-Control Hierarchy</h3>
<ul>
  <li><strong>Inherently safe design:</strong> Eliminate or reduce the hazard through the design itself. Example: design a tube connector with a unique shape so it cannot be plugged into the wrong slot.</li>
  <li><strong>Protective measures:</strong> Use alarms, guards, interlocks, or other safety mechanisms when the hazard cannot be adequately controlled through design alone. Example: an alarm beeps if the device detects that the wrong tube has been connected.</li>
  <li><strong>Information for safety:</strong> Use labeling, instructions, or training as supporting controls where appropriate. Example: a label reminds the user to &ldquo;Check the tube before connecting.&rdquo;</li>
</ul>

<h3>A Four-Phase View</h3>
<div class="article-table-wrap">
<table>
  <tr><th>Phase</th><th>Focus</th><th>Key Question</th></tr>
  <tr><td>1. Understand</td><td>Define users &amp; environments</td><td>Who &amp; where?</td></tr>
  <tr><td>2. Critical Task</td><td>Find risky user tasks</td><td>Worst mistakes?</td></tr>
  <tr><td>3. Formative</td><td>Test &amp; refine the design</td><td>Need fixing?</td></tr>
  <tr><td>4. Validate</td><td>Test final interface</td><td>Safe to use?</td></tr>
</table>
</div>
<p>Critical-task identification is central to deciding where design controls and HFE evidence should be concentrated. It is a user task that, if performed incorrectly or not performed at all, could cause serious harm to the patient or user.</p>

<div class="article-callout">
  <span class="article-callout-label">Example</span>
  <p>For an infusion device, entering the wrong drug concentration could lead to an incorrect dose. The task of entering and confirming the concentration may therefore require focused risk analysis and evaluation.</p>
</div>

<h2><span class="num">03</span> What Specifically Changed in the 2026 Guidance?</h2>
<p>The August 2026 update does not fundamentally replace FDA&rsquo;s human factors approach. Instead, it refreshes terminology, updates documentation expectations, and separates the HFE development process from the question of what information should be submitted to FDA. For manufacturers already following the 2016 framework, the change is more about updating how the work is documented and communicated than rebuilding the entire HFE program.</p>

<h3>1. Updated Terminology and Definitions</h3>
<p>The revised guidance significantly updates its definitions section to reflect terminology used in current human factors, risk-management, and usability-engineering frameworks. The updated definitions now address concepts such as:</p>
<ul>
  <li><strong>Harm:</strong> The injury or damage that can result from using a device.</li>
  <li><strong>Normal use:</strong> How the device is expected to be used, including routine operation and reasonably foreseeable actions.</li>
  <li><strong>Residual risk:</strong> The risk that remains even after steps have been taken to reduce or control the hazard.</li>
  <li><strong>Serious harm / serious injury:</strong> Harm or injury that has a significant impact on the user and may require medical intervention or have other serious consequences.</li>
  <li><strong>Use environment:</strong> Where and under what conditions the device is actually used &mdash; a brightly lit hospital may be very different from a dimly lit bedroom.</li>
  <li><strong>Use-related risk analysis (URRA):</strong> A structured analysis used to identify and evaluate risks that can arise from how people interact with and use the device.</li>
  <li><strong>Abnormal use:</strong> The updated wording emphasizes a deliberate action or omission that departs from normal use and falls outside the manufacturer&rsquo;s reasonable ability to further reduce the associated risk through user-interface design.</li>
  <li><strong>Formative evaluation:</strong> Now described more concisely around its main purpose &mdash; using evaluation activities to identify strengths, weaknesses, and unexpected use errors so the user interface can be improved.</li>
  <li><strong>Human factors engineering:</strong> Updated to emphasize the application of knowledge about human capabilities, limitations, and characteristics when designing devices, systems, and tasks.</li>
  <li><strong>Task:</strong> The interactions a user performs with a device to achieve a desired outcome.</li>
  <li><strong>User interface:</strong> Now makes clear that interaction is not limited to physical controls or software screens. It can include displays, alarms, packaging, labeling, training materials, and device logic.</li>
</ul>
<p>The underlying HFE principles remain familiar, but companies should make sure their internal terminology and documentation are consistent with the updated FDA framework.</p>

<h3>2. HFE Development &ne; FDA Submission Content</h3>
<p>The revised Section 9 makes a clearer distinction between the HFE work performed during development and the information that needs to be submitted to the FDA.</p>
<div class="article-table-wrap">
<table>
  <tr><th>During Development</th><th>In the FDA Submission</th></tr>
  <tr><td>Risk management</td><td>Relevant HFE evidence</td></tr>
  <tr><td>Formative evaluations</td><td>Appropriate submission information</td></tr>
  <tr><td>Design optimization</td><td>Evidence supporting regulatory review</td></tr>
  <tr><td>Broader HFE documentation</td><td>Broader HFE documentation</td></tr>
</table>
</div>
<p>In simple terms, the FDA is now asking two separate questions. First, <strong>what HFE work did you do?</strong> &mdash; the documentation should show how use-related risks were identified and addressed, through risk management, HFE/UE evaluations, and design optimization. Second, <strong>what do you need to show the FDA?</strong> &mdash; the submission should contain the HFE information needed to support the regulatory review.</p>
<p>For the separate question of what HFE information should actually be submitted to FDA, the revised guidance now points manufacturers to the May 2026 guidance:</p>
<div class="article-table-wrap">
<table>
  <tr><th>FDA Guidance</th><th>Main Question</th></tr>
  <tr><td><a href="https://www.fda.gov/media/80481/download" target="_blank" rel="noopener">HFE/UE Guidance</a></td><td>How should the manufacturer approach HFE during device development?</td></tr>
  <tr><td><a href="https://www.fda.gov/media/163694/download" target="_blank" rel="noopener">HF Content Guidance</a></td><td>What HFE information should be included in the FDA submission?</td></tr>
</table>
</div>

<h3>3. Removal of the Fixed HFE Report Structure</h3>
<p>The 2016 guidance included a recommended structure for presenting HFE/UE information. The August 2026 guidance no longer uses that fixed structure. Instead of following one standard format, manufacturers should provide the right level of HFE information based on the risks associated with their device and the needs of the FDA review. This does not mean HFE work or documentation is no longer needed.</p>
<p><strong>What manufacturers should do:</strong></p>
<ul>
  <li>Continue to properly document the HFE work performed.</li>
  <li>Determine what HFE information is relevant for the specific submission.</li>
  <li>Provide enough evidence for FDA to understand how use-related risks were identified, evaluated, and addressed.</li>
</ul>

<h3>4. Alignment with QMSR</h3>
<p>The revised guidance also updates its terminology to reflect FDA&rsquo;s current quality-system framework. The 2016 guidance used terminology from the former Quality System Regulation (QSR) framework. The updated guidance reflects the current Quality Management System Regulation (QMSR) environment, which incorporates ISO 13485:2016 by reference.</p>
<div class="article-callout">
  <span class="article-callout-label">For Manufacturers, the Practical Message</span>
  <p>HFE documentation should be integrated into your current design-and-development and risk-management records, using terminology consistent with your current quality system.</p>
</div>

<h2><span class="num">04</span> What Has NOT Changed?</h2>
<p>The core safety expectations remain:</p>
<ul>
  <li>Understand users and use environments.</li>
  <li>Identify use-related hazards and critical tasks.</li>
  <li>Reduce risk through design.</li>
  <li>Conduct formative evaluation.</li>
  <li>Validate the final user interface with appropriate representative users.</li>
  <li>Maintain traceability between risks, controls, and evidence.</li>
</ul>
<div class="article-table-wrap">
<table>
  <tr><th>Core Expectation</th><th>What It Means in Practice</th></tr>
  <tr><td>Identify critical tasks</td><td>Focus on user interactions that can lead to serious harm.</td></tr>
  <tr><td>Control risks through design</td><td>Reduce use-related risk through design before relying on warnings or training.</td></tr>
  <tr><td>Use formative evaluation</td><td>Test during development so problems can be corrected before final validation.</td></tr>
  <tr><td>Validate the final interface</td><td>Use representative users and realistic tasks to evaluate the final user interface.</td></tr>
</table>
</div>
<p>Human-factors validation testing is conducted near the end of development to assess user interactions with the final user interface and identify use errors that could result in serious harm. The commonly cited benchmark of at least 15 representative users from each distinct user population remains an important planning consideration.</p>

<div class="article-callout">
  <span class="article-callout-label">Do Not Confuse &ldquo;Less Documentation&rdquo; With &ldquo;Less Safety Work&rdquo;</span>
  <p>A risk-proportionate submission may reduce what is submitted to FDA without eliminating the underlying design, risk-analysis, and usability activities needed to support safe use.</p>
</div>

<h2><span class="num">05</span> What Does This Mean for Manufacturers?</h2>
<h3>Scenario 1 &mdash; A Class II Device</h3>
<p>An integrated approach can connect user needs, use-related hazards, critical tasks, risk controls, formative evaluations, and validation evidence rather than recreating the same rationale in separate regulatory documents.</p>
<ul>
  <li>Define users, environments, and user-interface characteristics early.</li>
  <li>Connect use-related risk analysis to the broader risk-management file.</li>
  <li>Document critical tasks and the controls applied to them.</li>
  <li>Use formative testing to improve the interface.</li>
  <li>Plan validation evidence around the final user interface and representative user groups.</li>
</ul>

<h3>Scenario 2 &mdash; A Minor Device Update</h3>
<div class="article-table-wrap">
<table>
  <tr><th>Question</th><th>If Yes&hellip;</th><th>If No&hellip;</th></tr>
  <tr><td>Does the change affect the user interface?</td><td>Assess resulting use-related risks.</td><td>Document why HFE impact is limited.</td></tr>
  <tr><td>Does it introduce a new critical task?</td><td>Plan deeper evaluation and evidence as appropriate.</td><td>Existing evidence may remain relevant.</td></tr>
  <tr><td>Could a use error cause serious harm?</td><td>Strengthen risk controls and evidence.</td><td>A proportionate approach may be appropriate.</td></tr>
</table>
</div>

<h3>Scenario 3 &mdash; An Indian Startup Entering the U.S.</h3>
<p>For an Indian MedTech company already working within ISO 13485 and ISO 14971 frameworks, the 2026 alignment can make the FDA pathway easier to understand. ISO certification alone does not prove FDA compliance; however, the underlying engineering and risk-management work can provide a strong starting point for FDA-oriented HFE documentation.</p>
<p><strong>What is easier:</strong></p>
<ul>
  <li>Terminology is easier to connect with international standards.</li>
  <li>Existing quality and risk-management work can be more readily integrated into the HFE story.</li>
  <li>Submission documentation can be proportionate to the device&rsquo;s human-factors risk and the nature of the change.</li>
</ul>
<p><strong>What deserves more attention:</strong></p>
<ul>
  <li>Use-related risk analysis should be explicit and traceable.</li>
  <li>Risk controls should demonstrate how the design itself reduces use-related harm.</li>
  <li>The rationale for the amount of HFE evidence should be clear and defensible.</li>
</ul>

<h2><span class="num">06</span> Five Misconceptions</h2>

<div class="article-faq-item">
  <p class="article-faq-q">Myth: &ldquo;The 2026 update relaxed FDA requirements.&rdquo;</p>
  <p class="article-faq-a">The core safety objective remains unchanged. The main shift is toward clearer terminology, stronger alignment, and proportionate submission information.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Myth: &ldquo;A lower-risk device does not need any HFE thinking.&rdquo;</p>
  <p class="article-faq-a">Risk level can change the depth of evaluation and submission evidence, but the design should still consider users, use environment, and use-related risk.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Myth: &ldquo;A warning label can fix a confusing design.&rdquo;</p>
  <p class="article-faq-a">Warnings and training can support risk control, but they should not replace feasible design-based controls.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Myth: &ldquo;The update is only relevant to new devices.&rdquo;</p>
  <p class="article-faq-a">The updated framework is relevant to new submissions and applicable modifications; existing approved devices are not automatically re-reviewed solely because the guidance was updated.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Myth: &ldquo;ISO 13485 certification means the FDA HFE work is automatically complete.&rdquo;</p>
  <p class="article-faq-a">ISO-aligned processes provide a strong foundation, but FDA submission expectations still need to be assessed for the specific device and submission.</p>
</div>

<h2><span class="num">07</span> Tacticity&rsquo;s Practical Takeaway</h2>
<div class="article-callout">
  <span class="article-callout-label">What Should Medical Device Manufacturers Do Now?</span>
  <p>For companies that already have an HFE program based on the 2016 FDA guidance, the August 2026 revision does not mean starting over. Instead, use the update as an opportunity to review your existing documentation.</p>
</div>
<p><strong>Tacticity recommends a five-step review:</strong></p>
<ul class="article-checklist">
  <li>Review your existing HFE/UE procedures.</li>
  <li>Map your terminology to the updated FDA framework.</li>
  <li>Assess whether your URRA and critical-task documentation remain traceable.</li>
  <li>Separate development documentation from submission-specific evidence.</li>
  <li>Determine the appropriate FDA HFE submission category for upcoming submissions or modifications.</li>
</ul>

<h3>If You Are Starting Development</h3>
<ul class="article-checklist">
  <li>Establish an integrated HFE/usability engineering process alongside quality and risk management.</li>
  <li>Define intended users, use environments, and user-interface characteristics early.</li>
  <li>Identify use-related hazards and critical tasks before the interface is finalized.</li>
  <li>Plan formative evaluations during development.</li>
  <li>Define representative user groups and the validation strategy before final testing.</li>
</ul>

<h3>If You Already Have an Approved Device</h3>
<ul class="article-checklist">
  <li>Review existing HFE documentation and identify evidence supporting the current design.</li>
  <li>For future submissions or modifications, assess the impact of the change on users, user interface, and use-related risk.</li>
  <li>Use the current FDA submission guidance to determine the appropriate level of HFE information.</li>
  <li>Maintain traceability between risk analysis, design controls, usability activities, and submission evidence.</li>
</ul>

<h3>If You Are Preparing a Submission</h3>
<ul class="article-checklist">
  <li>Determine the applicable FDA human-factors submission category using the current FDA guidance.</li>
  <li>Prepare documentation proportionate to the device and its use-related risk.</li>
  <li>Ensure critical tasks, risk controls, and evaluation results are traceable.</li>
  <li>If the appropriate approach is unclear, consider an appropriate FDA pre-submission/Q-submission mechanism.</li>
</ul>

<div class="article-callout">
  <span class="article-callout-label">Need Help Assessing How This Affects Your Device?</span>
  <p>Tacticity Advisors can support manufacturers with regulatory strategy, HFE documentation review, risk-based submission planning, and FDA engagement.</p>
</div>

<h2><span class="num">08</span> Conclusion</h2>
<p>The FDA&rsquo;s August 2026 update does not change the fundamental goal of safe and effective medical-device design. Instead, it modernizes and clarifies how human factors engineering should be applied throughout device development. By updating terminology, clarifying the relationship between HFE development activities and submission content, and providing greater flexibility in documentation, the guidance reinforces a fundamental principle: HFE should not be treated as a regulatory checkbox at the end of development. It should be integrated from the outset as an engineering discipline that connects users, use environments, user interfaces, risk management, design controls, usability evaluation, and regulatory strategy.</p>
<p>Ultimately, effective HFE is not simply about demonstrating compliance: it is about building evidence that the device can be used safely and effectively by its intended users in its intended use environments.</p>

<h2><span class="num">09</span> Key Sources</h2>
<ul class="article-sources">
  <li><a href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/applying-human-factors-and-usability-engineering-medical-devices" target="_blank" rel="noopener">FDA &mdash; Applying Human Factors and Usability Engineering to Medical Devices, August 2026</a></li>
  <li><a href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/content-human-factors-information-medical-device-marketing-submissions" target="_blank" rel="noopener">FDA &mdash; Content of Human Factors Information in Medical Device Marketing Submissions, May 2026</a></li>
  <li><a href="https://www.fda.gov/medical-devices/human-factors-and-medical-devices/human-factors-premarket-information-device-design-and-documentation-processes" target="_blank" rel="noopener">FDA &mdash; Human Factors: Premarket Information</a></li>
  <li><a href="https://www.fda.gov/medical-devices/how-study-and-market-your-device/estar-program" target="_blank" rel="noopener">FDA &mdash; eSTAR Program</a></li>
</ul>

<div class="article-closing">
  Regulatory Strategy is Product Strategy.
  <span class="tagline">Better Evidence. Safer Devices. A Healthier Tomorrow.</span>
</div>

    `
  },

  {
    id: "fda-small-business-determination-guide",
    title: "FDA Small Business Determination (SBD): A Practical Guide for First-Time 510(k) Applicants",
    image: "assets/newsletter/fda-small-business-determination-guide.jpg",
    date: "2026-09-11",
    summary: "FDA's Small Business Determination program can cut 510(k) user fees by roughly 75%, but qualifying isn't automatic. This guide walks India-based first-time applicants through Form FDA 3602N, the National Taxing Authority certification requirement, realistic timelines, and a practical pre-submission checklist.",
    content: `
<div class="article-callout">
  <span class="article-callout-label">Key Distinction</span>
  <p>SBD is a company-level financial/user-fee determination. It does not determine device classification, 510(k) eligibility, substantial equivalence, or FDA clearance.</p>
</div>

<h2><span class="num">01</span> What is Small Business Determination?</h2>
<p>FDA's Small Business Determination (SBD) Program gives qualifying medical-device companies access to substantially reduced user fees for applicable FDA submissions.</p>
<p>For <strong>FY2027</strong>, an eligible small business would pay <strong>$7,163</strong> instead of <strong>$28,653</strong> for a 510(k), a potential saving of <strong>$21,490</strong>, or approximately <strong>75%</strong>. For a De Novo request, the fee would be $47,755 instead of $191,020.</p>
<p>For startups and growing medtech companies, these savings can make a meaningful difference to the cost of entering the U.S. market. However, the reduced fee is not automatic. Companies must establish their small-business qualification by submitting Form <strong>FDA 3602N</strong> (Small Business Determination Request), which captures the company's financial information, applicable affiliates, and, for eligible foreign businesses, <strong>National Taxing Authority (NTA) certification</strong>. For an India-based medical-device company, understanding Form FDA 3602N early is particularly important because obtaining the required tax-authority certification may add time to the overall process.</p>

<h3>Timing Matters</h3>
<p>SBD should be treated as an early regulatory-planning activity, not something to address immediately before submitting the 510(k) or De Novo request.</p>
<p>FDA recommends submitting evidence of small-business qualification at <strong>least 60 days</strong> before the applicable user fee is due. As a practical planning approach, an India-based company should consider starting the process approximately <strong>3 months</strong> before the planned submission.</p>

<h2><span class="num">02</span> Which SBD Benefit May Apply?</h2>
<p>Eligibility depends on the specific benefit requested. Do not treat the financial thresholds as interchangeable.</p>
<div class="article-table-wrap">
<table>
  <tr><th>Financial Threshold</th><th>Eligibility &amp; Benefit</th><th>Example &amp; Requirements</th></tr>
  <tr>
    <td>&le; $100 million</td>
    <td>Gross receipts/sales &le; $100M, including applicable affiliates. Eligible U.S. and foreign businesses may qualify for reduced FDA medical-device user fees.</td>
    <td>A company with $75M in gross receipts may qualify for the small-business 510(k) fee: $7,163 vs. $28,653 for FY2027. SBD reduces fees, not FDA's regulatory requirements.</td>
  </tr>
  <tr>
    <td>&le; $30 million</td>
    <td>Gross receipts/sales &le; $30M, including applicable affiliates. May qualify for a one-time fee waiver for the first eligible PMA, BLA, PDP, or PMR.</td>
    <td>A company with $20M in gross receipts may qualify for reduced fees and a one-time waiver. The waiver does not apply to 510(k).</td>
  </tr>
  <tr>
    <td>&le; $1 million</td>
    <td>Gross receipts/sales &le; $1M, including applicable affiliates. May qualify for an annual establishment registration fee waiver.</td>
    <td>A startup with $800K in gross receipts may qualify, subject to financial-hardship requirements.</td>
  </tr>
</table>
</div>

<div class="article-callout">
  <span class="article-callout-label">Key Note</span>
  <p>The two fees occur at different points in the FDA pathway. The user fee is tied to the premarket submission, while the establishment registration fee is an annual fee associated with registering the facility. Meeting the criteria for one does not automatically qualify a company for the other.</p>
</div>

<h2><span class="num">03</span> What Does Form FDA 3602N Require?</h2>
<p>For an India-based company, the form is easiest to understand in three parts.</p>

<h3>Section I &mdash; Business Information</h3>
<ul>
  <li>Legal business name</li>
  <li>Business address</li>
  <li>Taxpayer identification information</li>
  <li>Entity/business information</li>
  <li>Required certification and signature</li>
</ul>

<h3>Section II &mdash; Financial Information</h3>
<ul>
  <li>Gross receipts or sales for the most recent tax year</li>
  <li>Applicable affiliates</li>
  <li>Required taxpayer information</li>
  <li>Financial information converted to U.S. dollars where required</li>
</ul>

<h3>Section III &mdash; National Taxing Authority Certification</h3>
<ul>
  <li>Foreign business completes Lines 1&ndash;6</li>
  <li>National Taxing Authority completes Lines 7&ndash;12</li>
  <li>Financial and tax information is certified</li>
  <li>A separate certified Section III is required for each applicable foreign affiliate</li>
</ul>

<div class="article-callout">
  <span class="article-callout-label">Key Point &mdash; SBD Is Not the Only Route to a User-Fee Exemption</span>
  <p>Devices intended solely for <a href="https://www.fda.gov/medical-devices/premarket-submissions-selecting-and-preparing-correct-submission/medical-device-user-fees" target="_blank" rel="noopener">pediatric use</a> may qualify for applicable FDA user-fee exemptions, independent of the SBD financial thresholds.</p>
</div>

<h2><span class="num">04</span> India Reality Check: How Do You Actually Get Section III Certified?</h2>
<p>FDA requires NTA certification for a foreign business, but the FDA form does not prescribe a specific Indian officer or office. That is why the India-side coordination can feel less straightforward than the FDA portion.</p>

<h3>What should an Indian startup actually do?</h3>
<div class="article-table-wrap">
<table>
  <tr><th>Action</th><th>What to Do</th></tr>
  <tr><td>1. Start with your CA/tax professional</td><td>If your company already has one handling income-tax filings, start there.</td></tr>
  <tr><td>2. Explain the requirement</td><td>You need NTA certification of Form FDA 3602N Section III for an FDA SBD request.</td></tr>
  <tr><td>3. Identify the process</td><td>Ask for help identifying the appropriate Indian tax-authority contact/process for your records and jurisdiction.</td></tr>
  <tr><td>4. Prepare documentation</td><td>Have the relevant tax and financial information ready.</td></tr>
  <tr><td>5. Complete Lines 1&ndash;6</td><td>The foreign business completes its portion of Section III.</td></tr>
  <tr><td>6. Obtain certification</td><td>The NTA completes and certifies Lines 7&ndash;12.</td></tr>
  <tr><td>7. Submit to FDA</td><td>Submit the completed SBD request through the CDRH Portal.</td></tr>
</table>
</div>

<div class="article-callout">
  <span class="article-callout-label">Planning Estimate &mdash; Not an FDA Deadline</span>
  <p>For practical planning, allow approximately 3&ndash;4 weeks for India-side tax-authority coordination and certification. Actual timing can vary with the authority, documentation, and responsiveness. FDA does not prescribe a 3&ndash;4 week Indian certification timeline.</p>
</div>

<div class="article-callout">
  <span class="article-callout-label">Do I Need a CA?</span>
  <p>No. FDA does not require you to hire a CA. However, your existing CA/tax professional can be useful because they already understand your tax records and may help identify and coordinate the appropriate tax-authority process.</p>
</div>

<h2><span class="num">05</span> What Costs Should You Expect?</h2>
<div class="article-table-wrap">
<table>
  <tr><th>Area</th><th>Details</th></tr>
  <tr><td>FDA</td><td>No fee to submit an SBD request</td></tr>
  <tr><td>CA / tax professional</td><td>Professional fees, if used</td></tr>
  <tr><td>Translation</td><td>Where applicable</td></tr>
  <tr><td>Documentation / administration</td><td>Costs associated with obtaining supporting documentation</td></tr>
</table>
</div>

<div class="article-callout">
  <span class="article-callout-label">Keep the Distinction Clear</span>
  <p>Professional and administrative costs may apply, but unofficial payments or inducements are not an FDA requirement or a required SBD cost. Government fees and professional fees should be handled through legitimate, documented channels.</p>
</div>

<h2><span class="num">06</span> Who Is Responsible for What?</h2>
<div class="article-table-wrap">
<table>
  <tr><th>Responsibility</th><th>Typical Owner</th></tr>
  <tr><td>SBD eligibility assessment</td><td>Company / regulatory team</td></tr>
  <tr><td>Financial information</td><td>Finance / CA</td></tr>
  <tr><td>Affiliate information</td><td>Company / Finance</td></tr>
  <tr><td>NTA coordination</td><td>CA / tax professional, where used</td></tr>
  <tr><td>Section III certification</td><td>National Taxing Authority</td></tr>
  <tr><td>SBD submission</td><td>Company / authorized representative</td></tr>
  <tr><td>SBD determination</td><td>FDA</td></tr>
</table>
</div>

<h2><span class="num">07</span> When Should You Start?</h2>
<p>If an Indian MedTech company plans to claim the reduced small-business fee for its 510(k), it should start the Small Business Determination (SBD) process well in advance, aligning the Small Business Request (SBR) submission period and SBD effective period with the intended FDA submission.</p>
<p>Run the SBD workstream in parallel with regulatory strategy, predicate selection, testing, and evidence planning.</p>

<h2><span class="num">08</span> Founder FAQ</h2>

<div class="article-faq-item">
  <p class="article-faq-q">Is SBD the same as 510(k) eligibility?</p>
  <p class="article-faq-a">No. Small Business Determination (SBD) is a company-level financial/user-fee determination, while 510(k) eligibility and substantial equivalence are device-level regulatory questions.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Can a foreign or Indian medical-device company apply for SBD?</p>
  <p class="article-faq-a">Yes. Foreign businesses can apply if they meet FDA's applicable requirements, including National Taxing Authority (NTA) certification where required.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">What is Form FDA 3602N used for?</p>
  <p class="article-faq-a">Form FDA 3602N is the form used to request an FDA Small Business Determination for medical-device user-fee purposes.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">What financial information does the FDA require?</p>
  <p class="article-faq-a">The company must provide gross receipts or sales for the most recent tax year, along with information on applicable affiliates as required for the eligibility calculation.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Do affiliates count toward SBD eligibility?</p>
  <p class="article-faq-a">Yes. Applicable affiliates must be included when determining the company's gross receipts or sales for SBD eligibility.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Who completes and certifies Section III of Form FDA 3602N?</p>
  <p class="article-faq-a">The foreign business completes its portion, while the National Taxing Authority completes and certifies the applicable authority section.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Where do I submit the Small Business Request?</p>
  <p class="article-faq-a">The Small Business Request (SBR) is submitted electronically through the CDRH Portal.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">What happens after I submit the SBR?</p>
  <p class="article-faq-a">FDA reviews the request and, if the company qualifies, issues a Small Business Decision number. This supports the company's use of the applicable reduced or waived user fee.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Does SBD reduce FDA's regulatory requirements?</p>
  <p class="article-faq-a">No. SBD affects user-fee eligibility only. It does not reduce requirements for device safety, performance, testing, documentation, or demonstrating substantial equivalence.</p>
</div>
<div class="article-faq-item">
  <p class="article-faq-q">Can I submit my 510(k) first and obtain SBD later?</p>
  <p class="article-faq-a">Companies planning to use the reduced fee should obtain the applicable Small Business Decision number before relying on that reduced fee. Waiting until after submission can create unnecessary fee and timing risks.</p>
</div>

<h2><span class="num">09</span> Quick Checklist for an India-Based First-Time 510(k) Applicant</h2>
<ul class="article-checklist">
  <li>Confirm the SBD benefit you are seeking</li>
  <li>Check the applicable financial threshold</li>
  <li>Review applicable affiliates and gather the most recent tax-year financial information</li>
  <li>Complete Form FDA 3602N &mdash; Sections I &amp; II</li>
  <li>Complete the company portion of Section III</li>
  <li>Submit form for NTA certification</li>
  <li>Submit the SBD request through the CDRH Portal</li>
</ul>

<h2><span class="num">10</span> Key Takeaway</h2>
<div class="article-callout">
  <span class="article-callout-label">The Practical Rule</span>
  <p>For an India-based medical-device company, SBD is a financial/user-fee determination, not a device approval. The critical additional step is coordinating National Taxing Authority certification of Section III. Start early, involve your tax professional where useful, and obtain the FDA Small Business Decision before relying on the reduced 510(k) fee.</p>
</div>

<h2><span class="num">11</span> Sources</h2>
<ul class="article-sources">
  <li><a href="https://www.fda.gov/medical-devices/premarket-submissions-selecting-and-preparing-correct-submission/reduced-or-waived-medical-device-user-fees-small-business-determination-sbd-program" target="_blank" rel="noopener">FDA Small Business Determination (SBD) Program</a></li>
  <li><a href="https://www.fda.gov/regulatory-information/search-fda-guidance-documents/medical-device-user-fee-small-business-qualification-and-determination" target="_blank" rel="noopener">Guidance Document</a></li>
  <li><a href="https://www.fda.gov/industry/fda-user-fee-programs/medical-device-user-fee-amendments-mdufa-fees" target="_blank" rel="noopener">User Fee Amendments (MDUFA)</a></li>
  <li><a href="https://www.fda.gov/media/187962/download" target="_blank" rel="noopener">Form FDA 3602N</a></li>
</ul>

<div class="article-closing">
  Regulatory Strategy is Product Strategy.
  <span class="tagline">Better Evidence. Safer Devices. A Healthier Tomorrow.</span>
</div>

    `
  }

];
