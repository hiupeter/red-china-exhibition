/* ==========================================================================
   展播站统计：访问量 + 作品点赞
   数据保存在 Abacus 免费计数服务（https://abacus.jasoncameron.dev），跨访客共享。
   · 访问量：同一浏览器会话只计 1 次（sessionStorage 记录）
   · 点赞：每台设备对每件作品只计 1 次（localStorage 记录），服务端只做累加
   · 所有请求进入限速队列：相邻请求间隔 >= 500ms、并发 <= 5，
     避免触发 30 次/10 秒的限流；被限流时自动退避重试
   · 任一请求失败都不阻塞页面，界面保留原数字，用户可再次点击重试
   ========================================================================== */
(function (global) {
  'use strict';

  var BASE = 'https://abacus.jasoncameron.dev';
  var REMOTE = { views: 'visits', likes: 'likes' }; // 远程计数器名称
  var GAP = 500;          // 相邻两次请求的最小启动间隔（毫秒）
  var MAX_CONC = 5;       // 同时进行中的请求上限
  var TIMEOUT = 9000;     // 单次请求超时（毫秒）
  var CACHE_TTL = 60000;  // 作品点赞数本地缓存有效期（毫秒）
  var MAX_RETRY = 4;      // 被限流（429）后的最大重试次数

  function readJSON(store, key) {
    try { return JSON.parse(store.getItem(key) || 'null'); } catch (e) { return null; }
  }

  function writeJSON(store, key, value) {
    try { store.setItem(key, JSON.stringify(value)); } catch (e) { /* 隐私模式或空间不足时忽略 */ }
  }

  function create(config) {
    var ns = encodeURIComponent(config.namespace);
    var storageKey = config.storageKey || ('exhibit-stats:' + config.namespace);
    var viewKey = storageKey + ':viewed';

    var local = readJSON(global.localStorage, storageKey) || {};
    if (!local.likes || typeof local.likes !== 'object') local.likes = {};
    if (!local.cache || typeof local.cache !== 'object') local.cache = {};

    var counts = {};                       // 作品 id -> 已确认的点赞数
    var totals = { views: null, likes: null };
    var listeners = [];
    var inflight = {};                     // 作品 id -> { job, promise }
    var highQueue = [];
    var lowQueue = [];
    var activeCount = 0;
    var lastStart = 0;
    var pauseUntil = 0;
    var timer = null;

    function persist() { writeJSON(global.localStorage, storageKey, local); }

    function emit(kind, id) {
      for (var i = 0; i < listeners.length; i++) {
        try { listeners[i](kind, id); } catch (e) { /* 界面回调异常不影响统计 */ }
      }
    }

    /* ------------------------------ 限速队列 ------------------------------ */

    function schedule(ms) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(pump, Math.max(15, ms));
    }

    function pump() {
      timer = null;
      if (Date.now() < pauseUntil) { schedule(pauseUntil - Date.now()); return; }
      while ((highQueue.length || lowQueue.length) && activeCount < MAX_CONC && Date.now() - lastStart >= GAP) {
        start(highQueue.length ? highQueue.shift() : lowQueue.shift());
      }
      if ((highQueue.length || lowQueue.length) && activeCount < MAX_CONC) {
        schedule(Math.max(GAP - (Date.now() - lastStart), pauseUntil - Date.now()));
      }
    }

    function enqueue(path, high) {
      var job = { path: path, tries: 0 };
      job.promise = new Promise(function (resolve, reject) {
        job.resolve = resolve;
        job.reject = reject;
      });
      if (high) highQueue.push(job); else lowQueue.push(job);
      if (!timer) pump();
      return job;
    }

    function request(path) {
      var opts = { method: 'GET', cache: 'no-store' };
      var timeoutId = 0;
      if (typeof global.AbortController === 'function') {
        var ctrl = new global.AbortController();
        opts.signal = ctrl.signal;
        timeoutId = setTimeout(function () { ctrl.abort(); }, TIMEOUT);
      }
      return fetch(BASE + path, opts).then(function (res) {
        if (timeoutId) clearTimeout(timeoutId);
        if (res.status === 404) return { status: 404, value: null };
        if (!res.ok) {
          var err = new Error('HTTP ' + res.status);
          err.status = res.status;
          throw err;
        }
        return res.json().then(function (data) {
          return { status: res.status, value: data && typeof data.value === 'number' ? data.value : null };
        });
      }, function (err) {
        if (timeoutId) clearTimeout(timeoutId);
        throw err;
      });
    }

    function start(job) {
      activeCount++;
      lastStart = Date.now();
      request(job.path).then(function (res) {
        activeCount--;
        job.resolve(res);
        pump();
      }, function (err) {
        activeCount--;
        if (err && err.status === 429 && job.tries < MAX_RETRY) {
          job.tries++;
          pauseUntil = Date.now() + 3000 * job.tries;
          highQueue.unshift(job);          // 被限流：退回队首，等窗口过去再试
        } else {
          job.reject(err);
        }
        pump();
      });
    }

    /* --------------------------- 点赞数（单作品） --------------------------- */

    function cachedValue(id) {
      var c = local.cache[id];
      if (c && typeof c.v === 'number' && Date.now() - (c.t || 0) < CACHE_TTL) return c.v;
      return null;
    }

    function storeCount(id, value) {
      counts[id] = value;
      local.cache[id] = { v: value, t: Date.now() };
      persist();
      emit('like', id);
    }

    function getCount(id) {
      if (typeof counts[id] === 'number') return counts[id];
      var cached = cachedValue(id);
      return cached === null ? null : cached;
    }

    function promote(id) {
      var rec = inflight[id];
      if (!rec) return;
      var idx = lowQueue.indexOf(rec.job);
      if (idx !== -1) {
        lowQueue.splice(idx, 1);
        highQueue.push(rec.job);
        if (!timer) pump();
      }
    }

    function getLikes(id, high) {
      if (typeof counts[id] === 'number') return Promise.resolve(counts[id]);
      var cached = cachedValue(id);
      if (cached !== null) { counts[id] = cached; return Promise.resolve(cached); }
      if (inflight[id]) {
        if (high === true) promote(id);
        return inflight[id].promise;
      }
      var job = enqueue('/get/' + ns + '/like-' + encodeURIComponent(id), high === true);
      var rec = { job: job };
      rec.promise = job.promise.then(function (res) {
        delete inflight[id];
        var v = res.status === 404 ? 0 : (typeof res.value === 'number' ? res.value : 0);
        storeCount(id, v);
        return v;
      }, function (err) {
        delete inflight[id];
        throw err;
      });
      inflight[id] = rec;
      return rec.promise;
    }

    function prefetch(ids) {
      (ids || []).forEach(function (id) {
        if (typeof counts[id] === 'number' || cachedValue(id) !== null) return;
        getLikes(id, false).catch(function () { /* 单件失败不影响其它作品 */ });
      });
    }

    /* --------------------------- 访问量与总点赞数 --------------------------- */

    function fetchTotal(key) {
      return enqueue('/get/' + ns + '/' + (REMOTE[key] || key), true).promise.then(function (res) {
        var v = res.status === 404 ? 0 : (typeof res.value === 'number' ? res.value : 0);
        totals[key] = v;
        emit(key === 'views' ? 'views' : 'likes-total');
        return v;
      });
    }

    function trackView() {
      var seen = false;
      try { seen = !!global.sessionStorage.getItem(viewKey); } catch (e) { seen = false; }
      if (seen) return fetchTotal('views');
      return enqueue('/hit/' + ns + '/' + REMOTE.views, true).promise.then(function (res) {
        try { global.sessionStorage.setItem(viewKey, '1'); } catch (e) { /* 忽略 */ }
        var v = typeof res.value === 'number' ? res.value : 0;
        totals.views = v;
        emit('views');
        return v;
      });
    }

    function loadTotals() {
      return fetchTotal('likes');
    }

    /* -------------------------------- 点赞 -------------------------------- */

    function isLiked(id) {
      return !!local.likes[id];
    }

    function like(id) {
      if (isLiked(id)) return Promise.reject(new Error('already-liked'));
      return enqueue('/hit/' + ns + '/like-' + encodeURIComponent(id), true).promise.then(function (res) {
        var v = typeof res.value === 'number' ? res.value : null;
        local.likes[id] = true;
        persist();
        if (v !== null) {
          counts[id] = v;
          local.cache[id] = { v: v, t: Date.now() };
          persist();
          emit('like', id);
        }
        emit('liked', id);
        // 再给站点总点赞数 +1；即便这一步失败，本次点赞也已经生效
        return enqueue('/hit/' + ns + '/' + REMOTE.likes, true).promise.then(function (r2) {
          if (typeof r2.value === 'number') {
            totals.likes = r2.value;
            emit('likes-total');
          }
          return v;
        }, function () {
          if (typeof totals.likes === 'number') {
            totals.likes += 1;
            emit('likes-total');
          }
          return v;
        });
      });
    }

    function onChange(fn) {
      if (typeof fn === 'function') listeners.push(fn);
    }

    return {
      namespace: config.namespace,
      trackView: trackView,
      loadTotals: loadTotals,
      prefetch: prefetch,
      getLikes: getLikes,
      getCount: getCount,
      isLiked: isLiked,
      like: like,
      getTotals: function () { return { views: totals.views, likes: totals.likes }; },
      onChange: onChange
    };
  }

  global.ExhibitStats = { create: create };
})(window);
