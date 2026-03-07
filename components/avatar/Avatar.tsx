import { Image, StyleSheet } from 'react-native';

export default function Avatar({ avatarImageURL }: { avatarImageURL: string }) {
  return <Image source={{ uri: `${avatarImageURL}` }} style={styles.avatar} />;
}

const styles = StyleSheet.create({
  avatar: {
    width: 120,
    height: 120,
  },
});
