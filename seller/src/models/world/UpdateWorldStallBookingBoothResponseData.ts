import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStallBookResponseBookingBooth,
  CreateStallBookResponseBookingBoothFromJSON,
  CreateStallBookResponseBookingBoothFromJSONTyped,
  CreateStallBookResponseBookingBoothToJSON,
} from '../stall/CreateStallBookResponseBookingBooth.ts';

export interface UpdateWorldStallBookingBoothResponseData {
  id: string;
  booth?: CreateStallBookResponseBookingBooth | null;
}

export function UpdateWorldStallBookingBoothResponseDataFromJSON(json: any): UpdateWorldStallBookingBoothResponseData {
  return UpdateWorldStallBookingBoothResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldStallBookingBoothResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldStallBookingBoothResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'booth': !exists(json, 'booth') ? undefined : CreateStallBookResponseBookingBoothFromJSON(json['booth']),
  };
}

export function UpdateWorldStallBookingBoothResponseDataToJSON(value?: UpdateWorldStallBookingBoothResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'booth': CreateStallBookResponseBookingBoothToJSON(value.booth),
  };
}

