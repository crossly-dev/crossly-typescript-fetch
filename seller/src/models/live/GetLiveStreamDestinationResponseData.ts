import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveStreamDestinationResponseDataDestinations,
  GetLiveStreamDestinationResponseDataDestinationsFromJSON,
  GetLiveStreamDestinationResponseDataDestinationsFromJSONTyped,
  GetLiveStreamDestinationResponseDataDestinationsToJSON,
} from './GetLiveStreamDestinationResponseDataDestinations.ts';

export interface GetLiveStreamDestinationResponseData {
  streamId: string;
  supported: boolean;
  /**
   * The show page viewers on other platforms are sent to, and the overlay line that says so.
   */
  showUrl: string;
  overlayText: string;
  destinations: Array<GetLiveStreamDestinationResponseDataDestinations>;
}

export function GetLiveStreamDestinationResponseDataFromJSON(json: any): GetLiveStreamDestinationResponseData {
  return GetLiveStreamDestinationResponseDataFromJSONTyped(json, false);
}

export function GetLiveStreamDestinationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamDestinationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'streamId': json['streamId'],
    'supported': json['supported'],
    'showUrl': json['showUrl'],
    'overlayText': json['overlayText'],
    'destinations': ((json['destinations'] as Array<any>).map(GetLiveStreamDestinationResponseDataDestinationsFromJSON)),
  };
}

export function GetLiveStreamDestinationResponseDataToJSON(value?: GetLiveStreamDestinationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'streamId': value.streamId,
    'supported': value.supported,
    'showUrl': value.showUrl,
    'overlayText': value.overlayText,
    'destinations': ((value.destinations as Array<any>).map(GetLiveStreamDestinationResponseDataDestinationsToJSON)),
  };
}

