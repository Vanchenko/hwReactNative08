import { Pressable, Text, View } from 'react-native';
import { ErrorMessageProps } from './ErrorMessage.types';
import { styles } from './ErrorMessage.styles';

export const ErrorMessage = ({
  message,
  actionLabel,
  onAction,
  containerStyle,
  messageStyle,
}: ErrorMessageProps) => (
  <View style={[styles.container, containerStyle]}>
    <Text style={[styles.message, messageStyle]}>{message}</Text>

    {actionLabel && onAction ? (
      <Pressable style={styles.actionButton} onPress={onAction}>
        <Text style={styles.actionButtonText}>{actionLabel}</Text>
      </Pressable>
    ) : null}
  </View>
);
