import { exists, mapValues } from '../../runtime.ts';
/**
 * treated.per ÷ untreated.per (null when the untreated rate is 0 or there is nothing to compare).
 */
export interface GetAutomationActivityOutcomeResponseDataLift {
  likes?: number | null;
  offers?: number | null;
  sales?: number | null;
}

export function GetAutomationActivityOutcomeResponseDataLiftFromJSON(json: any): GetAutomationActivityOutcomeResponseDataLift {
  return GetAutomationActivityOutcomeResponseDataLiftFromJSONTyped(json, false);
}

export function GetAutomationActivityOutcomeResponseDataLiftFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityOutcomeResponseDataLift {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'likes': !exists(json, 'likes') ? undefined : json['likes'],
    'offers': !exists(json, 'offers') ? undefined : json['offers'],
    'sales': !exists(json, 'sales') ? undefined : json['sales'],
  };
}

export function GetAutomationActivityOutcomeResponseDataLiftToJSON(value?: GetAutomationActivityOutcomeResponseDataLift | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'likes': value.likes,
    'offers': value.offers,
    'sales': value.sales,
  };
}

