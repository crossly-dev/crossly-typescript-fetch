import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalCalendarResponseDataItems {
  platformListingId: string;
  listingId: string;
  slug: string;
  title: string;
  imageUrl: string;
  active: boolean;
  quantity: number;
  blackouts: Array<{ [key: string]: any; }>;
  bookings: Array<{ [key: string]: any; }>;
}

export function GetRentalCalendarResponseDataItemsFromJSON(json: any): GetRentalCalendarResponseDataItems {
  return GetRentalCalendarResponseDataItemsFromJSONTyped(json, false);
}

export function GetRentalCalendarResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalCalendarResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'listingId': json['listingId'],
    'slug': json['slug'],
    'title': json['title'],
    'imageUrl': json['imageUrl'],
    'active': json['active'],
    'quantity': json['quantity'],
    'blackouts': json['blackouts'],
    'bookings': json['bookings'],
  };
}

export function GetRentalCalendarResponseDataItemsToJSON(value?: GetRentalCalendarResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'listingId': value.listingId,
    'slug': value.slug,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'active': value.active,
    'quantity': value.quantity,
    'blackouts': value.blackouts,
    'bookings': value.bookings,
  };
}

