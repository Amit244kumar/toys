import type { ToyKind } from "@/helpers/types";
export function ToyIllustration({
  kind,
  className = "",
  title,
}: {
  kind: ToyKind;
  className?: string;
  title?: string;
}) {
  let art;
  switch (kind) {
    case "bear":
      art = (
        <>
          <circle cx="69" cy="40" r="24" fill="#BD855E" />
          <circle cx="151" cy="40" r="24" fill="#BD855E" />
          <circle cx="69" cy="40" r="13" fill="#F0C69D" />
          <circle cx="151" cy="40" r="13" fill="#F0C69D" />
          <ellipse cx="110" cy="146" rx="65" ry="70" fill="#DCA775" />
          <ellipse cx="110" cy="159" rx="38" ry="43" fill="#F3D3AA" />
          <circle cx="55" cy="151" r="23" fill="#CF9768" />
          <circle cx="165" cy="151" r="23" fill="#CF9768" />
          <circle cx="75" cy="204" r="26" fill="#BD855E" />
          <circle cx="147" cy="204" r="26" fill="#BD855E" />
          <circle cx="110" cy="79" r="60" fill="#DFAC7D" />
          <ellipse cx="110" cy="102" rx="30" ry="23" fill="#FAE1BC" />
          <circle cx="87" cy="75" r="5" fill="#424153" />
          <circle cx="133" cy="75" r="5" fill="#424153" />
          <ellipse cx="110" cy="94" rx="8" ry="6" fill="#424153" />
          <path
            d="M100 108Q110 119 121 108"
            fill="none"
            stroke="#424153"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="75" cy="94" r="8" fill="#E9A28B" />
          <circle cx="145" cy="94" r="8" fill="#E9A28B" />
          <path d="M110 136L83 120V151Z M110 136L136 120V151Z" fill="#AC91DB" />
          <circle cx="110" cy="136" r="8" fill="#8E70C2" />
        </>
      );
      break;
    case "blocks":
      art = (
        <>
          <rect x="22" y="138" width="77" height="75" rx="10" fill="#F3BC78" />
          <rect x="104" y="138" width="77" height="75" rx="10" fill="#9ABFB8" />
          <rect x="65" y="57" width="77" height="76" rx="10" fill="#EAA195" />
          <path
            d="M22 138L40 125H115L99 138 M104 138L121 125H196L181 138 M65 57L82 44H157L142 57"
            fill="#FFF"
            opacity=".4"
          />
          <g
            fill="#FFFCF6"
            fontFamily="'Baloo 2', sans-serif"
            fontSize="52"
            fontWeight="800"
            textAnchor="middle"
          >
            <text x="103" y="112">
              A
            </text>
            <text x="60" y="194">
              B
            </text>
            <text x="142" y="194">
              C
            </text>
          </g>
        </>
      );
      break;
    case "car":
      art = (
        <>
          <path
            d="M25 119H53L80 70H143L179 119H198Q208 120 208 135V166H15V133Q15 119 25 119"
            fill="#A698D4"
          />
          <path d="M65 116L87 80H113V116Z M123 80H137L164 116H123Z" fill="#DBF3FA" />
          <rect x="26" y="132" width="24" height="13" rx="5" fill="#FFE2A1" />
          <circle cx="62" cy="166" r="28" fill="#595772" />
          <circle cx="164" cy="166" r="28" fill="#595772" />
          <circle cx="62" cy="166" r="14" fill="#F8F5EC" />
          <circle cx="164" cy="166" r="14" fill="#F8F5EC" />
          <rect x="184" y="137" width="22" height="9" rx="3" fill="#FFE2A1" />
        </>
      );
      break;
    case "stack":
      art = (
        <>
          <rect x="26" y="195" width="170" height="20" rx="10" fill="#C7AB86" />
          <rect x="105" y="38" width="14" height="169" rx="7" fill="#BBA27F" />
          {[
            [35, 165, 152, "#EFA494"],
            [47, 134, 128, "#F5CD7B"],
            [59, 104, 104, "#A1C6B5"],
            [73, 74, 76, "#A2BDDE"],
          ].map(([x, y, w, c]) => (
            <rect key={String(y)} x={x} y={y} width={w} height="28" rx="14" fill={String(c)} />
          ))}
          <circle cx="112" cy="49" r="21" fill="#C3ABE3" />
        </>
      );
      break;
    case "rocket":
      art = (
        <>
          <path d="M110 15Q176 70 149 166H71Q44 70 110 15" fill="#FFFDF6" />
          <path
            d="M110 15Q139 40 148 66H72Q81 39 110 15 M71 124L38 174L75 166 M149 124L182 174L145 166"
            fill="#AE99D5"
          />
          <circle cx="110" cy="95" r="25" fill="#95BDD1" />
          <circle cx="110" cy="95" r="17" fill="#DEF4FC" />
          <path d="M87 173L110 226L134 173" fill="#F6C977" />
        </>
      );
      break;
    case "art":
      art = (
        <>
          {["#EAA18F", "#F3CC80", "#9FC3B1", "#9ABADA", "#BAA1D5"].map((c, i) => (
            <g key={c} transform={`rotate(${i * 7 - 15} 110 180)`}>
              <rect x={45 + i * 28} y="70" width="20" height="133" rx="4" fill={c} />
              <path d={`M${45 + i * 28} 70L${55 + i * 28} 42L${65 + i * 28} 70`} fill="#DCC3A1" />
            </g>
          ))}
        </>
      );
      break;
    case "doll":
      art = (
        <>
          <path d="M57 92Q43 10 111 18Q176 10 165 99" fill="#906C59" />
          <circle cx="110" cy="74" r="48" fill="#F0C9A7" />
          <path d="M67 50Q111 55 122 22L157 55" fill="#906C59" />
          <circle cx="91" cy="73" r="4" fill="#464155" />
          <circle cx="129" cy="73" r="4" fill="#464155" />
          <path d="M102 88Q110 95 119 88" fill="none" stroke="#B5766A" strokeWidth="3" />
          <path d="M81 122L55 199H165L139 122Z" fill="#B7A0DD" />
          <path
            d="M76 131L43 171 M144 131L177 171"
            stroke="#F0C9A7"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path d="M91 200V224 M132 200V224" stroke="#F0C9A7" strokeWidth="16" />
          <rect x="72" y="219" width="35" height="15" rx="7" fill="#6D648D" />
          <rect x="119" y="219" width="35" height="15" rx="7" fill="#6D648D" />
          <circle cx="110" cy="157" r="10" fill="#F8DB88" />
        </>
      );
      break;
    case "music":
      art = (
        <>
          <rect x="33" y="86" width="158" height="104" rx="17" fill="#9CBEB8" />
          <circle cx="76" cy="138" r="29" fill="#FADE97" />
          <circle cx="76" cy="138" r="15" fill="#788E91" />
          <rect x="123" y="110" width="45" height="9" rx="4" fill="#FFF9E9" />
          <rect x="123" y="132" width="45" height="9" rx="4" fill="#FFF9E9" />
          <path d="M71 85L134 38" stroke="#797A90" strokeWidth="6" strokeLinecap="round" />
        </>
      );
      break;
    case "scooter":
      art = (
        <>
          <path
            d="M70 195H160L115 58"
            fill="none"
            stroke="#A38CCF"
            strokeWidth="15"
            strokeLinejoin="round"
          />
          <path d="M90 58H143" stroke="#7D729D" strokeWidth="14" strokeLinecap="round" />
          <circle cx="61" cy="204" r="22" fill="#6D6483" />
          <circle cx="170" cy="204" r="22" fill="#6D6483" />
          <circle cx="61" cy="204" r="10" fill="#FBE5B4" />
          <circle cx="170" cy="204" r="10" fill="#FBE5B4" />
        </>
      );
      break;
    case "game":
      art = (
        <>
          <rect x="31" y="55" width="158" height="155" rx="19" fill="#B5A1D6" />
          <rect x="48" y="72" width="124" height="121" rx="9" fill="#FFFAEF" />
          {[0, 1, 2].flatMap((y) =>
            [0, 1, 2].map((x) => (
              <rect
                key={`${x}${y}`}
                x={55 + x * 37}
                y={79 + y * 36}
                width="30"
                height="29"
                rx="6"
                fill={["#F2C47D", "#AACDBB", "#D0BDE7"][(x + y) % 3]}
              />
            )),
          )}
          <circle cx="69" cy="95" r="7" fill="#FFF" />
          <circle cx="143" cy="166" r="7" fill="#FFF" />
        </>
      );
      break;
    default:
      art = (
        <>
          <circle cx="110" cy="130" r="80" fill="#EEAD97" />
          <path
            d="M30 130H190 M110 50Q50 130 110 210 M110 50Q170 130 110 210"
            fill="none"
            stroke="#FFF1CD"
            strokeWidth="6"
          />
        </>
      );
  }
  return (
    <svg
      viewBox="0 0 220 240"
      className={`toy-illustration ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={!title}
    >
      {title && <title>{title}</title>}
      {art}
    </svg>
  );
}
export function BackgroundStickers() {
  return (
    <div className="background-stickers" aria-hidden="true">
      <div className="sticker-pattern" />
      <ToyIllustration kind="rocket" />
      <ToyIllustration kind="blocks" />
      <ToyIllustration kind="car" />
      <ToyIllustration kind="art" />
      <span>✦</span>
      <span>✧</span>
    </div>
  );
}
