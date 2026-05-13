import Icon from '@react-native-vector-icons/ionicons';
import { Pressable, TextInput, View } from 'react-native';
import { InputTextProps } from './InputText.types';
import { styles } from './InputText.styles';

export const InputText = ({
  label,
  value,
  onInput,
  style,
  showClearButton = false,
  onClear,
}: InputTextProps) => {
  const isClearVisible = showClearButton && value.trim().length > 0;

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, isClearVisible && styles.inputWithClear, style]}
        placeholder={label}
        value={value}
        onChangeText={onInput}
      />

      {isClearVisible ? (
        <Pressable
          style={styles.clearButton}
          onPress={onClear ?? (() => onInput(''))}
          hitSlop={8}
        >
          <Icon name="close-circle" size={20} color="#9AA3B6" />
        </Pressable>
      ) : null}
    </View>
  );
};
