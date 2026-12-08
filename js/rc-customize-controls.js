function eos_animate_width(){
	if('undefined' !== typeof(eos_width_animation)){
		clearInterval(eos_width_animation);
	}
	var max_width = document.getElementById('customize-control-eos_iframe_width_max_ctrl').getElementsByClassName('eos-cust-numberpx')[0].value,
		min_width = document.getElementById('customize-control-eos_iframe_width_min_ctrl').getElementsByClassName('eos-cust-numberpx')[0].value,
		w = max_width,
		decrease = true;
		eos_width_animation = setInterval(function(){
		if(w > min_width && decrease){
			--w;
		}
		else{
			decrease = false;
			++w;
		}
		if(w > max_width){
			decrease = true;
		}
		document.getElementsByClassName('eos-device-width')[0].value = w;
		document.getElementById('customize-preview').style.width = w + 'px';
	},50);
}
function eos_stop_width_animation(){
	if('undefined' !== typeof(eos_width_animation)){
		clearInterval(eos_width_animation);
	}
	document.getElementById('customize-preview').style.width = document.getElementById('customize-control-eos_iframe_width_max_ctrl').getElementsByClassName('eos-cust-numberpx')[0].value + 'px';
}
jQuery(document).delegate('#customize-control-eos_width_animation input[type=checkbox]','click',function() {
	if(jQuery(this).is(':checked')){
		eos_animate_width();
	}
	else{
		eos_stop_width_animation();	
	}
} );
jQuery(document).delegate('.eos-device-width','change',function(){
	var width = jQuery(this).val();
	jQuery('#customize-preview').css('width',width + 'px').css('margin','0 auto');
} );
jQuery(document).delegate('.eos-device-height','change',function(){
	var height = jQuery(this).val();
	jQuery('#customize-preview').css('height',height + 'px');
} );
jQuery(document).delegate('.eos-full-size','click',function(){
	eos_full_size_device_preview();
});
jQuery(document).delegate('.eos-invert-ratio','click',function(){
	var width = jQuery('#customize-preview').width();
	var height = jQuery('#customize-preview').height();
	jQuery('.eos-device-width').val(height).trigger('change');
	jQuery('.eos-device-height').val(width).trigger('change');	
});
jQuery(document).delegate('#customize-control-eos_smartphone_sizes_ctrl label,#customize-control-eos_tablet_sizes_ctrl label,#customize-control-eos_laptop_sizes_ctrl label','click',function(){
	jQuery(this).find('select').trigger('change');
});
jQuery(document).delegate('.eos-common-smartphones,.eos-common-tablets,.eos-common-laptops','change',function(){
	var size = jQuery.parseJSON(jQuery(this).val());
	if(size[0] + size[1] === 0){
		return;
	}
	jQuery('.eos-device-width').val(size[0]).trigger('change');
	jQuery('.eos-device-height').val(size[1]).trigger('change');
	jQuery(this).focus();
} );
function eos_full_size_device_preview(){
	jQuery('#customize-preview').css('width','100%').css('height','100%');
	jQuery('.eos-device-width').val(jQuery('#customize-preview').width());
	jQuery('.eos-device-height').val(jQuery('#customize-preview').height());		
}
if('undefined' !== typeof(eos_rc_ctrls)){
	if( '1' === eos_rc_ctrls.autoload){
		setTimeout(function(){
			var rcSec = wp.customize.section('eos_tools');
			if(rcSec){
				rcSec.expand()
			}
		},2000);
	}
}
	