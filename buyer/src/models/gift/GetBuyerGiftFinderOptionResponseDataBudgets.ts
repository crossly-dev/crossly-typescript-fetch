import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerGiftFinderOptionResponseDataBudgets {
  key: string;
  label: string;
}

export function GetBuyerGiftFinderOptionResponseDataBudgetsFromJSON(json: any): GetBuyerGiftFinderOptionResponseDataBudgets {
  return GetBuyerGiftFinderOptionResponseDataBudgetsFromJSONTyped(json, false);
}

export function GetBuyerGiftFinderOptionResponseDataBudgetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGiftFinderOptionResponseDataBudgets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
  };
}

export function GetBuyerGiftFinderOptionResponseDataBudgetsToJSON(value?: GetBuyerGiftFinderOptionResponseDataBudgets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
  };
}

