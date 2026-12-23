/* MyKSM public starter — six small interactive examples.
   The other 51 slots intentionally have no preview and render an empty state. */
(function () {
  const P = {};
  const ic = (name, size = 16) =>
    `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  const addClick = (root, selector, fn) => root.querySelectorAll(selector).forEach((el) => el.addEventListener('click', (e) => fn(e, el)));
  const setHTML = (el, text) => { if (el) el.textContent = text; };

  P.button = {
    html: `
      <div class="p-stack p-button-demo">
        <div class="p-row p-row--center">
          <button type="button" class="c-btn primary" data-p-publish>发布作品</button>
          <button type="button" class="c-btn secondary" data-p-toast="已保存为草稿">存草稿</button>
          <button type="button" class="c-btn outline" data-p-toast="已复制链接">复制链接</button>
          <button type="button" class="c-btn ghost" data-p-toast="已关闭">取消</button>
        </div>
        <div class="p-row"><span class="p-label">尺寸</span>
          <button type="button" class="c-btn primary sm" data-p-toast="小号按钮">一起发布</button>
          <button type="button" class="c-btn secondary sm" data-p-toast="中号按钮">保存修改</button>
          <button type="button" class="c-btn outline" data-p-toast="大号按钮">开始创作</button>
          <button type="button" class="c-btn outline icon" data-p-toast="打开通知" aria-label="通知">${ic('bell', 18)}</button>
        </div>
        <div class="p-row"><span class="p-label">状态</span>
          <button type="button" class="c-btn danger" data-p-toast="已删除草稿">删除草稿</button>
          <button type="button" class="c-btn outline is-loading" aria-busy="true" disabled><span class="c-spinner"></span>上传中</button>
          <button type="button" class="c-btn outline" disabled>禁用</button>
          <button type="button" class="c-btn ghost" data-p-toast="已收藏">收藏</button>
        </div>
      </div>
      <p class="p-caption">点「发布作品」体验加载态；这是一套 public starter 示例。</p>`,
    bind(root) {
      addClick(root, '[data-p-toast]', (e, b) => window.showToast(b.dataset.pToast, 'success'));
      const pub = root.querySelector('[data-p-publish]');
      let busy = false;
      pub.addEventListener('click', () => {
        if (busy) return;
        busy = true; const original = pub.innerHTML;
        pub.classList.add('is-loading'); pub.setAttribute('aria-busy', 'true'); pub.disabled = true;
        pub.innerHTML = '<span class="c-spinner"></span>发布中';
        setTimeout(() => {
          busy = false; if (!pub.isConnected) return;
          pub.classList.remove('is-loading'); pub.removeAttribute('aria-busy'); pub.disabled = false; pub.innerHTML = original;
          window.showToast('发布成功 · 已同步到 3 个群组', 'success');
        }, 1100);
      });
    }
  };

  P.checkbox = {
    html: `
      <div class="p-panel">
        <label class="p-checkrow p-checkrow--all"><input type="checkbox" class="p-check" data-p-all><span><b>同步到所有已加入的群组</b><small>更新会在下一次打开时生效</small></span></label>
        <label class="p-checkrow"><input type="checkbox" class="p-check" data-p-item value="午夜电台" checked><span><b>午夜电台</b><small>成员 1,204</small></span></label>
        <label class="p-checkrow"><input type="checkbox" class="p-check" data-p-item value="山鬼同好会" checked><span><b>山鬼同好会</b><small>成员 328</small></span></label>
        <label class="p-checkrow"><input type="checkbox" class="p-check" data-p-item value="雨天写生社"><span><b>雨天写生社</b><small>成员 96</small></span></label>
        <label class="p-checkrow is-disabled"><input type="checkbox" class="p-check" disabled><span><b>Comicafe 官方</b><small>你已经是成员，无法取消</small></span></label>
        <div class="p-foot"><span>已选择 <strong data-p-out>2</strong> 项</span><span>点标签也能勾选</span></div>
      </div>`,
    bind(root) {
      const all = root.querySelector('[data-p-all]'), items = [...root.querySelectorAll('[data-p-item]')], out = root.querySelector('[data-p-out]');
      const paint = () => {
        const n = items.filter((i) => i.checked).length;
        out.textContent = String(n);
        all.checked = n === items.length; all.indeterminate = n > 0 && n < items.length;
      };
      all.addEventListener('change', () => { items.forEach((i) => i.checked = all.checked); paint(); });
      items.forEach((i) => i.addEventListener('change', paint));
      paint();
    }
  };

  P.switch = {
    html: `
      <div class="p-panel">
        <div class="p-switchrow"><span><b>评论</b><small>允许群组成员在作品下留言</small></span><button type="button" class="p-switch" role="switch" aria-checked="true" aria-label="评论" data-p-switch><span></span></button></div>
        <div class="p-switchrow"><span><b>新消息提醒</b><small>只在有 @ 提及时通知我</small></span><button type="button" class="p-switch" role="switch" aria-checked="true" aria-label="新消息提醒" data-p-switch><span></span></button></div>
        <div class="p-switchrow"><span><b>自动播放</b><small>仅在 Wi-Fi 环境下</small></span><button type="button" class="p-switch" role="switch" aria-checked="false" aria-label="自动播放" data-p-switch><span></span></button></div>
        <div class="p-switchrow"><span><b>实验性功能</b><small>由群主开启后可用</small></span><button type="button" class="p-switch" role="switch" aria-checked="true" aria-label="实验性功能" data-p-switch disabled><span></span></button></div>
      </div>
      <p class="p-caption" data-p-out>3 项已开启</p>`,
    bind(root) {
      const out = root.querySelector('[data-p-out]');
      const paint = () => setHTML(out, `${root.querySelectorAll('[data-p-switch][aria-checked="true"]').length} 项已开启`);
      addClick(root, '[data-p-switch]', (e, b) => {
        if (b.disabled) return;
        b.setAttribute('aria-checked', String(b.getAttribute('aria-checked') !== 'true')); paint();
      });
      paint();
    }
  };

  P.badge = {
    html: `
      <div class="p-badge-demo">
        <div class="p-badge-bar">
          <button type="button" class="p-iconbtn" aria-label="通知：3 条未读" data-p-bell>${ic('bell', 20)}<span class="c-badge" data-p-count>3</span></button>
          <button type="button" class="p-iconbtn" aria-label="消息：有新内容">${ic('message', 20)}<span class="c-badge">1</span></button>
          <button type="button" class="c-btn primary sm" data-p-add>收到一条新消息</button>
          <button type="button" class="c-btn outline sm" data-p-read>全部已读</button>
        </div>
        <div class="p-badge-tags"><span class="tag">已同步</span><span class="tag tag--orange">NEW</span><span class="tag">草稿</span><span class="tag">待审核</span><span class="tag">有变更</span></div>
        <p class="p-caption">点按钮体验未读数：超过 99 自动折成 99+，全部已读后消失。</p>
      </div>`,
    bind(root) {
      let n = 3; const count = root.querySelector('[data-p-count]'), bell = root.querySelector('[data-p-bell]');
      const paint = () => {
        setHTML(count, n > 99 ? '99+' : String(n));
        count.classList.toggle('is-hidden', n === 0);
        bell.setAttribute('aria-label', n ? `通知：${n > 99 ? '超过 99' : n} 条未读` : '通知：没有未读');
      };
      root.querySelector('[data-p-add]').addEventListener('click', () => { n++; paint(); });
      root.querySelector('[data-p-read]').addEventListener('click', () => { n = 0; paint(); });
      paint();
    }
  };

  P.tabs = {
    html: `
      <div class="p-tabs">
        <div class="p-tablist" role="tablist" aria-label="作品详情标签">
          <button type="button" class="p-tab is-active" role="tab" aria-selected="true" aria-controls="p-tab-panel" id="p-tab-info" data-p-tab="info" tabindex="0">作品信息</button>
          <button type="button" class="p-tab" role="tab" aria-selected="false" aria-controls="p-tab-panel" id="p-tab-comments" data-p-tab="comments" tabindex="-1">评论 <em>2</em></button>
          <button type="button" class="p-tab" role="tab" aria-selected="false" aria-controls="p-tab-panel" id="p-tab-history" data-p-tab="history" tabindex="-1">更新记录</button>
        </div>
        <div class="p-tabpanel" id="p-tab-panel" role="tabpanel" aria-labelledby="p-tab-info" data-p-tabpanel></div>
      </div>`,
    bind(root) {
      const tabs = [...root.querySelectorAll('.p-tab')], panel = root.querySelector('[data-p-tabpanel]');
      const content = {
        info: '<div class="p-tabcard"><span class="p-tabthumb"></span><div><b>把 AI 拉进同一张画布</b><p>类型：笔记 · 免费 · 所属群组：午夜电台</p><small>AI 参与：部分由 AI 修饰</small></div></div>',
        comments: '<div class="p-tabcomment"><span class="p-ava">K</span><div><b>Kumo</b><p>这个转场看得很舒服，封面也一路飞进去了。</p></div></div><div class="p-tabcomment"><span class="p-ava">阿</span><div><b>阿盐</b><p>标题可以再短一点。</p></div></div>',
        history: '<ul class="p-tabhistory"><li><i></i><span><b>修改了封面</b><small>2 分钟前</small></span></li><li><i></i><span><b>调整了摘要</b><small>今天 09:12</small></span></li></ul>'
      };
      const activate = (btn) => {
        tabs.forEach((t) => { const on = t === btn; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
        panel.innerHTML = content[btn.dataset.pTab]; panel.setAttribute('aria-labelledby', btn.id);
      };
      tabs.forEach((t) => t.addEventListener('click', () => activate(t)));
      root.querySelector('.p-tablist').addEventListener('keydown', (e) => {
        const i = tabs.indexOf(document.activeElement); if (i < 0) return;
        if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) e.preventDefault();
        if (e.key === 'ArrowRight') { const n = tabs[(i + 1) % tabs.length]; n.focus(); activate(n); }
        if (e.key === 'ArrowLeft') { const n = tabs[(i - 1 + tabs.length) % tabs.length]; n.focus(); activate(n); }
        if (e.key === 'Home') { tabs[0].focus(); activate(tabs[0]); }
        if (e.key === 'End') { tabs[tabs.length - 1].focus(); activate(tabs[tabs.length - 1]); }
      });
      activate(tabs[0]);
    }
  };

  P.toast = {
    html: `
      <div class="p-toast-demo">
        <div class="p-toast-mock" role="group" aria-label="提示示例">
          <span class="p-toast-ico">${ic('check', 16)}</span><span class="p-toast-copy"><b>已保存到草稿箱</b><small>刚刚</small></span><button type="button" class="p-toast-act" data-p-toast-action>查看</button><button type="button" class="p-toast-x" data-p-toast-x aria-label="关闭提示">${ic('x', 14)}</button>
        </div>
        <div class="p-toast-btns"><button type="button" class="c-btn primary sm" data-p-toast-demo="success">保存成功</button><button type="button" class="c-btn outline sm" data-p-toast-demo="undo">撤销一次删除</button><button type="button" class="c-btn outline sm" data-p-toast-demo="danger">网络错误</button></div>
        <p class="p-caption">点按钮会在页面右下角弹出一条真正的 toast；它是 public starter 的示例。</p>
      </div>`,
    bind(root) {
      const mock = root.querySelector('.p-toast-mock');
      root.querySelector('[data-p-toast-x]').addEventListener('click', () => { mock.classList.add('is-closed'); window.showToast('已关闭示例提示'); });
      root.querySelector('[data-p-toast-action]').addEventListener('click', () => { mock.classList.remove('is-closed'); window.showToast('已复制链接', 'success'); });
      const kinds = { success: ['已保存到草稿箱', 'success'], undo: ['已删除 1 篇草稿', 'info'], danger: ['发布失败，请检查网络', 'danger'] };
      addClick(root, '[data-p-toast-demo]', (e, b) => {
        const k = kinds[b.dataset.pToastDemo] || kinds.success; window.showToast(k[0], k[1]);
        if (b.dataset.pToastDemo === 'undo') mock.classList.remove('is-closed');
      });
    }
  };

  window.PREVIEWS = P;
})();
