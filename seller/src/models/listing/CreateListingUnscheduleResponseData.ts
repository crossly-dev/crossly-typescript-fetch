import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingUnscheduleResponseData {
  listingId: string;
  /**
   * Bookings cleared (0 when there was nothing booked).
   */
  cleared: number;
  message: string;
}

export function CreateListingUnscheduleResponseDataFromJSON(json: any): CreateListingUnscheduleResponseData {
  return CreateListingUnscheduleResponseDataFromJSONTyped(json, false);
}

export function CreateListingUnscheduleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingUnscheduleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'cleared': json['cleared'],
    'message': json['message'],
  };
}

export function CreateListingUnscheduleResponseDataToJSON(value?: CreateListingUnscheduleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'cleared': value.cleared,
    'message': value.message,
  };
}

