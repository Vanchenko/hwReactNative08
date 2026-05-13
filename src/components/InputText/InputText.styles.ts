import { StyleSheet, Platform } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    color: Platform.select({android: 'black', ios: undefined}),
    fontFamily: 'montserrat',
    fontSize: 16,
    borderWidth: 2,
    borderRadius: 48,
    width: '100%',
    paddingLeft: 25,
  },
  inputWithClear: {
    paddingRight: 48,
  },
  clearButton: {
    position: 'absolute',
    right: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
