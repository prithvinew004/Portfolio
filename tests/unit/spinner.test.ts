import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Loading from "../../app/loading";
import Spinner from "../../components/ui/spinner";

test("the route fallback renders an accessible loading status on the server", () => {
  const html = renderToStaticMarkup(createElement(Loading));

  assert.match(html, /role="status"/);
  assert.match(html, /Loading portfolio/);
  assert.match(html, /width:40px;height:40px/);
});

test("the arc reports clamped progress and treats a non-finite value as indeterminate", () => {
  const progress = renderToStaticMarkup(createElement(Spinner, {
    variant: "arc",
    value: 110,
    label: "Uploading file",
  }));
  const pending = renderToStaticMarkup(createElement(Spinner, {
    variant: "arc",
    value: Infinity,
    label: "Uploading file",
  }));

  assert.match(progress, /role="progressbar"/);
  assert.match(progress, /aria-label="Uploading file"/);
  assert.match(progress, /aria-valuenow="100"/);
  assert.match(progress, /stroke-dasharray="100 100"/);
  assert.match(pending, /role="status"/);
  assert.doesNotMatch(pending, /aria-valuenow/);
});

test("the legacy camelCase variant renders the same markup as its current name", () => {
  const legacy = renderToStaticMarkup(createElement(Spinner, { type: "orbitDots" }));
  const current = renderToStaticMarkup(createElement(Spinner, { variant: "orbit-dots" }));

  assert.equal(legacy, current);
  assert.match(legacy, /aria-hidden="true"/);
});
