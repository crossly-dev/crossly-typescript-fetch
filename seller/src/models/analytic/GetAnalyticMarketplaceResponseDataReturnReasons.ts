import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceResponseDataReturnReasons {
  platform: string;
  category?: string | null;
  reason?: string | null;
  returns: number;
}

export function GetAnalyticMarketplaceResponseDataReturnReasonsFromJSON(json: any): GetAnalyticMarketplaceResponseDataReturnReasons {
  return GetAnalyticMarketplaceResponseDataReturnReasonsFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceResponseDataReturnReasonsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponseDataReturnReasons {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'returns': json['returns'],
  };
}

export function GetAnalyticMarketplaceResponseDataReturnReasonsToJSON(value?: GetAnalyticMarketplaceResponseDataReturnReasons | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'category': value.category,
    'reason': value.reason,
    'returns': value.returns,
  };
}

