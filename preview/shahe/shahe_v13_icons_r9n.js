/* 沙河造人台 v13 r9n — 8 枚古风八角棱面图标覆写（正面/侧面/背面/撤销/重做/配饰/上衣/裤子） */
(function () {
  var OCT_FRAME =
    '<path d="M 8.5,1.2 L 39.5,1.2 L 46.8,8.5 L 46.8,39.5 L 39.5,46.8 L 8.5,46.8 L 1.2,39.5 L 1.2,8.5 Z M 10,3.6 L 3.8,10 L 3.8,38 L 10,44.2 L 38,44.2 L 44.2,38 L 44.2,10 L 38,3.6 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>' +
    '<polygon points="10,3.6 38,3.6 44.2,10 44.2,38 38,44.2 10,44.2 3.8,38 3.8,10" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>';

  function wrap(inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">' + OCT_FRAME + inner + "</svg>";
  }

  Object.assign(window.SHAHE_ICONS = window.SHAHE_ICONS || {}, {
    r8_view_front: wrap(
      '<path d="M 24,6.5 C 28.2,6.5 30.4,8.9 30.4,12.6 L 29.7,16.6 L 26.8,18.2 L 21.2,18.2 L 18.3,16.6 L 17.6,12.6 C 17.6,8.9 19.8,6.5 24,6.5 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<circle cx="21.3" cy="12.6" r="1.7" fill="var(--ico-accent, #C43B3A)"/>' +
      '<circle cx="26.7" cy="12.6" r="1.7" fill="var(--ico-accent, #C43B3A)"/>' +
      '<path d="M 22.9,19.4 L 13.5,21.6 L 10.8,31.8 L 14.2,32.2 L 16.0,25.4 L 17.4,25.6 L 17.0,31.4 L 22.9,31.4 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<path d="M 25.1,19.4 L 34.5,21.6 L 37.2,31.8 L 33.8,32.2 L 32.0,25.4 L 30.6,25.6 L 31.0,31.4 L 25.1,31.4 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>' +
      '<path d="M 17.0,33.0 L 22.8,33.0 L 22.4,41.6 L 16.4,41.6 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<path d="M 25.2,33.0 L 31.0,33.0 L 31.6,41.6 L 25.6,41.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>'
    ),

    r8_view_side: wrap(
      '<path d="M 19.8,6.5 C 23.6,6.5 26.4,8.6 26.8,12.0 L 28.4,14.2 L 26.4,15.4 L 25.8,17.8 L 22.4,18.4 L 16.6,17.6 L 14.6,13.6 C 14.4,9.4 16.4,6.5 19.8,6.5 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<circle cx="23.4" cy="12.2" r="1.75" fill="var(--ico-accent, #C43B3A)"/>' +
      '<path d="M 16.2,19.4 L 23.8,19.4 L 26.2,22.4 L 34.6,23.2 L 34.2,26.6 L 25.4,26.2 L 24.4,31.6 L 15.0,31.6 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<path d="M 15.4,33.0 L 20.2,33.0 L 18.0,41.6 L 12.8,41.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.74"/>' +
      '<path d="M 20.6,33.0 L 25.4,33.0 L 27.6,41.6 L 22.4,41.6 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<path d="M 30.8,36.8 L 36.2,36.8 L 36.2,34.4 L 41.2,38.0 L 36.2,41.6 L 36.2,39.2 L 30.8,39.2 Z" fill="var(--ico-ink, currentColor)"/>'
    ),

    r8_view_back: wrap(
      '<path d="M 24,5.4 C 17.6,5.4 13.8,9.2 13.6,15.6 L 16.0,15.6 C 16.2,10.6 19.0,7.8 24,7.8 C 29.0,7.8 31.8,10.6 32.0,15.6 L 34.4,15.6 C 34.2,9.2 30.4,5.4 24,5.4 Z" fill="var(--ico-ink, currentColor)" opacity="0.82"/>' +
      '<path d="M 23.0,9.4 C 19.6,9.5 17.6,11.4 17.6,14.4 L 18.2,18.2 L 21.0,19.4 L 23.0,19.4 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<path d="M 25.0,9.4 C 28.4,9.5 30.4,11.4 30.4,14.4 L 29.8,18.2 L 27.0,19.4 L 25.0,19.4 Z" fill="var(--ico-ink, currentColor)" opacity="0.74"/>' +
      '<path d="M 22.9,20.8 L 13.5,22.2 L 10.8,31.8 L 14.2,32.2 L 16.0,25.8 L 17.4,26.0 L 17.0,31.4 L 22.9,31.4 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<path d="M 25.1,20.8 L 34.5,22.2 L 37.2,31.8 L 33.8,32.2 L 32.0,25.8 L 30.6,26.0 L 31.0,31.4 L 25.1,31.4 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>' +
      '<circle cx="24" cy="21.0" r="1.8" fill="var(--ico-accent, #C43B3A)"/>' +
      '<path d="M 17.0,33.0 L 22.8,33.0 L 22.4,41.6 L 16.4,41.6 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<path d="M 25.2,33.0 L 31.0,33.0 L 31.6,41.6 L 25.6,41.6 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>'
    ),

    r8_tool_undo: wrap(
      '<path d="M 21.5,12.2 L 10.2,21.0 L 21.5,29.8 L 21.5,24.2 C 27.6,24.2 31.6,26.6 33.0,32.6 C 33.6,35.2 35.6,35.2 36.4,33.2 C 37.8,29.6 36.6,24.2 33.4,20.8 C 30.2,17.6 26.2,17.2 21.5,17.4 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<circle cx="35.0" cy="34.8" r="2.4" fill="var(--ico-accent, #C43B3A)"/>'
    ),

    r8_tool_redo: wrap(
      '<path d="M 26.5,12.2 L 37.8,21.0 L 26.5,29.8 L 26.5,24.2 C 20.4,24.2 16.4,26.6 15.0,32.6 C 14.4,35.2 12.4,35.2 11.6,33.2 C 10.2,29.6 11.4,24.2 14.6,20.8 C 17.8,17.6 21.8,17.2 26.5,17.4 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<circle cx="13.0" cy="34.8" r="2.4" fill="var(--ico-accent, #C43B3A)"/>'
    ),

    r8_tab_acc: wrap(
      '<circle cx="16.5" cy="19.5" r="4.3" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>' +
      '<circle cx="31.5" cy="19.5" r="4.3" fill="var(--ico-fill, rgba(72, 62, 50, 0.16))"/>' +
      '<path d="M 16.5,12.6 A 6.9,6.9 0 1,0 16.5,26.4 A 6.9,6.9 0 1,0 16.5,12.6 Z M 16.5,15.2 A 4.3,4.3 0 1,1 16.5,23.8 A 4.3,4.3 0 1,1 16.5,15.2 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>' +
      '<path d="M 31.5,12.6 A 6.9,6.9 0 1,0 31.5,26.4 A 6.9,6.9 0 1,0 31.5,12.6 Z M 31.5,15.2 A 4.3,4.3 0 1,1 31.5,23.8 A 4.3,4.3 0 1,1 31.5,15.2 Z" fill="var(--ico-ink, currentColor)" fill-rule="evenodd"/>' +
      '<path d="M 22.4,18.2 L 25.6,18.2 L 25.6,20.8 L 22.4,20.8 Z M 7.4,18.2 L 10.6,18.2 L 10.6,20.6 L 7.4,20.6 Z M 37.4,18.2 L 40.6,18.2 L 40.6,20.6 L 37.4,20.6 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<rect x="30.4" y="25.8" width="2.2" height="3.6" fill="var(--ico-accent, #C43B3A)"/>' +
      '<path d="M 31.5,28.8 A 5.6,5.6 0 1,0 31.5,40.0 A 5.6,5.6 0 1,0 31.5,28.8 Z M 31.5,31.4 A 3.0,3.0 0 1,1 31.5,37.4 A 3.0,3.0 0 1,1 31.5,31.4 Z" fill="var(--ico-accent, #C43B3A)" fill-rule="evenodd"/>'
    ),

    r8_tab_top: wrap(
      '<path d="M 18.2,9.2 L 8.0,15.2 L 7.6,28.6 L 13.6,28.6 L 14.4,22.2 L 14.4,39.4 L 22.9,39.4 L 22.9,17.4 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<path d="M 29.8,9.2 L 40.0,15.2 L 40.4,28.6 L 34.4,28.6 L 33.6,22.2 L 33.6,39.4 L 25.1,39.4 L 25.1,17.4 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>' +
      '<circle cx="24" cy="23.2" r="2.4" fill="var(--ico-accent, #C43B3A)"/>'
    ),

    r8_tab_pants: wrap(
      '<path d="M 12.6,8.4 L 35.4,8.4 L 35.8,13.6 L 12.2,13.6 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<path d="M 12.4,15.6 L 22.9,15.6 L 21.8,40.2 L 10.4,40.2 Z" fill="var(--ico-ink, currentColor)"/>' +
      '<path d="M 25.1,15.6 L 35.6,15.6 L 37.6,40.2 L 26.2,40.2 Z" fill="var(--ico-ink, currentColor)" opacity="0.76"/>' +
      '<circle cx="24" cy="11.0" r="2.4" fill="var(--ico-accent, #C43B3A)"/>'
    )
  });
})();
