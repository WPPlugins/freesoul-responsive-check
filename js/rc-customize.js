function eos_grid(newval){
	var width = jQuery('body').outerWidth();
	var html = '<div id="eos-grid" style="z-index:999999999;">';
	var color = newval === 'dark' ? '#23282D' : '#EEEEEE';
	for (i = 1; i < 10; i++) {
		html += '<div style="z-index:99999999;width:1px;background-color:' + color + ';position:fixed;top:0;bottom:0;right:' + i*10 + '%"></div>';
		html += '<div style="z-index:99999999;height:1px;background-color:' + color + ';position:fixed;right:0;left:0;bottom:' + i*10 + '%"></div>';
	}
	html += '</div>';
	if(jQuery('#eos-grid').length != 0){
		jQuery('#eos-grid').remove();
	}
	jQuery('body').append(html);
	if(newval !== 'none'){
		jQuery('#eos-grid').show();
	}
	else{
		jQuery('#eos-grid').hide();
	}
}
function eos_trigger_number_change(obj){
	obj.set(obj.get('value') - 0.001).set(obj.get('value') + 0.001); //trigger input change
}
( function( $ ) {
	wp.customize( 'eos_grid', function( value ) {
		value.bind( function( newval ) {
			eos_grid(newval);
		} );
	} );
} )( jQuery );