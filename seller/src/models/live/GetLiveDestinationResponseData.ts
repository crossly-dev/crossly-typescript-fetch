import { exists, mapValues } from '../../runtime.ts';
import {
  LiveDestinationResponseData,
  LiveDestinationResponseDataFromJSON,
  LiveDestinationResponseDataFromJSONTyped,
  LiveDestinationResponseDataToJSON,
} from '../common/LiveDestinationResponseData.ts';

export interface GetLiveDestinationResponseData {
  storefrontId?: string | null;
  /**
   * false: this deployment's video provider cannot re-broadcast (the destinations still save).
   */
  supported: boolean;
  destinations: Array<LiveDestinationResponseData>;
}

export function GetLiveDestinationResponseDataFromJSON(json: any): GetLiveDestinationResponseData {
  return GetLiveDestinationResponseDataFromJSONTyped(json, false);
}

export function GetLiveDestinationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveDestinationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'supported': json['supported'],
    'destinations': ((json['destinations'] as Array<any>).map(LiveDestinationResponseDataFromJSON)),
  };
}

export function GetLiveDestinationResponseDataToJSON(value?: GetLiveDestinationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'supported': value.supported,
    'destinations': ((value.destinations as Array<any>).map(LiveDestinationResponseDataToJSON)),
  };
}

