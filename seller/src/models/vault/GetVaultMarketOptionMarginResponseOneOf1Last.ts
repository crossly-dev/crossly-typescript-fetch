import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionMarginResponseOneOf1Last {
  state: string;
  equityCents: number;
  requirementCents: number;
  callDeadline?: string | null;
  at: string;
}

export function GetVaultMarketOptionMarginResponseOneOf1LastFromJSON(json: any): GetVaultMarketOptionMarginResponseOneOf1Last {
  return GetVaultMarketOptionMarginResponseOneOf1LastFromJSONTyped(json, false);
}

export function GetVaultMarketOptionMarginResponseOneOf1LastFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionMarginResponseOneOf1Last {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'state': json['state'],
    'equityCents': json['equityCents'],
    'requirementCents': json['requirementCents'],
    'callDeadline': !exists(json, 'callDeadline') ? undefined : json['callDeadline'],
    'at': json['at'],
  };
}

export function GetVaultMarketOptionMarginResponseOneOf1LastToJSON(value?: GetVaultMarketOptionMarginResponseOneOf1Last | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'state': value.state,
    'equityCents': value.equityCents,
    'requirementCents': value.requirementCents,
    'callDeadline': value.callDeadline,
    'at': value.at,
  };
}

