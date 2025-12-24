sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"postman/postman/test/integration/pages/RequestHeadersList",
	"postman/postman/test/integration/pages/RequestHeadersObjectPage",
	"postman/postman/test/integration/pages/RequestItemsObjectPage"
], function (JourneyRunner, RequestHeadersList, RequestHeadersObjectPage, RequestItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('postman/postman') + '/test/flp.html#app-preview',
        pages: {
			onTheRequestHeadersList: RequestHeadersList,
			onTheRequestHeadersObjectPage: RequestHeadersObjectPage,
			onTheRequestItemsObjectPage: RequestItemsObjectPage
        },
        async: true
    });

    return runner;
});

