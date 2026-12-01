import { exists, mapValues } from '../../runtime.ts';
export interface CreateStallBookResponseBookingBooth {
  canopy?: string | null;
  /**
   * A PREMIUM awning pattern; `plain` (free) defers to the booking's awning pattern.
   */
  pattern?: string | null;
  lights?: string | null;
  counter?: string | null;
  /**
   * An interactive piece's model key (interactivePieceFor), standing beside the cart.
   */
  piece?: string | null;
  /**
   * The sign's paint (STALL_SIGN_PAINTS): its board and its letters. Free.
   */
  paint?: string | null;
  /**
   * The sign's typeface (sign-lettering.ts SIGN_FONTS): the letters are built in it. Free.
   */
  font?: string | null;
  /**
   * The booth's lighting preset (STALL_MOODS): a light under the canopy on the counter. Free.
   */
  mood?: string | null;
}

export function CreateStallBookResponseBookingBoothFromJSON(json: any): CreateStallBookResponseBookingBooth {
  return CreateStallBookResponseBookingBoothFromJSONTyped(json, false);
}

export function CreateStallBookResponseBookingBoothFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookResponseBookingBooth {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'canopy': !exists(json, 'canopy') ? undefined : json['canopy'],
    'pattern': !exists(json, 'pattern') ? undefined : json['pattern'],
    'lights': !exists(json, 'lights') ? undefined : json['lights'],
    'counter': !exists(json, 'counter') ? undefined : json['counter'],
    'piece': !exists(json, 'piece') ? undefined : json['piece'],
    'paint': !exists(json, 'paint') ? undefined : json['paint'],
    'font': !exists(json, 'font') ? undefined : json['font'],
    'mood': !exists(json, 'mood') ? undefined : json['mood'],
  };
}

export function CreateStallBookResponseBookingBoothToJSON(value?: CreateStallBookResponseBookingBooth | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'canopy': value.canopy,
    'pattern': value.pattern,
    'lights': value.lights,
    'counter': value.counter,
    'piece': value.piece,
    'paint': value.paint,
    'font': value.font,
    'mood': value.mood,
  };
}

