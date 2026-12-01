/* Hazel the squirrel: one original SVG, used for the hero, the launcher and the chat avatar.
 * Parts are grouped (tail, head, eyes) so CSS can animate them. */
window.hazelSVG = function (opts) {
  var o = opts || {};
  var cls = "hazel" + (o.className ? " " + o.className : "");
  return (
    '<svg class="' + cls + '" viewBox="0 0 200 200" aria-hidden="true" focusable="false">' +
      // tail: two thick round strokes make a fluffy curl
      '<g class="hz-tail">' +
        '<path d="M124 170 C 64 176, 26 138, 34 96 C 40 60, 76 34, 104 46 C 126 56, 124 86, 102 88" fill="none" stroke="#C9854F" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M116 164 C 72 166, 46 134, 52 100 C 57 74, 80 58, 100 64" fill="none" stroke="#E2AC7B" stroke-width="11" stroke-linecap="round" opacity=".85"/>' +
      "</g>" +
      // body + belly + feet
      '<ellipse cx="134" cy="150" rx="36" ry="36" fill="#C9854F"/>' +
      '<ellipse cx="136" cy="156" rx="22" ry="25" fill="#F8DEC6"/>' +
      '<ellipse cx="114" cy="185" rx="15" ry="8" fill="#AE6A3A"/>' +
      '<ellipse cx="156" cy="185" rx="15" ry="8" fill="#AE6A3A"/>' +
      // padlock with a heart keyhole, held in both paws
      '<g class="hz-lock">' +
        '<path d="M127 143 v-7 a9 9 0 0 1 18 0 v7" fill="none" stroke="#9A86B5" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="121" y="141" width="30" height="24" rx="7" fill="#F49CB9"/>' +
        '<path d="M136 160 l-5.2 -5.2 a3 3 0 0 1 5.2 -3.6 a3 3 0 0 1 5.2 3.6 z" fill="#FFF6F9"/>' +
      "</g>" +
      '<ellipse cx="120" cy="153" rx="7.5" ry="6.5" fill="#AE6A3A"/>' +
      '<ellipse cx="152" cy="153" rx="7.5" ry="6.5" fill="#AE6A3A"/>' +
      // head
      '<g class="hz-head">' +
        '<ellipse cx="108" cy="62" rx="11" ry="19" transform="rotate(-20 108 62)" fill="#C9854F"/>' +
        '<ellipse cx="108" cy="64" rx="5.5" ry="11" transform="rotate(-20 108 64)" fill="#F4A6BD"/>' +
        '<ellipse cx="158" cy="62" rx="11" ry="19" transform="rotate(20 158 62)" fill="#C9854F"/>' +
        '<ellipse cx="158" cy="64" rx="5.5" ry="11" transform="rotate(20 158 64)" fill="#F4A6BD"/>' +
        '<path d="M100 46 q2 -10 8 -12 q-1 7 1 12z M166 46 q-2 -10 -8 -12 q1 7 -1 12z" fill="#AE6A3A"/>' +
        '<circle cx="133" cy="98" r="37" fill="#C9854F"/>' +
        '<ellipse cx="133" cy="111" rx="25" ry="20" fill="#F8DEC6"/>' +
        '<g class="hz-eyes">' +
          '<ellipse cx="119" cy="97" rx="6" ry="7.5" fill="#3A2233"/>' +
          '<ellipse cx="147" cy="97" rx="6" ry="7.5" fill="#3A2233"/>' +
          '<circle cx="121.2" cy="94" r="2.3" fill="#fff"/>' +
          '<circle cx="149.2" cy="94" r="2.3" fill="#fff"/>' +
        "</g>" +
        '<ellipse cx="107" cy="112" rx="7.5" ry="4.8" fill="#F27FA1" opacity=".55"/>' +
        '<ellipse cx="159" cy="112" rx="7.5" ry="4.8" fill="#F27FA1" opacity=".55"/>' +
        '<path d="M128.5 105 Q133 101.5 137.5 105 Q133 110.5 128.5 105Z" fill="#7A3A50"/>' +
        '<path d="M127 112 Q130 115.5 133 112 Q136 115.5 139 112" fill="none" stroke="#7A3A50" stroke-width="1.8" stroke-linecap="round"/>' +
        // bow
        '<g transform="translate(163 70) rotate(18)">' +
          '<path d="M0 0 L-15 -9 Q-19 0 -15 9 Z" fill="#EE7FA0"/>' +
          '<path d="M0 0 L15 -9 Q19 0 15 9 Z" fill="#EE7FA0"/>' +
          '<circle r="4.6" fill="#D4507A"/>' +
        "</g>" +
      "</g>" +
    "</svg>"
  );
};
