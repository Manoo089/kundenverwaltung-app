import { Button } from "@chakra-ui/react";
import { ColorModeButton } from "@/providers/color-mode";

export default function Home() {
  return (
    <div>
      <Button size="xl">Click me</Button>
      <ColorModeButton />
    </div>
  );
}
