define([
    'jquery',
    'Magento_Checkout/js/view/payment/default',
    'Magento_Checkout/js/action/redirect-on-success',
    'Magento_Checkout/js/model/quote',
    'Magento_Checkout/js/action/select-payment-method',
    'Magento_Checkout/js/checkout-data',
    'mage/mage'
], function ($, Component, redirectOnSuccessAction, quote, selectPaymentMethodAction, checkoutData) {
    'use strict';

    /**
     * @param {Object|null} totals quote.totals(); null until the checkout has loaded totals
     * @return {number} 0 when there is no grand_total segment
     */
    function getGrandTotal(totals) {
        var segments = (totals && totals.total_segments) || [];
        var grandTotalSegment = segments.find(function (segment) {
            return segment.code === 'grand_total';
        });

        return (grandTotalSegment && grandTotalSegment.value) || 0;
    }

    return Component.extend({
        defaults: {
            template: 'Iwoca_Iwocapay/payment/iwocapay/form'
        },

        /**
         * Initialize view.
         *
         * @return {exports}
         */
        initialize: function () {
            this._super();
            quote.totals.subscribe(this.deselectIfOutsideOrderTotalLimits, this);

            return this;
        },

        /**
         * Read from the template's `visible` binding, so knockout re-evaluates it whenever
         * quote.totals changes (e.g. a quantity edit on a one-step checkout).
         *
         * @return {boolean} true when minAmount <= grand total <= maxAmount
         */
        isWithinOrderTotalLimits: function () {
            var limits = window.checkoutConfig.payment[this.getCode()];
            var grandTotal = getGrandTotal(quote.totals());

            return grandTotal >= limits.minAmount && grandTotal <= limits.maxAmount;
        },

        /**
         * A hidden method must not stay selected: one-step checkouts often have their own
         * Place Order button that submits whichever method is selected.
         */
        deselectIfOutsideOrderTotalLimits: function () {
            if (this.isChecked() === this.getCode() && !this.isWithinOrderTotalLimits()) {
                selectPaymentMethodAction(null);
                checkoutData.setSelectedPaymentMethod(null);
            }
        },

        /**
         * Update redirect URL to handle order creation and redirect to Iwoca payment platform.
         */
        afterPlaceOrder: function () {
            this._super();
            redirectOnSuccessAction.redirectUrl = window.checkoutConfig.payment.iwocapay.iwocaCreateOrderUrl;
        },

        /**
         * Retrieve the iwocapay icon from the config.
         * @return string
         */
        getIwocapayIconSrc: function () {
            return window.checkoutConfig.payment.iwocapay.iconSrc;
        },

        /**
         * Retrieve the payment option title from the config.
         * @return string
         */
        getPaymentOptionTitle: function () {
            return window.checkoutConfig.payment[this.getCode()].title;
        },

        /**
         * Retrieve the payment option subtitle from the config.
         * @return string
         */
        getPaymentOptionSubtitle: function () {
            return window.checkoutConfig.payment[this.getCode()].subtitle;
        },

        /**
         * Retrieve the payment option button title from the config.
         * @return string
         */
        getPaymentOptionCallToAction: function () {
            return window.checkoutConfig.payment[this.getCode()].call_to_action;
        }
    });
});
