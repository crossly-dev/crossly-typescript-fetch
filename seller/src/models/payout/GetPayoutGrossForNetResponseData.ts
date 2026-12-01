import { exists, mapValues } from '../../runtime.ts';
import {
  ListPayoutCompareItem,
  ListPayoutCompareItemFromJSON,
  ListPayoutCompareItemFromJSONTyped,
  ListPayoutCompareItemToJSON,
} from './ListPayoutCompareItem.ts';

export interface GetPayoutGrossForNetResponseData {
  grossCents: number;
  estimate: ListPayoutCompareItem;
}

export function GetPayoutGrossForNetResponseDataFromJSON(json: any): GetPayoutGrossForNetResponseData {
  return GetPayoutGrossForNetResponseDataFromJSONTyped(json, false);
}

export function GetPayoutGrossForNetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutGrossForNetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grossCents': json['grossCents'],
    'estimate': ListPayoutCompareItemFromJSON(json['estimate']),
  };
}

export function GetPayoutGrossForNetResponseDataToJSON(value?: GetPayoutGrossForNetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grossCents': value.grossCents,
    'estimate': ListPayoutCompareItemToJSON(value.estimate),
  };
}

