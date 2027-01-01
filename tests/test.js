const {test}=require("node:test"),assert=require("node:assert/strict"),{renderMarkdown,standalone}=require("../app.js");
test("heading outline",()=>{const r=renderMarkdown("# Title\n## Section");assert.equal(r.outline.length,2);assert.ok(r.html.includes('id="section-2"'));});
test("escapes raw markup",()=>{const r=renderMarkdown("<script>alert(1)</script>");assert.ok(r.html.includes("&lt;script&gt;"));assert.ok(!r.html.includes("<script>"));});
test("list",()=>assert.ok(renderMarkdown("- A\n- B").html.includes("<li>B</li>")));
test("table",()=>assert.ok(renderMarkdown("| A | B |\n| --- | --- |\n| x | y |").html.includes("<td>y</td>")));
test("fence",()=>assert.ok(renderMarkdown("```\n<x>\n```").html.includes("<pre><code>&lt;x&gt;</code></pre>")));
test("export",()=>assert.ok(standalone("# A").startsWith("<!doctype html>")));
