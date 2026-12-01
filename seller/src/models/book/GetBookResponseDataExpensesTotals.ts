import { exists, mapValues } from '../../runtime.ts';
export interface GetBookResponseDataExpensesTotals {
  category: string;
  label: string;
  scheduleCLine: string;
  cents: number;
  count: number;
}

export function GetBookResponseDataExpensesTotalsFromJSON(json: any): GetBookResponseDataExpensesTotals {
  return GetBookResponseDataExpensesTotalsFromJSONTyped(json, false);
}

export function GetBookResponseDataExpensesTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataExpensesTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'category': json['category'],
    'label': json['label'],
    'scheduleCLine': json['scheduleCLine'],
    'cents': json['cents'],
    'count': json['count'],
  };
}

export function GetBookResponseDataExpensesTotalsToJSON(value?: GetBookResponseDataExpensesTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'category': value.category,
    'label': value.label,
    'scheduleCLine': value.scheduleCLine,
    'cents': value.cents,
    'count': value.count,
  };
}

