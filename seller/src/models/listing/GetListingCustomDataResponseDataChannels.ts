import { exists, mapValues } from '../../runtime.ts';
export interface GetListingCustomDataResponseDataChannels {
  channelId: string;
  name: string;
  iconColor?: string | null;
  platform: string;
  status?: GetListingCustomDataResponseDataChannelsStatusEnum;
  url?: string | null;
  /**
   * Dollars; null = the listing's own price.
   */
  price?: number | null;
  platformListingId?: string | null;
  soldAt?: string | null;
  updatedAt?: string | null;
}

export enum GetListingCustomDataResponseDataChannelsStatusEnum {
  Listed = 'listed',
  Sold = 'sold',
  Ended = 'ended'
}

export function GetListingCustomDataResponseDataChannelsFromJSON(json: any): GetListingCustomDataResponseDataChannels {
  return GetListingCustomDataResponseDataChannelsFromJSONTyped(json, false);
}

export function GetListingCustomDataResponseDataChannelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCustomDataResponseDataChannels {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'channelId': json['channelId'],
    'name': json['name'],
    'iconColor': !exists(json, 'iconColor') ? undefined : json['iconColor'],
    'platform': json['platform'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'soldAt': !exists(json, 'soldAt') ? undefined : json['soldAt'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetListingCustomDataResponseDataChannelsToJSON(value?: GetListingCustomDataResponseDataChannels | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'channelId': value.channelId,
    'name': value.name,
    'iconColor': value.iconColor,
    'platform': value.platform,
    'status': value.status,
    'url': value.url,
    'price': value.price,
    'platformListingId': value.platformListingId,
    'soldAt': value.soldAt,
    'updatedAt': value.updatedAt,
  };
}

