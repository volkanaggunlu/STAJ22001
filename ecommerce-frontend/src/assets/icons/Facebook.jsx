import * as React from "react"
const SvgComponent = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={41}
    height={41}
    fill="none"
    {...props}
  >
    <path
      fill="#000"
      d="M20.5.5C9.454.5.5 9.454.5 20.5s8.954 20 20 20 20-8.954 20-20-8.954-20-20-20Zm4.738 13.82H22.23c-.356 0-.752.47-.752 1.092v2.171h3.76l-.568 3.096h-3.192v9.294h-3.548v-9.294h-3.219v-3.096h3.22v-1.82c0-2.613 1.812-4.736 4.3-4.736h3.006v3.294Z"
    />
  </svg>
)
export default SvgComponent
