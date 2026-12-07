import { Redirect } from 'expo-router';

/** Entry route: the app always opens on the Home screen. */
export default function Index() {
  return <Redirect href="/home" />;
}
