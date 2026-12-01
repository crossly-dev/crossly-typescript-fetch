import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldEmoteWheelRequest {
  wheel: Array<string>;
}

export function UpdateWorldEmoteWheelRequestFromJSON(json: any): UpdateWorldEmoteWheelRequest {
  return UpdateWorldEmoteWheelRequestFromJSONTyped(json, false);
}

export function UpdateWorldEmoteWheelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldEmoteWheelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wheel': json['wheel'],
  };
}

export function UpdateWorldEmoteWheelRequestToJSON(value?: UpdateWorldEmoteWheelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wheel': value.wheel,
  };
}

