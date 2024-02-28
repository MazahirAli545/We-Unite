import * as React from "react"
import Svg, {
  G,
  Path,
  Defs,
  LinearGradient,
  Stop,
  ClipPath,
} from "react-native-svg"
const HomeDesignSvg = (props) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)" opacity={0.2}>
      <Path
        fill="url(#b)"
        d="M0 0c.941 0 5.285 6.759 5.96 7.54a139.558 139.558 0 0 0 17.873 17.287c8.589 6.953 18.32 13.501 28.615 17.625 10.742 4.304 22.158 8.342 30.132 17.162C90.37 68.228 94.748 79.572 96.67 90.9c1.572 9.252 2.547 17.24 7.196 25.819 6.166 11.379 15.687 20.303 26.261 27.536 8.082 5.53 17.449 9.274 24.791 15.869 11.91 10.697 10.493 29.408 21.251 41.339C177.719 203.174 191 212.133 191 213V0H0Z"
      />
      <Path
        fill="url(#c)"
        d="M25.363 0c.356 6.931 3.128 14.027 7.858 19.12 4.705 5.06 11.146 7.765 17.904 8.675 17.702 2.38 32.654-.509 45.445 15.144 7.012 8.584 10.204 18.979 11.605 29.788 1.199 9.235-.494 18.603 1.388 27.769 2.062 10.041 9.456 18.124 18.471 22.567 14.943 7.367 31.764.858 45.909 12.422 10.565 8.644 15.639 21.804 17.057 35.111V0"
      />
      <Path
        fill="url(#d)"
        d="M45.544 0c-.322 0 .683 8.42.769 8.898 1.13 6.306 3.428 12.552 7.429 17.612 15.755 19.936 42.493 4.537 62.029 16.567 6.832 4.206 12.37 10.473 15.816 17.724 3.837 8.065 3.403 17.266 6.402 25.672 1.955 5.483 4.726 10.75 8.284 15.356 10.797 13.979 27.678 18.62 44.727 16.209V0H45.544Z"
      />
      <Path
        fill="url(#e)"
        d="M70.253 0c.31 0 4.177 7.82 4.559 8.394 3.755 5.65 8.18 10.472 13.508 14.635 11.477 8.967 25.002 15.303 39.245 18.31 9.418 1.988 19.653 2.769 27.215 8.743 6.99 5.52 10.286 14.45 12.58 23.068 4.121 15.476 8.202 29.886 23.64 37.538V0H70.253Z"
      />
      <Path
        fill="url(#f)"
        d="M115.148 0c-3.055 0-1.336 16.21-.734 17.715 9.577 23.896 45.642.612 61.857 14 4.391 3.628 6.883 9.197 7.7 14.843.816 5.646.103 11.404-1.01 17.003-2.11 10.61-2.977 24.392 8.039 30.784V0h-75.852Z"
      />
    </G>
    <Defs>
      <LinearGradient
        id="b"
        x1={22}
        x2={201.054}
        y1={137}
        y2={-14.345}
        gradientUnits="userSpaceOnUse"
      >
        <Stop offset={0.316} stopColor="#fff" />
        <Stop offset={0.546} stopColor="#B70980" />
        <Stop offset={0.628} stopColor="#831175" />
        <Stop offset={0.702} stopColor="#5B186D" />
        <Stop offset={0.8} stopColor="#3D1D67" />
        <Stop offset={0.89} stopColor="#2C2063" />
        <Stop offset={1} stopColor="#262262" />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={73.867}
        x2={185.006}
        y1={134.196}
        y2={-22.958}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#EC008C" />
        <Stop offset={0.18} stopColor="#B70980" />
        <Stop offset={0.38} stopColor="#831175" />
        <Stop offset={0.57} stopColor="#5B186D" />
        <Stop offset={0.74} stopColor="#3D1D67" />
        <Stop offset={0.89} stopColor="#2C2063" />
        <Stop offset={1} stopColor="#262262" />
      </LinearGradient>
      <LinearGradient
        id="d"
        x1={89.068}
        x2={177.515}
        y1={100.63}
        y2={-24.435}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#EC008C" />
        <Stop offset={0.18} stopColor="#B70980" />
        <Stop offset={0.38} stopColor="#831175" />
        <Stop offset={0.57} stopColor="#5B186D" />
        <Stop offset={0.74} stopColor="#3D1D67" />
        <Stop offset={0.89} stopColor="#2C2063" />
        <Stop offset={1} stopColor="#262262" />
      </LinearGradient>
      <LinearGradient
        id="e"
        x1={102.632}
        x2={194.209}
        y1={104.106}
        y2={-54.16}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#EC008C" />
        <Stop offset={0.18} stopColor="#B70980" />
        <Stop offset={0.38} stopColor="#831175" />
        <Stop offset={0.57} stopColor="#5B186D" />
        <Stop offset={0.74} stopColor="#3D1D67" />
        <Stop offset={0.89} stopColor="#2C2063" />
        <Stop offset={1} stopColor="#262262" />
      </LinearGradient>
      <LinearGradient
        id="f"
        x1={136.515}
        x2={214.505}
        y1={75.552}
        y2={-59.236}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#EC008C" />
        <Stop offset={0.18} stopColor="#B70980" />
        <Stop offset={0.38} stopColor="#831175" />
        <Stop offset={0.57} stopColor="#5B186D" />
        <Stop offset={0.74} stopColor="#3D1D67" />
        <Stop offset={0.89} stopColor="#2C2063" />
        <Stop offset={1} stopColor="#262262" />
      </LinearGradient>
      <ClipPath id="a">
        <Path fill="#fff" d="M191 0v213H0V0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default HomeDesignSvg
