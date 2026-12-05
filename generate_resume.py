import subprocess
import os
import re
import pypdf

ROOT = os.path.dirname(os.path.abspath(__file__))

def build_resume():
    html_content = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Mayur Gangireddy - Resume</title>
<style>
  @page { size: A4; margin: 9mm 12mm 8mm 12mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Charter", "Georgia", "Times New Roman", serif; font-size: 10pt; line-height: 1.26; color: #111; }
  a { color: #1d4ed8; text-decoration: underline; text-decoration-color: #93c5fd; text-decoration-thickness: 1.5px; text-underline-offset: 2px; }
  .name { text-align: center; font-size: 22pt; font-weight: 700; letter-spacing: .01em; }
  .contact { text-align: center; font-size: 9pt; margin-top: 3px; white-space: nowrap; }
  .contact .sep { margin: 0 5px; color: #555; }
  h2 { font-size: 13pt; font-weight: 600; margin: 9px 0 3px; padding-bottom: 1px; border-bottom: 1px solid #333; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .item { margin-top: 5px; }
  .item:first-of-type { margin-top: 2px; }
  .t { font-weight: 700; }
  .t .links { font-weight: 400; }
  .d { white-space: nowrap; }
  .sub { font-style: italic; }
  ul { margin: 2px 0 0; padding-left: 17px; }
  li { margin: 1.5px 0; }
  li::marker { font-size: 9pt; }
  .skills div { margin: 1.5px 0; }
</style>
</head>
<body>

<div class="name">Mayur Gangireddy</div>
<div class="contact">
  Hyderabad, India &middot; Open to remote<span class="sep">|</span><span style="white-space:nowrap">+91 6281192139</span><span class="sep">|</span><a href="mailto:mayurgangereddy12345@gmail.com">mayurgangereddy12345@gmail.com</a><span class="sep">|</span><a href="http://www.linkedin.com/in/mayur-gangireddy">LinkedIn</a><span class="sep">|</span><a href="https://github.com/gangireddymayur">GitHub</a><span class="sep">|</span><a href="https://portfolio-steel-six-n4cc8s07o5.vercel.app">Portfolio</a>
</div>

<h2>Experience</h2>

<div class="item">
  <div class="row"><span class="t">Machine Learning &amp; Full-Stack Engineer</span><span class="d">Jan 2026 &ndash; Present</span></div>
  <div class="row"><span class="sub">Bharat Smart Services, Hyderabad</span></div>
  <ul>
    <li>Built <b>NerveNet</b>, a Claude-based data assistant sold to enterprise clients: customer IDs are tokenized server-side before the LLM sees them, and a <b>read-only SQL gateway on MCP</b> lets staff query live billing data in plain English.</li>
    <li>Engineer on the <a href="https://play.google.com/store/apps/details?id=in.coral.met">Bharat Smart Services</a> utility app (React, Capacitor), <b>500K+ downloads, 4.0&#9733; from 1.6K reviews</b>; wrote native Java USB-serial drivers for IR meter dongles and camera OCR reading capture.</li>
    <li>Built <a href="https://play.google.com/store/apps/details?id=com.bharat.smarthome">Bharat Smart Home</a>, an IoT energy app (1K+ downloads, 5.0&#9733;); I own the <b>App Store and Play Store releases</b> for both apps.</li>
    <li>Led NILM energy disaggregation on 5-second smart-meter data: <b>XGBoost</b> beat CNNs and Transformers, reaching <b>96% F1 on geysers</b> and <b>~85%</b> on AC, fridge and washing machine.</li>
  </ul>
</div>

<div class="item">
  <div class="row"><span class="t">Internships</span><span class="d">Nov 2023 &ndash; Apr 2025</span></div>
  <div class="sub">EY GDS &times; AICTE: MERN modules with REST APIs and JWT auth &middot; Acmegrade: Java Android apps with SQLite</div>
</div>

<h2>Projects</h2>

<div class="item">
  <div class="row"><span class="t">Mock Interviewer: Voice AI Interviewer with Scored Feedback <span class="links">| <a href="https://github.com/gangireddymayur/mock-interviewer">GitHub</a></span></span></div>
  <div class="sub">LangGraph, LangChain, LlamaIndex, Ollama (Qwen3 8B), FastAPI, faster-whisper, Kokoro TTS, Docker</div>
  <ul>
    <li>Interviews out loud from a resume and job description: a <b>LangGraph</b> state machine pauses for each spoken answer, asks follow-ups and resumes from a SQLite checkpoint.</li>
    <li>Evaluated the LLM judge before trusting it: <b>23 of 24</b> answer pairs ranked correctly (<b>Spearman 0.93</b>); ships with Docker.</li>
  </ul>
</div>

<div class="item">
  <div class="row"><span class="t">LeafLens: On-Device Plant Disease Detection <span class="links">| <a href="https://github.com/gangireddymayur/leaflens">GitHub</a> &middot; <a href="https://github.com/gangireddymayur/leaflens/releases/latest">Android APK</a></span></span></div>
  <div class="sub">PyTorch, MobileNetV3, ONNX Runtime, React, Capacitor (iOS &amp; Android)</div>
  <ul>
    <li>Trained a disease classifier in PyTorch, exported it to ONNX and shipped it inside an iOS and Android app that works fully offline.</li>
    <li>The lab-trained model fell to 27% on real-world photos; retraining on mixed data lifted it to <b>69% top-1 (90% top-3)</b> on held-out photos.</li>
  </ul>
</div>

<div class="item">
  <div class="row"><span class="t">Plant Health RAG: Cited Q&amp;A with Honest Refusals <span class="links">| <a href="https://github.com/gangireddymayur/plant-health-rag">GitHub</a></span></span></div>
  <div class="sub">Python, Embeddings, Chroma, Ollama, unittest, GitHub Actions</div>
  <ul>
    <li>Answers questions over 141 Wikipedia articles on crop diseases with numbered citations, fully local, and refuses when the articles lack the answer.</li>
    <li>Evaluated on a 153-question test set: the right passage ranked in the top 5 for <b>94%</b> of questions, <b>92% answer accuracy</b>, and only <b>1 of 29</b> unanswerable questions answered.</li>
  </ul>
</div>

<div class="item">
  <div class="row"><span class="t">Chhupan Chhupai: LLM Agents Playing Hide and Seek <span class="links">| <a href="https://github.com/gangireddymayur/chhupan-chhupai">GitHub</a> &middot; <a href="https://gangireddymayur.github.io/chhupan-chhupai/">Demo video</a></span></span></div>
  <div class="sub">JavaScript, HTML Canvas, Ollama (qwen3 8B &amp; 14B), Python, GitHub Actions</div>
  <ul>
    <li>Two local LLM agents choose via structured JSON, remember past rounds and speak their thoughts; the game's rules decide who sees whom.</li>
    <li>Evaluated over <b>1,300 headless rounds</b> with 95% confidence intervals: the 8B hider was found in <b>72%</b> of rounds vs <b>42%</b> for a random hider; the 14B hider in <b>20%</b> vs <b>80%</b> for the 8B.</li>
  </ul>
</div>

<h2>Technical Skills</h2>
<div class="skills">
  <div><b>Languages:</b> Python, TypeScript, JavaScript, Java, Kotlin, SQL, Dart</div>
  <div><b>Machine Learning:</b> PyTorch, ONNX Runtime, XGBoost, Scikit-Learn, YOLOv8, OpenCV</div>
  <div><b>LLMs &amp; Agents:</b> LangGraph, LangChain, LlamaIndex, RAG, Embeddings, Vector Search, LLM Evaluation, MCP, Ollama, Speech (Whisper, TTS)</div>
  <div><b>Backend &amp; Data:</b> Node.js, Express, FastAPI, REST APIs, PostgreSQL, MySQL, SQLite, DuckDB, Firebase</div>
  <div><b>Mobile &amp; Web:</b> Android (Java, Kotlin, Jetpack Compose), Capacitor, iOS WidgetKit, Flutter, React, Tailwind CSS</div>
  <div><b>Tools:</b> Git, GitHub Actions, Docker, Linux, Xcode, Android Studio, App Store Connect, Google Play Console</div>
</div>

<h2>Education &amp; Achievements</h2>
<div class="item">
  <div class="row"><span class="t">Sphoorthy Engineering College, Hyderabad</span><span class="d">2021 &ndash; 2025</span></div>
  <div class="sub">B.Tech, Computer Science &amp; Engineering (AI &amp; ML)</div>
  <ul>
    <li><b>Grand Finalist</b>, Smart India Hackathon 2022 (Ministry of Education)</li>
    <li><b>micro1 Certified</b> Senior Mobile Developer (Nov 2026)</li>
  </ul>
</div>

</body>
</html>
"""

    html_path = os.path.join(ROOT, "public", "resume.html")
    with open(html_path, "w") as f:
        f.write(html_content)

    output_pdf = os.path.join(ROOT, "public", "Mayur_Gangireddy_Resume.pdf")
    root_pdf = os.path.join(ROOT, "Mayur_Gangireddy_Resume.pdf")

    cmd = [
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "--headless",
        "--disable-gpu",
        "--run-all-compositor-stages-before-draw",
        f"--print-to-pdf={output_pdf}",
        "--no-pdf-header-footer",
        f"file://{html_path}"
    ]

    subprocess.run(cmd, capture_output=True, text=True)

    # Replace the headless-browser Creator/Producer stamp with clean document metadata
    writer = pypdf.PdfWriter(clone_from=output_pdf)
    writer.metadata = None
    writer.add_metadata({
        "/Title": "Mayur Gangireddy - Resume",
        "/Author": "Mayur Gangireddy",
        "/Subject": "Software Engineer - AI/ML, Full-Stack & Mobile",
        "/Keywords": "Software Engineer, AI/ML, LangGraph, LangChain, LlamaIndex, RAG, Python, TypeScript, React, Android, MCP",
        "/Creator": "Mayur Gangireddy",
        "/Producer": "Mayur Gangireddy",
    })
    with open(output_pdf, "wb") as f:
        writer.write(f)
    subprocess.run(["cp", output_pdf, root_pdf])

    reader = pypdf.PdfReader(output_pdf)
    print("Page count:", len(reader.pages))
    print("--- EXTRACTED TEXT STREAM ---")
    print(reader.pages[0].extract_text()[:1600])

build_resume()
