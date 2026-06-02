/* =====================================================
 * 隠り沼 · 自定义脚本
 * 控制台彩蛋 + 主题色动态调整
 * ===================================================== */
(function () {
  'use strict';

  // 控制台 ASCII 彩蛋
  if (typeof console !== 'undefined' && console.log) {
    var banner = [
      '%c   _     _ _                      _',
      '  | |__ | | __ ___  _ __ ___ ___ | |',
      "  | '_ \\| |/ /' _ \\| '__/ _ V _ \\| |",
      '  | | | |   <| (_) | | |  __/ (_) |_|',
      '  |_| |_|_|\\_\\\\___/|_|  \\___|\\___/(_)',
      '',
      '         隠 り 沼  ·  こ も り ぬ',
      '         带上幻想去冒险',
      ''
    ].join('\n');
    console.log(banner, 'color:#ff7ac6;font-family:monospace;font-size:12px;text-shadow:0 0 6px #ff7ac6;');
  }

  // 让 PJAX/普通模式下都能给阅读时间加点料
  document.addEventListener('DOMContentLoaded', function () {
    // 给所有外链添加微动画
    document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
      a.classList.add('hkr-external');
    });
  });
})();
