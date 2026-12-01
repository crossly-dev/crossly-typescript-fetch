import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPropertyResponseDataDeeds,
  GetSpatialPropertyResponseDataDeedsFromJSON,
  GetSpatialPropertyResponseDataDeedsFromJSONTyped,
  GetSpatialPropertyResponseDataDeedsToJSON,
} from '../spatial/GetSpatialPropertyResponseDataDeeds.ts';
import {
  GetSpatialPropertyResponseDataTenancies,
  GetSpatialPropertyResponseDataTenanciesFromJSON,
  GetSpatialPropertyResponseDataTenanciesFromJSONTyped,
  GetSpatialPropertyResponseDataTenanciesToJSON,
} from '../spatial/GetSpatialPropertyResponseDataTenancies.ts';
import {
  GetWeb3StoreWalletNftResponseDataProperty,
  GetWeb3StoreWalletNftResponseDataPropertyFromJSON,
  GetWeb3StoreWalletNftResponseDataPropertyFromJSONTyped,
  GetWeb3StoreWalletNftResponseDataPropertyToJSON,
} from './GetWeb3StoreWalletNftResponseDataProperty.ts';
import {
  GetWeb3StoreWalletNftResponseDataReceipts,
  GetWeb3StoreWalletNftResponseDataReceiptsFromJSON,
  GetWeb3StoreWalletNftResponseDataReceiptsFromJSONTyped,
  GetWeb3StoreWalletNftResponseDataReceiptsToJSON,
} from './GetWeb3StoreWalletNftResponseDataReceipts.ts';
import {
  GetWeb3StoreWalletNftResponseDataWallets,
  GetWeb3StoreWalletNftResponseDataWalletsFromJSON,
  GetWeb3StoreWalletNftResponseDataWalletsFromJSONTyped,
  GetWeb3StoreWalletNftResponseDataWalletsToJSON,
} from './GetWeb3StoreWalletNftResponseDataWallets.ts';
import {
  ListSpatialStreetMineItem,
  ListSpatialStreetMineItemFromJSON,
  ListSpatialStreetMineItemFromJSONTyped,
  ListSpatialStreetMineItemToJSON,
} from '../spatial/ListSpatialStreetMineItem.ts';

export interface GetWeb3StoreWalletNftResponseData {
  storefrontId?: string | null;
  wallets: Array<GetWeb3StoreWalletNftResponseDataWallets>;
  property?: GetWeb3StoreWalletNftResponseDataProperty | null;
  receiptsTo?: GetWeb3StoreWalletNftResponseDataProperty | null;
  enabled: boolean;
  deeds: Array<GetSpatialPropertyResponseDataDeeds>;
  tenancies: Array<GetSpatialPropertyResponseDataTenancies>;
  streets: Array<ListSpatialStreetMineItem>;
  receipts: Array<GetWeb3StoreWalletNftResponseDataReceipts>;
}

export function GetWeb3StoreWalletNftResponseDataFromJSON(json: any): GetWeb3StoreWalletNftResponseData {
  return GetWeb3StoreWalletNftResponseDataFromJSONTyped(json, false);
}

export function GetWeb3StoreWalletNftResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StoreWalletNftResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'wallets': ((json['wallets'] as Array<any>).map(GetWeb3StoreWalletNftResponseDataWalletsFromJSON)),
    'property': !exists(json, 'property') ? undefined : GetWeb3StoreWalletNftResponseDataPropertyFromJSON(json['property']),
    'receiptsTo': !exists(json, 'receiptsTo') ? undefined : GetWeb3StoreWalletNftResponseDataPropertyFromJSON(json['receiptsTo']),
    'enabled': json['enabled'],
    'deeds': ((json['deeds'] as Array<any>).map(GetSpatialPropertyResponseDataDeedsFromJSON)),
    'tenancies': ((json['tenancies'] as Array<any>).map(GetSpatialPropertyResponseDataTenanciesFromJSON)),
    'streets': ((json['streets'] as Array<any>).map(ListSpatialStreetMineItemFromJSON)),
    'receipts': ((json['receipts'] as Array<any>).map(GetWeb3StoreWalletNftResponseDataReceiptsFromJSON)),
  };
}

export function GetWeb3StoreWalletNftResponseDataToJSON(value?: GetWeb3StoreWalletNftResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'wallets': ((value.wallets as Array<any>).map(GetWeb3StoreWalletNftResponseDataWalletsToJSON)),
    'property': GetWeb3StoreWalletNftResponseDataPropertyToJSON(value.property),
    'receiptsTo': GetWeb3StoreWalletNftResponseDataPropertyToJSON(value.receiptsTo),
    'enabled': value.enabled,
    'deeds': ((value.deeds as Array<any>).map(GetSpatialPropertyResponseDataDeedsToJSON)),
    'tenancies': ((value.tenancies as Array<any>).map(GetSpatialPropertyResponseDataTenanciesToJSON)),
    'streets': ((value.streets as Array<any>).map(ListSpatialStreetMineItemToJSON)),
    'receipts': ((value.receipts as Array<any>).map(GetWeb3StoreWalletNftResponseDataReceiptsToJSON)),
  };
}

