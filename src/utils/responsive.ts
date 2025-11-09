// src/utils/responsive.ts
import { Dimensions, PixelRatio } from 'react-native';

const BASE_WIDTH = 375;  // design width baseline
const BASE_HEIGHT = 812; // design height baseline

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const scaleWidth = SCREEN_WIDTH / BASE_WIDTH;
const scaleHeight = SCREEN_HEIGHT / BASE_HEIGHT;
const scale = Math.min(scaleWidth, scaleHeight);

/**
 * Helper to scale sizes for responsiveness
 */
function scaleSize(size: number, scaleFactor: number) {
  return Math.round(PixelRatio.roundToNearestPixel(size * scaleFactor));
}

export const useResponsive = {
  width: (size: number) => size * scaleWidth,

  height: (size: number) => size * scaleHeight,

  fontSize: (size: number) => scaleSize(size, scale),

  /**
   * For icon/image sizes which often are square,
   * choose smaller scale between width and height
   */
  iconSize: (size: number) => scaleSize(size, scale),

  /**
   * Border radius should scale but without getting too large on big screens.
   * Use min to clamp at original size or scaled.
   */
  borderRadius: (size: number) => {
    const scaled = size * scale;
    return scaled > size ? size : Math.round(scaled);
  },

  /**
   * Padding and margin scale similarly but you could clamp min
   */
  padding: (size: number) => scaleSize(size, scale),

  margin: (size: number) => scaleSize(size, scale),

  gap: (size: number) => scaleSize(size, scale),
};
