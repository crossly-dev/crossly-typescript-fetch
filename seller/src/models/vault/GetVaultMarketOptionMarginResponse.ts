import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionMarginResponse {
  venue: string;
  label: string;
  margin: any | null;
  last?: any | null;
}

export function GetVaultMarketOptionMarginResponseFromJSON(json: any): GetVaultMarketOptionMarginResponse {
  return GetVaultMarketOptionMarginResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOptionMarginResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionMarginResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'venue': json['venue'],
    'label': json['label'],
    'margin': json['margin'],
    'last': !exists(json, 'last') ? undefined : json['last'],
  };
}

export function GetVaultMarketOptionMarginResponseToJSON(value?: GetVaultMarketOptionMarginResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'venue': value.venue,
    'label': value.label,
    'margin': value.margin,
    'last': value.last,
  };
}

