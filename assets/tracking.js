document.addEventListener('click', function(event) {
  var target = event.target;
  if (!target || !target.closest) return;
  var link = target.closest('a[data-i10-track="1"]');
  if (!link) return;
  var data = new URLSearchParams();
  data.append('action', 'infos10_product_click');
  data.append('product_id', link.getAttribute('data-product-id'));
  data.append('nonce', link.getAttribute('data-nonce'));
  var endpoint = (window.i10AffiliateCards && window.i10AffiliateCards.ajaxUrl ? window.i10AffiliateCards.ajaxUrl : (window.location.origin + '/wp-admin/admin-ajax.php'));
  if (navigator.sendBeacon) { navigator.sendBeacon(endpoint, data); }
  else if (window.fetch) { fetch(endpoint, {method:'POST', body:data, keepalive:true, credentials:'same-origin'}); }
});
