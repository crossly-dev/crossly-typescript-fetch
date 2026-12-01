import { exists, mapValues } from '../../runtime.ts';
export interface GetBookResponseDataPnlIncome {
  key: string;
  label: string;
  scheduleCLine?: string | null;
  cents: number;
  drill?: { [key: string]: any; } | null;
}

export function GetBookResponseDataPnlIncomeFromJSON(json: any): GetBookResponseDataPnlIncome {
  return GetBookResponseDataPnlIncomeFromJSONTyped(json, false);
}

export function GetBookResponseDataPnlIncomeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataPnlIncome {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'scheduleCLine': !exists(json, 'scheduleCLine') ? undefined : json['scheduleCLine'],
    'cents': json['cents'],
    'drill': !exists(json, 'drill') ? undefined : json['drill'],
  };
}

export function GetBookResponseDataPnlIncomeToJSON(value?: GetBookResponseDataPnlIncome | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'scheduleCLine': value.scheduleCLine,
    'cents': value.cents,
    'drill': value.drill,
  };
}

