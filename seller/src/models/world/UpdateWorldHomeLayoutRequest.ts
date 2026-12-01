import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldHomeLayoutRequest {
  layout: Array<any>;
}

export function UpdateWorldHomeLayoutRequestFromJSON(json: any): UpdateWorldHomeLayoutRequest {
  return UpdateWorldHomeLayoutRequestFromJSONTyped(json, false);
}

export function UpdateWorldHomeLayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldHomeLayoutRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'layout': json['layout'],
  };
}

export function UpdateWorldHomeLayoutRequestToJSON(value?: UpdateWorldHomeLayoutRequest | null): any {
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

