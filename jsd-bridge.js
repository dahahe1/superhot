/*
 * jsDelivr bridge.
 *
 * jsDelivr serves a GitHub repo only while one commit holds at most 50 MB, and
 * only files under 20 MB. jsd_mirror.py therefore spreads a game over several
 * orphan commits ("shards") and splits big files into numbered pieces. This
 * script runs first on every page of the game and maps each request for a
 * file of the original folder layout to the shard that really holds it:
 * fetch, XMLHttpRequest, media/script/image src, workers and page navigation.
 *
 * The page is loaded with <base href> pointing at the home shard, so every
 * relative URL of the game resolves to <prefix>@<home>/<path>. A path that
 * the manifest lists elsewhere is sent there; a split file is downloaded
 * piece by piece and handed over as one stream.
 */
(function () {
  'use strict';
  if (window.__jsdBridge) return;

  var M = {"refs":[null,"f1f3aea1e68a6a747750328bbe739d45114181ce","fa38ff67f09d7fb6556b285deffb29edcbb79351","dc90295ca8d7b9fc62dec3c569af623be9f6273d","e450cded743beb258a29b0ef14643f359d99645b","90bc76378cdb836da7f4e31f3dd8c3155b84c126","cbfeba1e8c092425983ffd87f44f5bf834ea147b","df7aa66543361a8e3803714966dc36801cb01309","b06f7ba11b4cd0580ee0e33214e7311f168d727e","2fff4bcab2595d0e2da0be3d03a325959fcf80bc","75036a07303b4f81cf44a3f3dde16bc247a6bf0b","290037734c28d926510e1d347f6a66fc46392f09","9c0c2ac92a6bca5f20f4c457f990f45452bebbbc","b03cf0f1c794ce3bfcbde7697c8444e648962674","dcb9866cdc0c970e1fb63bd3657d7192075db256","31da1a42531ef3acc8ceef076a08a008ded34bb1","321f230d8323af83019bcfe496ad60d25b2780fb","3fe33f2a157bd3413412011a15bfeafa05cfb7ed","b21831105d7dd4c3888ba59ec64d46e639c8dddc","3950d3e69b3e2bbd17a40e7532d53385830725fa","7cbb7a1bebe61511a62a6c80964d2e2c355748bb","0b574d6466ffb1a1ace833c32d4327320f57e330","97c307ed22ea0117564660f676d66528b700197c","b6f922a5d68c31529662918b1859e57e9629aa7b","7b902fe25500a6dad00ce1e1f079863822259734","862a5ae834a6343976e5264b1d598b2e88213a5e","aa6857e116b769c0f59a994797385ebc16018987","37e69adb53ea9dbfc22fc70f78bf83ed26707507","fe6c61b5c5f2f151038b17673b83567e42acd309","a46e765dcbcc387e825c0d4b4d4d763a4ced2fed"],"files":{"Build/SuperHotWebPort.data.gz":[[1,"Build/SuperHotWebPort.data.gz~00",18874368],[1,"Build/SuperHotWebPort.data.gz~01",18874368],[2,"Build/SuperHotWebPort.data.gz~02",18874368],[2,"Build/SuperHotWebPort.data.gz~03",18874368],[3,"Build/SuperHotWebPort.data.gz~04",18874368],[3,"Build/SuperHotWebPort.data.gz~05",18874368],[4,"Build/SuperHotWebPort.data.gz~06",18874368],[4,"Build/SuperHotWebPort.data.gz~07",18874368],[5,"Build/SuperHotWebPort.data.gz~08",18874368],[5,"Build/SuperHotWebPort.data.gz~09",18874368],[6,"Build/SuperHotWebPort.data.gz~10",18874368],[6,"Build/SuperHotWebPort.data.gz~11",18874368],[7,"Build/SuperHotWebPort.data.gz~12",18874368],[7,"Build/SuperHotWebPort.data.gz~13",18874368],[8,"Build/SuperHotWebPort.data.gz~14",18874368],[8,"Build/SuperHotWebPort.data.gz~15",18874368],[9,"Build/SuperHotWebPort.data.gz~16",18874368],[9,"Build/SuperHotWebPort.data.gz~17",18874368],[10,"Build/SuperHotWebPort.data.gz~18",18874368],[10,"Build/SuperHotWebPort.data.gz~19",18874368],[11,"Build/SuperHotWebPort.data.gz~20",18874368],[11,"Build/SuperHotWebPort.data.gz~21",18874368],[12,"Build/SuperHotWebPort.data.gz~22",18874368],[12,"Build/SuperHotWebPort.data.gz~23",18874368],[13,"Build/SuperHotWebPort.data.gz~24",18874368],[13,"Build/SuperHotWebPort.data.gz~25",18874368],[14,"Build/SuperHotWebPort.data.gz~26",18874368],[14,"Build/SuperHotWebPort.data.gz~27",18874368],[15,"Build/SuperHotWebPort.data.gz~28",18874368],[15,"Build/SuperHotWebPort.data.gz~29",18874368],[16,"Build/SuperHotWebPort.data.gz~30",18874368],[16,"Build/SuperHotWebPort.data.gz~31",18874368],[17,"Build/SuperHotWebPort.data.gz~32",18874368],[17,"Build/SuperHotWebPort.data.gz~33",18874368],[18,"Build/SuperHotWebPort.data.gz~34",18874368],[18,"Build/SuperHotWebPort.data.gz~35",18874368],[19,"Build/SuperHotWebPort.data.gz~36",18874368],[19,"Build/SuperHotWebPort.data.gz~37",18874368],[20,"Build/SuperHotWebPort.data.gz~38",18874368],[20,"Build/SuperHotWebPort.data.gz~39",18874368],[21,"Build/SuperHotWebPort.data.gz~40",18874368],[21,"Build/SuperHotWebPort.data.gz~41",18874368],[22,"Build/SuperHotWebPort.data.gz~42",18874368],[22,"Build/SuperHotWebPort.data.gz~43",18874368],[23,"Build/SuperHotWebPort.data.gz~44",18874368],[23,"Build/SuperHotWebPort.data.gz~45",18874368],[24,"Build/SuperHotWebPort.data.gz~46",18874368],[24,"Build/SuperHotWebPort.data.gz~47",18874368],[25,"Build/SuperHotWebPort.data.gz~48",18874368],[25,"Build/SuperHotWebPort.data.gz~49",18874368],[26,"Build/SuperHotWebPort.data.gz~50",18874368],[26,"Build/SuperHotWebPort.data.gz~51",18874368],[27,"Build/SuperHotWebPort.data.gz~52",18874368],[27,"Build/SuperHotWebPort.data.gz~53",18874368],[28,"Build/SuperHotWebPort.data.gz~54",18874368],[1,"Build/SuperHotWebPort.data.gz~55",2630158]],"Build/SuperHotWebPort.framework.js.gz":1,"Build/SuperHotWebPort.loader.js":0,"Build/SuperHotWebPort.wasm.gz":28,"Build/embedded-resources.js":0,"StreamingAssets/AttractSceneClipH264.mp4":[[28,"StreamingAssets/AttractSceneClipH264.mp4~00",12100965],[29,"StreamingAssets/AttractSceneClipH264.mp4~01",12100964]],"StreamingAssets/Events-SPRH.0-0E4F819A.man":0,"StreamingAssets/IDENT.mp4":29,"StreamingAssets/Movies/ss.mp4":1,"StreamingAssets/Movies/ss10.mp4":1,"StreamingAssets/Movies/ss11.mp4":1,"StreamingAssets/Movies/ss2.mp4":1,"StreamingAssets/Movies/ss3.mp4":1,"StreamingAssets/Movies/ss5.mp4":2,"StreamingAssets/Movies/ss8.mp4":3,"StreamingAssets/SaveIcon.png":0,"StreamingAssets/unity5trailer_short.mp4":4,"index.html":0},"gunzip":["Build/SuperHotWebPort.data.gz","Build/SuperHotWebPort.framework.js.gz","Build/SuperHotWebPort.wasm.gz"]};

  var script = document.currentScript;
  var where = /^(.*?@)([^\/?#]+)\//.exec(script && script.src || '');
  if (!where) {
    console.error('[jsd] cannot tell which commit this page was loaded from');
    return;
  }
  var PREFIX = where[1];
  var HOME = where[2];
  // The page's own address (set by the host site). Code that resolves paths
  // against location.href or document.URL instead of <base> lands here.
  var ROOT = typeof window.__jsdRoot === 'string' ? window.__jsdRoot : null;
  // The page's folder inside the game, when the host could not put it in the
  // page's address (a site opened from a file cannot change it).
  var SUB = typeof window.__jsdSub === 'string' ? window.__jsdSub : '';
  var refs = M.refs.map(function (r) { return r || HOME; });
  var files = M.files;
  var gunzip = {};
  (M.gunzip || []).forEach(function (p) { gunzip[p] = true; });
  var own = Object.prototype.hasOwnProperty;
  var noop = function () {};

  function encodePath(p) {
    return p.split('/').map(encodeURIComponent).join('/');
  }

  function cdnUrl(shard, path) {
    return PREFIX + refs[shard] + '/' + encodePath(path);
  }

  function absolute(u) {
    try { return new URL(String(u), document.baseURI).href; } catch (e) { return null; }
  }

  // Path inside the game for a URL that points into this repo, else null.
  function gamePath(u) {
    var a = absolute(u);
    var p;
    if (!a) return null;
    if (a.indexOf(PREFIX) === 0) {
      var rest = a.slice(PREFIX.length);
      var slash = rest.indexOf('/');
      if (slash < 0) return null;
      p = rest.slice(slash + 1);
    } else if (ROOT && a.indexOf(ROOT) === 0) {
      p = SUB + a.slice(ROOT.length);
    } else {
      return null;
    }
    p = p.replace(/[?#].*$/, '');
    try { p = decodeURIComponent(p); } catch (e) {}
    if (p === '' || p.charAt(p.length - 1) === '/') p += 'index.html';
    return p;
  }

  function lookup(p) {
    return p !== null && own.call(files, p) ? files[p] : undefined;
  }

  // A single file in one shard that the browser can fetch as it is.
  function directUrl(p, e) {
    return typeof e === 'number' && !gunzip[p] ? cdnUrl(e, p) : null;
  }

  var TYPES = {
    wasm: 'application/wasm', js: 'text/javascript', mjs: 'text/javascript',
    json: 'application/json', html: 'text/html', css: 'text/css', txt: 'text/plain',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif',
    svg: 'image/svg+xml', ico: 'image/x-icon', mp4: 'video/mp4', webm: 'video/webm',
    ogg: 'audio/ogg', mp3: 'audio/mpeg', wav: 'audio/wav', ttf: 'font/ttf', otf: 'font/otf',
    woff: 'font/woff', woff2: 'font/woff2', zip: 'application/zip'
  };

  function typeOf(p) {
    var ext = (/\.([a-z0-9]+)$/i.exec(p) || [])[1];
    return (ext && TYPES[ext.toLowerCase()]) || 'application/octet-stream';
  }

  var nativeFetch = window.fetch.bind(window);

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // jsDelivr sometimes fails the first request for a file it has not cached yet.
  function fetchPiece(url, tries) {
    return nativeFetch(url, { credentials: 'omit' }).then(function (r) {
      if (!r.ok && r.status !== 404 && tries > 1) {
        return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      }
      if (!r.ok) throw new Error('[jsd] ' + url + ': HTTP ' + r.status);
      return r;
    }, function (err) {
      if (tries > 1) return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      throw err;
    });
  }

  function piecesOf(p, e) {
    return typeof e === 'number' ? [[e, p]] : e;
  }

  // One Response for a file spread over one or more pieces. The next piece
  // starts downloading while the current one is being read.
  function joined(p, e, method, onProgress) {
    var pieces = piecesOf(p, e);
    var total = 0;
    var known = true;
    pieces.forEach(function (x) { if (typeof x[2] === 'number') total += x[2]; else known = false; });
    var headers = { 'Content-Type': typeOf(gunzip[p] ? p.replace(/\.gz$/i, '') : p) };
    if (known && !gunzip[p]) headers['Content-Length'] = String(total);
    if (method === 'HEAD') {
      return Promise.resolve(new Response(null, { status: 200, headers: headers }));
    }
    function open(i) { return fetchPiece(cdnUrl(pieces[i][0], pieces[i][1]), 3); }
    var loaded = 0;
    return open(0).then(function (first) {
      var reader = first.body.getReader();
      var nextIndex = 1;
      var next = pieces.length > 1 ? open(1) : null;
      if (next) next.catch(noop);
      var body = new ReadableStream({
        pull: function (ctl) {
          return reader.read().then(function step(chunk) {
            if (!chunk.done) {
              loaded += chunk.value.byteLength;
              if (onProgress) onProgress(loaded, known ? total : 0);
              ctl.enqueue(chunk.value);
              return;
            }
            if (nextIndex >= pieces.length) { ctl.close(); return; }
            return next.then(function (r) {
              nextIndex++;
              next = nextIndex < pieces.length ? open(nextIndex) : null;
              if (next) next.catch(noop);
              reader = r.body.getReader();
              return reader.read().then(step);
            });
          });
        },
        cancel: function (why) { return reader.cancel(why).catch(noop); }
      });
      var stream = gunzip[p] ? body.pipeThrough(new DecompressionStream('gzip')) : body;
      return new Response(stream, { status: 200, statusText: 'OK', headers: headers });
    });
  }

  var blobCache = {};
  function blobUrl(p, e, onProgress) {
    if (!blobCache[p]) {
      blobCache[p] = joined(p, e, 'GET', onProgress)
        .then(function (r) { return r.blob(); })
        .then(function (b) { return URL.createObjectURL(b); });
      blobCache[p].catch(function () { delete blobCache[p]; });
    }
    return blobCache[p];
  }

  // "bytes=a-b" of a request, or null.
  function rangeOf(input, init) {
    var h = (init && init.headers) || (input && input.headers);
    if (!h) return null;
    var v = typeof h.get === 'function' ? h.get('Range') : (h.Range || h.range);
    var m = /^bytes=(\d+)-(\d*)$/.exec(String(v || '').trim());
    return m ? [Number(m[1]), m[2] ? Number(m[2]) : Infinity] : null;
  }

  // A byte range of a split file: only the pieces it covers, each with a Range
  // request of its own (a whole piece if the server ignores Range).
  function ranged(p, e, first, last) {
    var pieces = piecesOf(p, e);
    var total = 0;
    pieces.forEach(function (x) { total += x[2]; });
    last = Math.min(last, total - 1);
    if (first > last) {
      return Promise.resolve(new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } }));
    }
    var parts = [];
    var start = 0;
    pieces.forEach(function (x) {
      var end = start + x[2] - 1;
      if (end >= first && start <= last) {
        var a = Math.max(first, start) - start, b = Math.min(last, end) - start;
        var whole = a === 0 && b === x[2] - 1;
        parts.push((whole ? fetchPiece(cdnUrl(x[0], x[1]), 3)
          : nativeFetch(cdnUrl(x[0], x[1]), { credentials: 'omit', headers: { Range: 'bytes=' + a + '-' + b } }))
          .then(function (r) {
            if (r.status !== 206 && r.status !== 200) throw new Error('[jsd] ' + x[1] + ': HTTP ' + r.status);
            return r.arrayBuffer().then(function (buf) {
              return r.status === 206 ? new Uint8Array(buf) : new Uint8Array(buf, a, b - a + 1);
            });
          }));
      }
      start = end + 1;
    });
    return Promise.all(parts).then(function (chunks) {
      var out = new Uint8Array(last - first + 1);
      var at = 0;
      chunks.forEach(function (c) { out.set(c, at); at += c.length; });
      return new Response(out, { status: 206, headers: {
        'Content-Type': typeOf(p), 'Content-Length': String(out.length),
        'Content-Range': 'bytes ' + first + '-' + last + '/' + total } });
    });
  }

  /* ---- fetch ---- */
  window.fetch = function (input, init) {
    var isRequest = typeof Request !== 'undefined' && input instanceof Request;
    var url = isRequest ? input.url : String(input);
    var method = String((init && init.method) || (isRequest && input.method) || 'GET').toUpperCase();
    var p = method === 'GET' || method === 'HEAD' ? gamePath(url) : null;
    var e = lookup(p);
    if (e === undefined) return nativeFetch(input, init);
    var range = method === 'GET' && typeof e !== 'number' && !gunzip[p] ? rangeOf(input, init) : null;
    if (range) return ranged(p, e, range[0], range[1]);
    var direct = directUrl(p, e);
    if (direct) {
      var o = {};
      for (var k in init || {}) o[k] = init[k];
      if (isRequest) {
        if (!o.headers) o.headers = input.headers;
        if (!o.signal) o.signal = input.signal;
        if (!o.cache) o.cache = input.cache;
      }
      o.method = method;
      o.mode = 'cors';
      o.credentials = 'omit';
      return nativeFetch(direct, o);
    }
    return joined(p, e, method);
  };

  /* ---- XMLHttpRequest ---- */
  var XHR = XMLHttpRequest.prototype;
  var xOpen = XHR.open, xSend = XHR.send, xHeader = XHR.setRequestHeader;

  XHR.open = function (method, url) {
    var args = Array.prototype.slice.call(arguments);
    this.__jsd = null;
    var p = /^(GET|HEAD)$/i.test(method) ? gamePath(url) : null;
    var e = lookup(p);
    if (e !== undefined) {
      var direct = directUrl(p, e);
      if (direct) args[1] = direct;
      else this.__jsd = { p: p, e: e, args: args, headers: [] };
    }
    return xOpen.apply(this, args);
  };

  XHR.setRequestHeader = function (name, value) {
    if (this.__jsd) this.__jsd.headers.push([name, value]);
    return xHeader.apply(this, arguments);
  };

  XHR.send = function (body) {
    var job = this.__jsd;
    if (!job) return xSend.apply(this, arguments);
    this.__jsd = null;
    var xhr = this;
    var fire = function (type, loaded, total) {
      try {
        xhr.dispatchEvent(new ProgressEvent(type, { lengthComputable: total > 0, loaded: loaded || 0, total: total || 0 }));
      } catch (e) {}
    };
    fire('loadstart', 0, 0);
    blobUrl(job.p, job.e, function (loaded, total) { fire('progress', loaded, total); }).then(function (u) {
      var args = job.args.slice();
      args[1] = u;
      args[2] = true;
      xOpen.apply(xhr, args);
      job.headers.forEach(function (h) { try { xHeader.call(xhr, h[0], h[1]); } catch (e) {} });
      xSend.call(xhr, body);
    }, function (err) {
      console.error(err);
      fire('error', 0, 0);
      fire('loadend', 0, 0);
    });
  };

  /* ---- src properties set from script ---- */
  function mapUrl(value, apply) {
    var p = gamePath(value);
    var e = lookup(p);
    if (e === undefined) return apply(value);
    var direct = directUrl(p, e);
    if (direct) return apply(direct);
    blobUrl(p, e).then(apply, function (err) { console.error(err); apply(value); });
  }

  function hookSrc(proto) {
    var d = proto && Object.getOwnPropertyDescriptor(proto, 'src');
    if (!d || !d.set) return;
    Object.defineProperty(proto, 'src', {
      configurable: true,
      enumerable: d.enumerable,
      get: d.get,
      set: function (v) {
        var el = this;
        mapUrl(v, function (u) { d.set.call(el, u); });
      }
    });
  }

  [window.HTMLMediaElement, window.HTMLSourceElement, window.HTMLScriptElement, window.HTMLImageElement]
    .forEach(function (C) { if (C) hookSrc(C.prototype); });

  var setAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (String(name).toLowerCase() === 'src' &&
        (this instanceof HTMLMediaElement || this instanceof HTMLSourceElement ||
         this instanceof HTMLScriptElement || this instanceof HTMLImageElement)) {
      this.src = value;
      return;
    }
    return setAttr.apply(this, arguments);
  };

  /* ---- workers: a worker script on another origin has to start from a blob ---- */
  if (window.Worker) {
    var NativeWorker = window.Worker;
    var Bridged = function (url, options) {
      var p = gamePath(url);
      if (p === null) return new NativeWorker(url, options);
      var e = lookup(p);
      var target = (e !== undefined && directUrl(p, e)) || absolute(url);
      var code = options && options.type === 'module'
        ? 'import ' + JSON.stringify(target) + ';'
        : 'importScripts(' + JSON.stringify(target) + ');';
      return new NativeWorker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })), options);
    };
    Bridged.prototype = NativeWorker.prototype;
    window.Worker = Bridged;
  }

  /* ---- page navigation ---- */
  // The page itself lives on the host site, not on jsDelivr (which serves HTML
  // as plain text), so a link to another page of the game has to be loaded by
  // the bridge. The site provides __jsdOpen for that; on its own the bridge
  // rewrites the current document.
  var current = window.__jsdPage || absolute('index.html');

  function withBase(html, pageUrl) {
    var tag = '<base href="' + pageUrl.replace(/[^\/]*$/, '').replace(/"/g, '&quot;') + '">';
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + tag; }) : tag + html;
  }

  // Any URL of a game page -> the same page on the home commit.
  function pageUrl(url) {
    var p = gamePath(url);
    var u = new URL(absolute(url));
    return PREFIX + HOME + '/' + encodePath(p) + u.search + u.hash;
  }

  function openPage(url) {
    url = pageUrl(url);
    var host = null;
    try { host = window.parent !== window && window.parent.__jsdOpen; } catch (e) {}
    if (typeof host === 'function') { host(window, url); return; }
    var u = new URL(url);
    var page = u.href.replace(/[?#].*$/, '');
    window.fetch(page).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (html) {
      try {
        history.replaceState(null, '', new URL(u.search + u.hash, location.href).href);
      } catch (e) {}
      window.__jsdPage = url;
      current = url;
      document.open();
      document.write(withBase(html, page));
      document.close();
    }).catch(function (err) { console.error('[jsd] could not open ' + url, err); });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    var raw = a.getAttribute('href');
    if (raw.charAt(0) === '#') {
      // With <base> pointing elsewhere, "#x" would leave the page.
      ev.preventDefault();
      location.hash = raw;
      return;
    }
    if (gamePath(a.href) === null) return;
    ev.preventDefault();
    openPage(a.href);
  }, true);

  if (window.navigation && window.navigation.addEventListener) {
    window.navigation.addEventListener('navigate', function (ev) {
      if (!ev.cancelable || ev.defaultPrevented || ev.hashChange || ev.downloadRequest) return;
      if (ev.navigationType === 'traverse') return;
      if (ev.destination && ev.destination.sameDocument) return;
      if (ev.navigationType === 'reload') {
        ev.preventDefault();
        openPage(current);
        return;
      }
      var url = ev.destination && ev.destination.url;
      if (!url || gamePath(url) === null) return;
      ev.preventDefault();
      openPage(url);
    });
  }

  window.__jsdBridge = {
    prefix: PREFIX,
    home: HOME,
    path: gamePath,
    url: function (u) {
      var p = gamePath(u), e = lookup(p);
      return e === undefined ? u : directUrl(p, e);
    },
    open: openPage
  };
})();
