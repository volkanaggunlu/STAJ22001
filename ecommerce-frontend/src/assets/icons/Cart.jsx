import * as React from "react"
const SvgComponent = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={30}
    fill="#fff"
    viewBox="0 0 22 21"
    {...props}
  >
    <path
      stroke="black"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M18.298 8.066H3.702a1.96 1.96 0 0 0-1.535.744 1.94 1.94 0 0 0-.363 1.66l1.565 6.408a3.9 3.9 0 0 0 1.4 2.072c.682.519 1.517.8 2.376.8h7.708c.859 0 1.694-.281 2.376-.8a3.9 3.9 0 0 0 1.4-2.072l1.565-6.407a1.94 1.94 0 0 0-1.044-2.208 2 2 0 0 0-.854-.197M7.087 11.96v3.895M11 11.96v3.895m3.913-3.895v3.895m2.935-7.789a6.798 6.798 0 0 0-2.006-4.82A6.86 6.86 0 0 0 11 1.25a6.86 6.86 0 0 0-4.842 1.996 6.8 6.8 0 0 0-2.005 4.82"
    />
  </svg>
)
export default SvgComponent
