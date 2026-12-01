import { exists, mapValues } from '../../runtime.ts';
export interface UpdateFundingAutorepayResponseData {
  autorepayPct: number;
}

export function UpdateFundingAutorepayResponseDataFromJSON(json: any): UpdateFundingAutorepayResponseData {
  return UpdateFundingAutorepayResponseDataFromJSONTyped(json, false);
}

export function UpdateFundingAutorepayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingAutorepayResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'autorepayPct': json['autorepayPct'],
  };
}

export function UpdateFundingAutorepayResponseDataToJSON(value?: UpdateFundingAutorepayResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'autorepayPct': value.autorepayPct,
  };
}

