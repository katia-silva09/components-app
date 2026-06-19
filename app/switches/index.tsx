import ThemedCard from "@/presentation/shared/ThemedCard";
import ThemedSwitch from "@/presentation/shared/ThemedSwitch";
import ThemedView from "@/presentation/shared/ThemedView";
import { useState } from "react";

const Switches = () => {
  // 1. Un solo estado para manejar los tres switches
  const [state, setState] = useState({
    isActive: true,
    isHungry: false,
    isHappy: true,
  });

  return (
    <ThemedView margin className="mt-2">
      {/* 2. Nuestro contenedor elegante */}
      <ThemedCard className="w-full" >
        
        {/* 3. Instanciamos nuestros switches personalizados */}
        <ThemedSwitch
          text="Activo"
          value={state.isActive}
          onValueChance={(value) => setState({ ...state, isActive: value })}
          className="mb-2"
        />

        <ThemedSwitch
          text="Hambriento"
          value={state.isHungry}
          onValueChance={(value) => setState({ ...state, isHungry: value })}
          className="mb-4"
        />

        <ThemedSwitch
          text="Contento"
          value={state.isHappy}
          onValueChance={(value) => setState({ ...state, isHappy: value })}
          className="mb-4"
        />
        
      </ThemedCard>
    </ThemedView>
  );
};
export default Switches;