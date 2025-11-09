declare module 'react-native-vector-icons/Ionicons' {
  import { Icon } from 'react-native-vector-icons/Icon';
  const Ionicons: typeof Icon;
  export default Ionicons;
}

declare module 'react-native-secure-storage' {
  interface Options {
    // Add options you use if any, or keep empty for generic module
  }
  
  export function setItem(key: string, value: string, options?: Options): Promise<void>;
  export function getItem(key: string, options?: Options): Promise<string | null>;
  export function removeItem(key: string, options?: Options): Promise<void>;
  export function clearAll(): Promise<void>;
}
