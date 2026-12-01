import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketingFlowsItemAutoCode {
  enabled: boolean;
  percentOff: number;
}

export function ListMarketingFlowsItemAutoCodeFromJSON(json: any): ListMarketingFlowsItemAutoCode {
  return ListMarketingFlowsItemAutoCodeFromJSONTyped(json, false);
}

export function ListMarketingFlowsItemAutoCodeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingFlowsItemAutoCode {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'percentOff': json['percentOff'],
  };
}

export function ListMarketingFlowsItemAutoCodeToJSON(value?: ListMarketingFlowsItemAutoCode | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'percentOff': value.percentOff,
  };
}

