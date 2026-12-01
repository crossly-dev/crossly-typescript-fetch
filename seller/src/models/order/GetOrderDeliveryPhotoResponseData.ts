import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderDeliveryPhotoResponseData {
  orderId: string;
  state: GetOrderDeliveryPhotoResponseDataStateEnum;
  photoUrl?: string | null;
  /**
   * The stored source string (above), or null.
   */
  source?: string | null;
  /**
   * "From UPS", "From Trackified", "From eBay", "Added by you" — null when there is no photo.
   */
  sourceLabel?: string | null;
  /**
   * True when the photo came from a third party (carrier, aggregator, marketplace), not the seller.
   */
  thirdParty: boolean;
  /**
   * Who was asked, for the quiet empty line ("UPS", "Trackified"). Empty when nothing could be asked.
   */
  checked: Array<string>;
}

export enum GetOrderDeliveryPhotoResponseDataStateEnum {
  None = 'none',
  Found = 'found',
  NotDelivered = 'not_delivered'
}

export function GetOrderDeliveryPhotoResponseDataFromJSON(json: any): GetOrderDeliveryPhotoResponseData {
  return GetOrderDeliveryPhotoResponseDataFromJSONTyped(json, false);
}

export function GetOrderDeliveryPhotoResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderDeliveryPhotoResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'state': json['state'],
    'photoUrl': !exists(json, 'photoUrl') ? undefined : json['photoUrl'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'sourceLabel': !exists(json, 'sourceLabel') ? undefined : json['sourceLabel'],
    'thirdParty': json['thirdParty'],
    'checked': json['checked'],
  };
}

export function GetOrderDeliveryPhotoResponseDataToJSON(value?: GetOrderDeliveryPhotoResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'state': value.state,
    'photoUrl': value.photoUrl,
    'source': value.source,
    'sourceLabel': value.sourceLabel,
    'thirdParty': value.thirdParty,
    'checked': value.checked,
  };
}

