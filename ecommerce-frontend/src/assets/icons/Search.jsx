import * as React from "react"
const SvgComponent = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={19}
    fill="none"
    {...props}
  >
    <path
      stroke="#000"
      strokeLinecap="round"
      strokeWidth={2}
      d="m17 17.5-6-6"
    />
    <path
      stroke="#000"
      strokeWidth={2}
      d="M12 7A5.5 5.5 0 1 1 1 7a5.5 5.5 0 0 1 11 0Z"
    />
  </svg>
)
export default SvgComponent
