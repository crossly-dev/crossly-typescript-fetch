import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCreationResponseDataSoldInStores,
  GetCreatorCreationResponseDataSoldInStoresFromJSON,
  GetCreatorCreationResponseDataSoldInStoresFromJSONTyped,
  GetCreatorCreationResponseDataSoldInStoresToJSON,
} from './GetCreatorCreationResponseDataSoldInStores.ts';

export interface GetCreatorCreationResponseDataSoldIn {
  stores: Array<GetCreatorCreationResponseDataSoldInStores>;
  worlds: Array<GetCreatorCreationResponseDataSoldInStores>;
  packs: Array<GetCreatorCreationResponseDataSoldInStores>;
  drops: Array<GetCreatorCreationResponseDataSoldInStores>;
  loyaltyPerks: Array<GetCreatorCreationResponseDataSoldInStores>;
}

export function GetCreatorCreationResponseDataSoldInFromJSON(json: any): GetCreatorCreationResponseDataSoldIn {
  return GetCreatorCreationResponseDataSoldInFromJSONTyped(json, false);
}

export function GetCreatorCreationResponseDataSoldInFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataSoldIn {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stores': ((json['stores'] as Array<any>).map(GetCreatorCreationResponseDataSoldInStoresFromJSON)),
    'worlds': ((json['worlds'] as Array<any>).map(GetCreatorCreationResponseDataSoldInStoresFromJSON)),
    'packs': ((json['packs'] as Array<any>).map(GetCreatorCreationResponseDataSoldInStoresFromJSON)),
    'drops': ((json['drops'] as Array<any>).map(GetCreatorCreationResponseDataSoldInStoresFromJSON)),
    'loyaltyPerks': ((json['loyaltyPerks'] as Array<any>).map(GetCreatorCreationResponseDataSoldInStoresFromJSON)),
  };
}

export function GetCreatorCreationResponseDataSoldInToJSON(value?: GetCreatorCreationResponseDataSoldIn | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stores': ((value.stores as Array<any>).map(GetCreatorCreationResponseDataSoldInStoresToJSON)),
    'worlds': ((value.worlds as Array<any>).map(GetCreatorCreationResponseDataSoldInStoresToJSON)),
    'packs': ((value.packs as Array<any>).map(GetCreatorCreationResponseDataSoldInStoresToJSON)),
    'drops': ((value.drops as Array<any>).map(GetCreatorCreationResponseDataSoldInStoresToJSON)),
    'loyaltyPerks': ((value.loyaltyPerks as Array<any>).map(GetCreatorCreationResponseDataSoldInStoresToJSON)),
  };
}

