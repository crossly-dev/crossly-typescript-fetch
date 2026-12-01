import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateStallBookingRequestAwning,
  UpdateStallBookingRequestAwningFromJSON,
  UpdateStallBookingRequestAwningFromJSONTyped,
  UpdateStallBookingRequestAwningToJSON,
} from './UpdateStallBookingRequestAwning.ts';
import {
  UpdateStallBookingRequestBooth,
  UpdateStallBookingRequestBoothFromJSON,
  UpdateStallBookingRequestBoothFromJSONTyped,
  UpdateStallBookingRequestBoothToJSON,
} from './UpdateStallBookingRequestBooth.ts';

export interface UpdateStallBookingRequest {
  listingIds?: Array<string>;
  awning?: UpdateStallBookingRequestAwning;
  booth?: UpdateStallBookingRequestBooth | null;
  sign?: string | null;
  attendant?: boolean;
}

export function UpdateStallBookingRequestFromJSON(json: any): UpdateStallBookingRequest {
  return UpdateStallBookingRequestFromJSONTyped(json, false);
}

export function UpdateStallBookingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStallBookingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'awning': !exists(json, 'awning') ? undefined : UpdateStallBookingRequestAwningFromJSON(json['awning']),
    'booth': !exists(json, 'booth') ? undefined : UpdateStallBookingRequestBoothFromJSON(json['booth']),
    'sign': !exists(json, 'sign') ? undefined : json['sign'],
    'attendant': !exists(json, 'attendant') ? undefined : json['attendant'],
  };
}

export function UpdateStallBookingRequestToJSON(value?: UpdateStallBookingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'awning': UpdateStallBookingRequestAwningToJSON(value.awning),
    'booth': UpdateStallBookingRequestBoothToJSON(value.booth),
    'sign': value.sign,
    'attendant': value.attendant,
  };
}

