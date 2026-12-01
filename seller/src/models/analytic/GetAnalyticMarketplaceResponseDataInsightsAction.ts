import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceResponseDataInsightsAction {
  label: string;
  href: string;
}

export function GetAnalyticMarketplaceResponseDataInsightsActionFromJSON(json: any): GetAnalyticMarketplaceResponseDataInsightsAction {
  return GetAnalyticMarketplaceResponseDataInsightsActionFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceResponseDataInsightsActionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponseDataInsightsAction {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'href': json['href'],
  };
}

export function GetAnalyticMarketplaceResponseDataInsightsActionToJSON(value?: GetAnalyticMarketplaceResponseDataInsightsAction | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'href': value.href,
  };
}

