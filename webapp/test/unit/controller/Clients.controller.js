/*global QUnit*/

sap.ui.define([
	"client01/secondfioriui5/controller/Clients.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Clients Controller");

	QUnit.test("I should test the Clients controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
