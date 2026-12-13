import { useState } from "react";

interface DescriptiveTDProps {
  title: string;
  description: string;
}

function DescriptiveTD({ title, description }: DescriptiveTDProps) {
  const [isHovered, setIsHovered] = useState(false);

  if (description) {
    return (
      <td
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <p style={{ textDecoration: "underline" }}>{title}</p>
        <p>
          <em>{isHovered ? description : ""}</em>
        </p>
        <p id="descriptionPrint" style={{display: "none"}}>
            <em>{description}</em>
        </p>
      </td>
    );
  } else {
    return (
      <td>
        <p>{title}</p>
      </td>
    );
  }
}

export default DescriptiveTD;
