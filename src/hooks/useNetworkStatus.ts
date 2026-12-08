// Tells screens and the offline banner whether the device has a connection.
import { useNetInfo } from "@react-native-community/netinfo";

export function useNetworkStatus() {
  const { isConnected, isInternetReachable } = useNetInfo();

  // Both values are null while NetInfo is still checking. Treat that as
  // online so the banner doesn't flash on every app launch.
  const isOffline = isConnected === false || isInternetReachable === false;

  return { isOffline };
}
