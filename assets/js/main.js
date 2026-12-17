/*
	Hyperspace by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body'),
		$sidebar = $('#sidebar');

	// Breakpoints.
		breakpoints({
			xlarge:   [ '1281px',  '1680px' ],
			large:    [ '981px',   '1280px' ],
			medium:   [ '737px',   '980px'  ],
			small:    [ '481px',   '736px'  ],
			xsmall:   [ null,      '480px'  ]
		});

	// Hack: Enable IE flexbox workarounds.
		if (browser.name == 'ie')
			$body.addClass('is-ie');

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Forms.

		// Hack: Activate non-input submits.
			$('form').on('click', '.submit', function(event) {

				// Stop propagation, default.
					event.stopPropagation();
					event.preventDefault();

				// Submit form.
					$(this).parents('form').submit();

			});

	// Sidebar.
		if ($sidebar.length > 0) {

			var $primary = $sidebar.find('nav > ul > li > a'),
				$secondary = $sidebar.find('nav ul ul a'),
				$scrollParent = $('html, body');

			// Each list has its own current location.
				function setCurrent($links, $current) {
					$links.filter('.active').not($current).removeClass('active').removeAttr('aria-current');
					$current.not('.active').addClass('active').attr('aria-current', 'location');
				}

			// Follow the last heading to cross the upper third of the viewport.
				function currentChild($children) {
					var current = $children[0];

					$children.each(function() {
						var section = document.getElementById(this.hash.slice(1));
						if (section && section.getBoundingClientRect().top <= window.innerHeight / 3)
							current = this;
					});

					return $(current);
				}

				function activate($link, $child) {
					setCurrent($primary, $link);
					setCurrent($secondary, $child || currentChild($link.next('ul').find('a')));
				}

			// Recheck Scrollex thresholds even when resizing doesn't fire a scroll event.
				$window.on('resize', function() {
					$window.trigger('scroll');
				});

			// Keep the destination highlighted throughout the Scrolly animation.
				$primary.add($secondary).addClass('scrolly').on('click', function() {
					var $link = $(this);
					if ($link.is($secondary))
						activate($link.closest('ul').prev('a'), $link);
					else
						activate($link, $link.next('ul').find('a').first());
				});

			// Only top-level sections participate in Scrollex activation and fade-ins.
				$primary.each(function() {

					var $link = $(this),
						$section = $(this.hash),
						$children = $link.next('ul').find('a');

					if (!$section.length)
						return;

					$section.scrollex({
						mode: 'middle',
						top: '-20vh',
						bottom: '-20vh',
						initialize: function() {
							$section.addClass('inactive');
						},
						enter: function() {
							$section.removeClass('inactive');
							$link.addClass('in-view');

							if (!$scrollParent.is(':animated'))
								activate($link);
						},
						leave: function() {
							$link.removeClass('in-view');

							// Adjacent sections can both be in view on tall screens.
							if ($link.hasClass('active') && !$scrollParent.is(':animated'))
								activate($primary.filter('.in-view').last());
						},
						scroll: !$children.length ? null : function() {
							if (!$link.hasClass('active') || $scrollParent.is(':animated'))
								return;

							var $current = currentChild($children);
							if (!$current.hasClass('active'))
								setCurrent($secondary, $current);
						}
					});

				});

		}

	// Scrolly. Use the same offsets as native fragment navigation.
		$('.scrolly').each(function() {
			var $target = $(this.hash),
				$inner = $target.closest('.fade-up > .inner');

			$(this).scrolly({
				speed: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1000,
				offset: function() {
					var offset = parseFloat($target.css('scroll-margin-top')) || 0;

					// A second click can arrive while the initial translation is fading out.
					if ($inner.length && !$inner.css('--fade-offset'))
						offset += new DOMMatrixReadOnly($inner.css('transform')).m42;

					return offset;
				}
			});
		});

	// Spotlights.
		$('.spotlights > section')
			.scrollex({
				mode: 'middle',
				top: '-10vh',
				bottom: '-10vh',
				initialize: function() {

					// Deactivate section.
						$(this).addClass('inactive');

				},
				enter: function() {

					// Activate section.
						$(this).removeClass('inactive');

				}
			})
			.each(function() {

				var	$this = $(this),
					$image = $this.find('.image'),
					$img = $image.find('img'),
					x;

				// Assign image.
					$image.css('background-image', 'url(' + $img.attr('src') + ')');

				// Set background position.
					if (x = $img.data('position'))
						$image.css('background-position', x);

				// Hide <img>.
					$img.hide();

			});

	// Features.
		$('.features')
			.scrollex({
				mode: 'middle',
				top: '-20vh',
				bottom: '-20vh',
				initialize: function() {

					// Deactivate section.
						$(this).addClass('inactive');

				},
				enter: function() {

					// Activate section.
						$(this).removeClass('inactive');

				}
			});

})(jQuery);