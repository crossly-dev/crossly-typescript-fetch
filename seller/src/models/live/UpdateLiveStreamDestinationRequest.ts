import { exists, mapValues } from '../../runtime.ts';
export interface UpdateLiveStreamDestinationRequest {
  destinationIds: Array<string>;
}

export function UpdateLiveStreamDestinationRequestFromJSON(json: any): UpdateLiveStreamDestinationRequest {
  return UpdateLiveStreamDestinationRequestFromJSONTyped(json, false);
}

export function UpdateLiveStreamDestinationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamDestinationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'destinationIds': json['destinationIds'],
  };
}

export function UpdateLiveStreamDestinationRequestToJSON(value?: UpdateLiveStreamDestinationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'destinationIds': value.destinationIds,
  };
}

