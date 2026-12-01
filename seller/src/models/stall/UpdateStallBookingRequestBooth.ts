import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStallBookingRequestBooth {
  canopy?: string | null;
  pattern?: string | null;
  lights?: string | null;
  counter?: string | null;
  /**
   * An interactive piece's model key (shared stall-decor.ts isStallPiece); one home_prop copy.
   */
  piece?: string | null;
}

export function UpdateStallBookingRequestBoothFromJSON(json: any): UpdateStallBookingRequestBooth {
  return UpdateStallBookingRequestBoothFromJSONTyped(json, false);
}

export function UpdateStallBookingRequestBoothFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStallBookingRequestBooth {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'canopy': !exists(json, 'canopy') ? undefined : json['canopy'],
    'pattern': !exists(json, 'pattern') ? undefined : json['pattern'],
    'lights': !exists(json, 'lights') ? undefined : json['lights'],
    'counter': !exists(json, 'counter') ? undefined : json['counter'],
    'piece': !exists(json, 'piece') ? undefined : json['piece'],
  };
}

export function UpdateStallBookingRequestBoothToJSON(value?: UpdateStallBookingRequestBooth | null): any {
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
  };
}

