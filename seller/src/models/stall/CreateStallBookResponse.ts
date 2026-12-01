import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStallBookResponseBooking,
  CreateStallBookResponseBookingFromJSON,
  CreateStallBookResponseBookingFromJSONTyped,
  CreateStallBookResponseBookingToJSON,
} from './CreateStallBookResponseBooking.ts';

export interface CreateStallBookResponse {
  booking: CreateStallBookResponseBooking;
}

export function CreateStallBookResponseFromJSON(json: any): CreateStallBookResponse {
  return CreateStallBookResponseFromJSONTyped(json, false);
}

export function CreateStallBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'booking': CreateStallBookResponseBookingFromJSON(json['booking']),
  };
}

export function CreateStallBookResponseToJSON(value?: CreateStallBookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'booking': CreateStallBookResponseBookingToJSON(value.booking),
  };
}

