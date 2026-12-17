define([
        'uiComponent',
        'Magento_Checkout/js/model/payment/renderer-list'
    ],
    function (Component, rendererList) {
        'use strict';

        var config = window.checkoutConfig.payment;

        // - do we have all the payment keys that we need?
        var requiredKeys = ['iwocapay', 'iwocapay_paylater', 'iwocapay_paynow'];
        for (var i = 0; i < requiredKeys.length; i++) {
            if (!(requiredKeys[i] in config)) {
                return Component.extend({});
            }
        }

        // - is iwocapay enabled?
        var shared = config.iwocapay;
        var isActive = shared.isActive;

        if (!isActive) {
            return Component.extend({});
        }

        // Registered regardless of the order total: Magento only builds a renderer for types
        // in this list, so a method missing here could never appear later. Each renderer hides
        // itself while the live grand total is outside its min/max.

        // - pay later
        rendererList.push({
            type: 'iwocapay_paylater',
            component: 'Iwoca_Iwocapay/js/view/payment/method-renderer/iwocapay'
        });

        // - pay now
        if (!shared.isPayLaterOnly) {
            rendererList.push({
                type: 'iwocapay_paynow',
                component: 'Iwoca_Iwocapay/js/view/payment/method-renderer/iwocapay'
            });
        }

        return Component.extend({});
    }
);
