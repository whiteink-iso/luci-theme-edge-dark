/**
 *  Edge Dark is a dark HTML5 theme for LuCI, derived from kiddin9/luci-theme-edge.
 *  Licensed to the public under the Apache License 2.0
 */

(function () {
	function initEdgeDark($) {
		$(".main > .loading").fadeOut();

		var mainNodeName = undefined;
		var loc = (typeof luciLocation !== "undefined" && Array.isArray(luciLocation)) ? luciLocation.slice() : [];

		function getCurrentNodeByUrl() {
			if (!$('body').hasClass('logged-in')) {
				loc = ["Main", "Login"];
				return true;
			}
			return false;
		}

		if (getCurrentNodeByUrl()) {
			mainNodeName = "node-" + loc[0] + "-" + loc[1];
			mainNodeName = mainNodeName.replace(/[ \t\n\r\/]+/g, "_").toLowerCase();
			$("body").addClass(mainNodeName);
		}

		/**
		 * Sidebar expand on mobile / narrow viewport
		 */
		var showSide = false;
		$(".showSide").off("click.edgedark").on("click.edgedark", function () {
			if (showSide) {
				$(".darkMask").stop(true).fadeOut("fast");
				$(".main-left").stop(true).animate({ width: "0" }, 200);
				$(".main-right").css("overflow-y", "visible");
				showSide = false;
			} else {
				$(".darkMask").stop(true).fadeIn("fast");
				$(".main-left").stop(true).animate({ width: "13rem" }, 200);
				$(".main-right").css("overflow-y", "hidden");
				showSide = true;
			}
		});

		$(".darkMask").off("click.edgedark").on("click.edgedark", function () {
			if (showSide) {
				showSide = false;
				$(".darkMask").stop(true).fadeOut("fast");
				$(".main-left").stop(true).animate({ width: "0" }, "fast");
				$(".main-right").css("overflow-y", "visible");
			}
		});

		$(window).on("resize", function () {
			if ($(window).width() > 921) {
				$(".main-left").css("width", "");
				$(".darkMask").stop(true).css("display", "none");
				showSide = false;
			}
		});

		/**
		 * Fix legend position
		 */
		$("legend").each(function () {
			var that = $(this);
			if (!that.next(".panel-title").length) {
				that.after("<span class='panel-title'>" + that.text() + "</span>");
			}
		});

		$(".cbi-section-table-titles, .cbi-section-table-descr, .cbi-section-descr").each(function () {
			var that = $(this);
			if (that.text().trim() === "") {
				that.css("display", "none");
			}
		});

		$(".main-right").focus().blur();
		$("input").attr("size", "0");
		$(".cbi-button-up").val("__");
		$(".cbi-button-down").val("__");
		$(".slide > a").removeAttr("href");

		if (mainNodeName !== undefined) {
			switch (mainNodeName) {
				case "node-status-system_log":
				case "node-status-kernel_log":
					$("#syslog").focus(function () {
						$("#syslog").blur();
						$(".main-right").focus().blur();
					});
					break;
				case "node-status-firewall":
					$(".node-status-firewall > .main fieldset li > a").addClass("cbi-button cbi-button-reset a-to-btn");
					break;
				case "node-system-reboot":
					$(".node-system-reboot > .main > .main-right p > a").addClass("cbi-button cbi-input-reset a-to-btn");
					break;
			}
		}

		function showUnlabeledCheckboxes() {
			$("input[type='checkbox']").filter(function () {
				return (!$(this).next("label").length);
			}).show();
		}

		setTimeout(showUnlabeledCheckboxes, 0);

		if (typeof MutationObserver !== "undefined" && document.body) {
			var observer = new MutationObserver(showUnlabeledCheckboxes);
			observer.observe(document.body, { attributes: true, childList: true, subtree: true });
		}

		$(".cbi-value").has("textarea").css("background", "none");
		if (document.body.scrollHeight > window.innerHeight) {
			$(".cbi-page-actions.control-group").addClass("fixed");
		}
	}

	var initialized = false;
	function safeInit() {
		if (initialized) return;
		initialized = true;
		if (window.jQuery) {
			initEdgeDark(window.jQuery);
		}
	}

	document.addEventListener('luci-loaded', safeInit);
	document.addEventListener('DOMContentLoaded', function () {
		setTimeout(safeInit, 300);
	});
})();
