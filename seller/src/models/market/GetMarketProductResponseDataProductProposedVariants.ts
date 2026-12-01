import { exists, mapValues } from '../../runtime.ts';
export interface GetMarketProductResponseDataProductProposedVariants {
  label: string;
  sortKey?: number | null;
}

export function GetMarketProductResponseDataProductProposedVariantsFromJSON(json: any): GetMarketProductResponseDataProductProposedVariants {
  return GetMarketProductResponseDataProductProposedVariantsFromJSONTyped(json, false);
}

export function GetMarketProductResponseDataProductProposedVariantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponseDataProductProposedVariants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'sortKey': !exists(json, 'sortKey') ? undefined : json['sortKey'],
  };
}

export function GetMarketProductResponseDataProductProposedVariantsToJSON(value?: GetMarketProductResponseDataProductProposedVariants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'sortKey': value.sortKey,
  };
}

