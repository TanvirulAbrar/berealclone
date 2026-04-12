import { Row, Surface } from "@expo/ui/jetpack-compose";
import {
  background,
  clip,
  height,
  width,
} from "@expo/ui/jetpack-compose/modifiers";
interface ColorGridProps {
  onSelect: (color: string) => void;
}

export function SimpleColorGrid({ onSelect }: ColorGridProps) {
  const colors = ["#FF0000", "#00FF00", "#0000FF", "#FFFF00"];

  return (
    <Row verticalAlignment="center" horizontalArrangement={{ spacedBy: 10 }}>
      {colors.map((color) => (
        <Surface
          key={color}
          modifiers={[
            width(40),
            height(40),
            background(color),
            clip("Circle" as any),
          ]}
          onClick={() => onSelect(color)}
        />
      ))}
    </Row>
  );
}
