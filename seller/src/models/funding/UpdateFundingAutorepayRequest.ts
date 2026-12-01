import { exists, mapValues } from '../../runtime.ts';
export interface UpdateFundingAutorepayRequest {
  pct: number;
}

export function UpdateFundingAutorepayRequestFromJSON(json: any): UpdateFundingAutorepayRequest {
  return UpdateFundingAutorepayRequestFromJSONTyped(json, false);
}

export function UpdateFundingAutorepayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingAutorepayRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pct': json['pct'],
  };
}

export function UpdateFundingAutorepayRequestToJSON(value?: UpdateFundingAutorepayRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pct': value.pct,
  };
}

