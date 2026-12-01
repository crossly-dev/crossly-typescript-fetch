import { exists, mapValues } from '../../runtime.ts';
export interface CreateBreakSpotHitRequest {
  hits: string;
}

export function CreateBreakSpotHitRequestFromJSON(json: any): CreateBreakSpotHitRequest {
  return CreateBreakSpotHitRequestFromJSONTyped(json, false);
}

export function CreateBreakSpotHitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBreakSpotHitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hits': json['hits'],
  };
}

export function CreateBreakSpotHitRequestToJSON(value?: CreateBreakSpotHitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hits': value.hits,
  };
}

