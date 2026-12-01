import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3PhygitalResponsePhygital,
  GetWeb3PhygitalResponsePhygitalFromJSON,
  GetWeb3PhygitalResponsePhygitalFromJSONTyped,
  GetWeb3PhygitalResponsePhygitalToJSON,
} from './GetWeb3PhygitalResponsePhygital.ts';

export interface GetWeb3PhygitalResponse {
  phygital?: GetWeb3PhygitalResponsePhygital | null;
}

export function GetWeb3PhygitalResponseFromJSON(json: any): GetWeb3PhygitalResponse {
  return GetWeb3PhygitalResponseFromJSONTyped(json, false);
}

export function GetWeb3PhygitalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3PhygitalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'phygital': !exists(json, 'phygital') ? undefined : GetWeb3PhygitalResponsePhygitalFromJSON(json['phygital']),
  };
}

export function GetWeb3PhygitalResponseToJSON(value?: GetWeb3PhygitalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'phygital': GetWeb3PhygitalResponsePhygitalToJSON(value.phygital),
  };
}

