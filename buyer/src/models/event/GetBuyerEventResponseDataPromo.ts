import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerEventResponseDataPromo {
  code: string;
  label: string;
}

export function GetBuyerEventResponseDataPromoFromJSON(json: any): GetBuyerEventResponseDataPromo {
  return GetBuyerEventResponseDataPromoFromJSONTyped(json, false);
}

export function GetBuyerEventResponseDataPromoFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseDataPromo {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'label': json['label'],
  };
}

export function GetBuyerEventResponseDataPromoToJSON(value?: GetBuyerEventResponseDataPromo | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'label': value.label,
  };
}

