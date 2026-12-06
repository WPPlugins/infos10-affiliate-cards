(function (wp) {
    var registerBlockType = wp.blocks.registerBlockType;
    var el = wp.element.createElement;
    var useState = wp.element.useState;
    var InspectorControls = wp.blockEditor.InspectorControls;
    var PanelBody = wp.components.PanelBody;
    var SelectControl = wp.components.SelectControl;
    var Spinner = wp.components.Spinner;
    var Notice = wp.components.Notice;
    var apiFetch = wp.apiFetch;
    registerBlockType('infos10/product-box', {
        title: 'INFOS10 Product Box', icon: 'cart', category: 'widgets',
        attributes: { productId: { type: 'integer', default: 0 } },
        edit: function (props) {
            var [products, setProducts] = useState([]);
            var [loading, setLoading] = useState(true);
            var [error, setError] = useState('');
            wp.element.useEffect(function () {
                apiFetch({ path: '/infos10/v1/products', headers: { 'X-WP-Nonce': i10ProductBlock.nonce } })
                    .then(function (items) { setProducts(items || []); setLoading(false); })
                    .catch(function () { setError('Products could not be loaded. Check that product boxes are published.'); setLoading(false); });
            }, []);
            var options = [{ label: 'Select a product', value: '0' }].concat(products.map(function (p) { return { label: p.title + ' (ID: ' + p.id + ')', value: String(p.id) }; }));
            var selected = products.find(function (p) { return p.id === props.attributes.productId; });
            return el(wp.element.Fragment, {},
                el(InspectorControls, {}, el(PanelBody, { title: 'Select Product', initialOpen: true },
                    loading ? el(Spinner) : null,
                    error ? el(Notice, { status: 'error', isDismissible: false }, error) : null,
                    el(SelectControl, { label: 'Product', value: String(props.attributes.productId || 0), options: options, onChange: function (v) { props.setAttributes({ productId: parseInt(v, 10) || 0 }); } }),
                    el('p', {}, 'Choose a published INFOS10 product. Design, links and product details are managed in INFOS10 Products.')
                )),
                el('div', { className: 'i10-product-block-placeholder', style: { padding: '18px', border: '1px dashed #8c8f94', background: '#fff' } },
                    selected ? el('strong', {}, 'INFOS10 Product: ' + selected.title) : 'Select an INFOS10 product from the Block settings panel.'
                )
            );
        },
        save: function () { return null; }
    });
})(window.wp);
