(function($) {

  $(document).ready(function () {

    jQuery.support.cors = true;

    function getQueryString(key, default_) {
      if (default_==null) default_="";
      key = key.replace(/[\[]/,"\\\[").replace(/[\]]/,"\\\]");
      var regex = new RegExp("[\\?&]"+key+"=([^&#]*)");
      var qs = regex.exec(window.top.location.href);
      if(qs == null)
        return default_;
      else
        return qs[1];
    }

    function initClicky() {
      if ( typeof clicky != 'undefined' ) {
        try{ clicky.init( jQuery( '#cf_clicky_id' ).val() ); console.log( 'clicky loaded!' ); }catch(e){ console.log(e)}
      } else {
        console.log( 'Waiting for clicky!' );
        setTimeout( initClicky, 100 );
      }
    }


    jQuery('#empowered-by-cf').append('<div style="width: 100%; height: 250px;"><div style=" background: #fff;position:fixed; border: 1px solid #efefef; padding: 5px 5px 6px 5px; left:50%; margin-left:-50px; top:45%; text-align:center; z-index:1100;-webkit-box-shadow: 0px 0px 1px 0px rgba(184,184,184,1);-moz-box-shadow: 0px 0px 1px 0px rgba(184,184,184,1);box-shadow: 0px 0px 1px 0px rgba(184,184,184,1);-webkit-border-radius: 4px; -moz-border-radius: 4px; border-radius: 4px;"><img src="https://'+ebcfSiteUrl+'/images/loader-ebcf.gif" style="min-width:1px;"></div></div>');

    function setCFCookie(cname,cvalue,exdays) {
      var d = new Date();
      var expireD = new Date(d.getTime() + (365 * 86400000))
      var expires = "expires="+expireD.toGMTString();
      document.cookie = cname + "=" + cvalue + "; expires=" + expires;
    }

    function getCFCookie(cname)	{
      var name = cname + "=";
      var ca = document.cookie.split(';');
      for(var i=0; i<ca.length; i++) {
        var c = jQuery.trim(ca[i]);
        if (c.indexOf(name)==0) return c.substring(name.length,c.length);
      }
      return "";
    }

    function checkCFCookie() {
      var cftoken=getCFCookie("cftoken");
      if (cftoken!="") {
        // do nothing
      } else {
        setCFCookie('cftoken',Math.random().toString(36).substring(7) );
      }
    }

    checkCFCookie();

    var token = getCFCookie('cftoken');
    var currUrl = window.location.pathname;

    window.COToken = token;
    var apiKey = jQuery('#empowered-by-cf').attr('data-user');
    var appCode = ( jQuery('#empowered-by-cf').attr('data-code') ) ? jQuery('#empowered-by-cf').attr('data-code') : '';

    var req = window.location.search;
    req = req.replace('?','');
    req = req.replace(/&/g,'||');
    var pbUrl = 'https://'+ebcfSiteUrl+'/projects/?apiKey='+apiKey+'&appCode='+appCode+'&token='+token+'&currUrl='+currUrl+'&req='+req+'&callback=?';
    var currPage = getQueryString( 'cfpage' );

    window.ebDomain = 'https://'+ebcfSiteUrl;

    cfLoadResource( 'script', 'https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.11.2/moment.min.js', 'cfMoment' );

    jQuery.getJSON('https://empoweredby.communityfunded.com/kh.php?callback=?', function(data) {
      if ( data[window.location.host] != undefined ) {
        if ( data[window.location.host].indexOf(window.location.pathname) ) {
          cfLoadResource( 'script', ebDomain+'/js/riot.js', 'cfRiot' );
          cfLoadResource( 'script', 'https://cdnjs.cloudflare.com/ajax/libs/modernizr/2.8.3/modernizr.min.js', 'cfModernizr' );
          cfLoadResource( 'script', 'https://maps.google.com/maps/api/js?key=AIzaSyCF8uMhPePDA5anGEWHIuhoOzzRtGG1s-s', 'cfgooglemaps' );
          cfLoadResource( 'script', ebDomain+'/js/flexibility.js', 'cfflexibility' );
          cfLoadResource( 'link', ebDomain + '/css/bootstrap-carousel.min.css' );
          cfLoadResource( 'script', ebDomain + '/js/bootstrap-carousel.min.js' );
        }
      }
    });

    jQuery.getJSON(pbUrl, function(data) {

      var parentDomain = 'https://campaigns.communityfunded.com';

      if ( data[0] == parentDomain ) {
        jQuery('#empowered-by-cf').empty();
        jQuery('#empowered-by-cf').hide();
      } else {

        if ( currPage == 'submit-campaign' || currPage == 'project' ) {
          cfLoadResource( 'script', parentDomain+'/cft/theme_includes/forms/js/forms.js', 'cfformsv' );
        }

        jQuery('#empowered-by-cf').empty();
        jQuery('#empowered-by-cf').hide();
        jQuery('#empowered-by-cf').append(data[0]);
        jQuery('#empowered-by-cf').delay(300).show(0);

        cfLoadResource( 'script', 'https://'+ebcfSiteUrl+'/js/scripts.js?'+Date.now(), 'cfEbCF' );
        cfLoadResource( 'link', 'https://'+ebcfSiteUrl+'/css/styles.css?'+Date.now(), 'cfStyles' );
        if ( typeof google === 'object' && typeof google.maps === 'object' ) {
          // don't load the maps api
        } else {
          if ( getQueryString( 'project_id' ) || ( window.location.host == 'dayofgiving.tcnj.edu' ) || ( window.location.host == 'www.ncat.edu' ) || ( window.location.host == 'www.arizonafinalsalute.com' ) ) {
            cfLoadResource( 'script', 'https://maps.google.com/maps/api/js?key=AIzaSyCF8uMhPePDA5anGEWHIuhoOzzRtGG1s-s', 'cfgooglemaps' );
          }
        }
      }

      if ( jQuery( '#cf_clicky_id' ).length > 0 ) {
        window.clicky_custom = {};
        window.clicky_custom.visitor = {
          powered_by_session_id : token,
          campaign_id : getQueryString( 'project_id' ),
          page_title : jQuery( '#cf_clicky_page_title' ).val(),
          program_id : 0,
          platform_id : jQuery( '#cf_clicky_platform' ).val(),
          user_cart : jQuery( '#cf_clicky_cart' ).val(),
        }

        cfLoadResource( 'script', '//static.getclicky.com/js', 'cfclicky' );
        initClicky();

      }

    });

  });

})(jQuery);