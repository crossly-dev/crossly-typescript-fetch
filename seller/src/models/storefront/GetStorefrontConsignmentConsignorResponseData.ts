import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontConsignmentConsignorAgreementResponseData,
  CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSON,
  CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSONTyped,
  CreateStorefrontConsignmentConsignorAgreementResponseDataToJSON,
} from './CreateStorefrontConsignmentConsignorAgreementResponseData.ts';
import {
  CreateStorefrontConsignmentConsignorPayoutResponseData,
  CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSON,
  CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSONTyped,
  CreateStorefrontConsignmentConsignorPayoutResponseDataToJSON,
} from './CreateStorefrontConsignmentConsignorPayoutResponseData.ts';
import {
  GetStorefrontConsignmentConsignorResponseDataItems,
  GetStorefrontConsignmentConsignorResponseDataItemsFromJSON,
  GetStorefrontConsignmentConsignorResponseDataItemsFromJSONTyped,
  GetStorefrontConsignmentConsignorResponseDataItemsToJSON,
} from './GetStorefrontConsignmentConsignorResponseDataItems.ts';
import {
  ListStorefrontConsignmentConsignorsItem,
  ListStorefrontConsignmentConsignorsItemFromJSON,
  ListStorefrontConsignmentConsignorsItemFromJSONTyped,
  ListStorefrontConsignmentConsignorsItemToJSON,
} from './ListStorefrontConsignmentConsignorsItem.ts';

export interface GetStorefrontConsignmentConsignorResponseData {
  consignor: ListStorefrontConsignmentConsignorsItem;
  agreements: Array<CreateStorefrontConsignmentConsignorAgreementResponseData>;
  items: Array<GetStorefrontConsignmentConsignorResponseDataItems>;
  payouts: Array<CreateStorefrontConsignmentConsignorPayoutResponseData>;
}

export function GetStorefrontConsignmentConsignorResponseDataFromJSON(json: any): GetStorefrontConsignmentConsignorResponseData {
  return GetStorefrontConsignmentConsignorResponseDataFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentConsignorResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'consignor': ListStorefrontConsignmentConsignorsItemFromJSON(json['consignor']),
    'agreements': ((json['agreements'] as Array<any>).map(CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSON)),
    'items': ((json['items'] as Array<any>).map(GetStorefrontConsignmentConsignorResponseDataItemsFromJSON)),
    'payouts': ((json['payouts'] as Array<any>).map(CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSON)),
  };
}

export function GetStorefrontConsignmentConsignorResponseDataToJSON(value?: GetStorefrontConsignmentConsignorResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'consignor': ListStorefrontConsignmentConsignorsItemToJSON(value.consignor),
    'agreements': ((value.agreements as Array<any>).map(CreateStorefrontConsignmentConsignorAgreementResponseDataToJSON)),
    'items': ((value.items as Array<any>).map(GetStorefrontConsignmentConsignorResponseDataItemsToJSON)),
    'payouts': ((value.payouts as Array<any>).map(CreateStorefrontConsignmentConsignorPayoutResponseDataToJSON)),
  };
}

