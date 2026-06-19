
import { TextInput, TextInputProps } from "react-native";

interface Props extends TextInputProps{
  className?: string;
}

const ThemesTextInput = ({ className, ...rest }: Props) => {
  
  return (
    <TextInput
      className="py-4 px-3 text-black dark:text-white"
      // El placeholder color no se puede manejar con Tailwind facilmente,
      // lo definimos de forma nativa\
      placeholderTextColor="grey"
      {...rest}
    
    />
  );
};
export default ThemesTextInput