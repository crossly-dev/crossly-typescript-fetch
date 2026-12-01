import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerHomeLayoutRequest {
  layout: Array<any>;
}

export function UpdateBuyerHomeLayoutRequestFromJSON(json: any): UpdateBuyerHomeLayoutRequest {
  return UpdateBuyerHomeLayoutRequestFromJSONTyped(json, false);
}

export function UpdateBuyerHomeLayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomeLayoutRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'layout': json['layout'],
  };
}

export function UpdateBuyerHomeLayoutRequestToJSON(value?: UpdateBuyerHomeLayoutRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'layout': value.layout,
  };
}

