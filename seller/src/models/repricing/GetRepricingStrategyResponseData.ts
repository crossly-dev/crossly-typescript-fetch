import { exists, mapValues } from '../../runtime.ts';
import {
  GetRepricingStrategyResponseDataCommon,
  GetRepricingStrategyResponseDataCommonFromJSON,
  GetRepricingStrategyResponseDataCommonFromJSONTyped,
  GetRepricingStrategyResponseDataCommonToJSON,
} from './GetRepricingStrategyResponseDataCommon.ts';
import {
  GetRepricingStrategyResponseDataItems,
  GetRepricingStrategyResponseDataItemsFromJSON,
  GetRepricingStrategyResponseDataItemsFromJSONTyped,
  GetRepricingStrategyResponseDataItemsToJSON,
} from './GetRepricingStrategyResponseDataItems.ts';

export interface GetRepricingStrategyResponseData {
  items: Array<GetRepricingStrategyResponseDataItems>;
  common: Array<GetRepricingStrategyResponseDataCommon>;
  checkEveryHours: Array<number>;
  approvalModes: Array<string>;
}

export function GetRepricingStrategyResponseDataFromJSON(json: any): GetRepricingStrategyResponseData {
  return GetRepricingStrategyResponseDataFromJSONTyped(json, false);
}

export function GetRepricingStrategyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRepricingStrategyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(GetRepricingStrategyResponseDataItemsFromJSON)),
    'common': ((json['common'] as Array<any>).map(GetRepricingStrategyResponseDataCommonFromJSON)),
    'checkEveryHours': json['checkEveryHours'],
    'approvalModes': json['approvalModes'],
  };
}

export function GetRepricingStrategyResponseDataToJSON(value?: GetRepricingStrategyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(GetRepricingStrategyResponseDataItemsToJSON)),
    'common': ((value.common as Array<any>).map(GetRepricingStrategyResponseDataCommonToJSON)),
    'checkEveryHours': value.checkEveryHours,
    'approvalModes': value.approvalModes,
  };
}

