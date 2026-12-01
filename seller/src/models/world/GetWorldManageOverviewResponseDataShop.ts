import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldManageOverviewResponseDataShopAddresses,
  GetWorldManageOverviewResponseDataShopAddressesFromJSON,
  GetWorldManageOverviewResponseDataShopAddressesFromJSONTyped,
  GetWorldManageOverviewResponseDataShopAddressesToJSON,
} from './GetWorldManageOverviewResponseDataShopAddresses.ts';

export interface GetWorldManageOverviewResponseDataShop {
  sceneId: string;
  name: string;
  visibility: string;
  publicSlug?: string | null;
  addresses: Array<GetWorldManageOverviewResponseDataShopAddresses>;
}

export function GetWorldManageOverviewResponseDataShopFromJSON(json: any): GetWorldManageOverviewResponseDataShop {
  return GetWorldManageOverviewResponseDataShopFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataShopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataShop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sceneId': json['sceneId'],
    'name': json['name'],
    'visibility': json['visibility'],
    'publicSlug': !exists(json, 'publicSlug') ? undefined : json['publicSlug'],
    'addresses': ((json['addresses'] as Array<any>).map(GetWorldManageOverviewResponseDataShopAddressesFromJSON)),
  };
}

export function GetWorldManageOverviewResponseDataShopToJSON(value?: GetWorldManageOverviewResponseDataShop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sceneId': value.sceneId,
    'name': value.name,
    'visibility': value.visibility,
    'publicSlug': value.publicSlug,
    'addresses': ((value.addresses as Array<any>).map(GetWorldManageOverviewResponseDataShopAddressesToJSON)),
  };
}

