import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorMintingResponseData,
  GetCreatorMintingResponseDataFromJSON,
  GetCreatorMintingResponseDataFromJSONTyped,
  GetCreatorMintingResponseDataToJSON,
} from './GetCreatorMintingResponseData.ts';

export interface GetCreatorMintingResponse {
  data: GetCreatorMintingResponseData;
}

export function GetCreatorMintingResponseFromJSON(json: any): GetCreatorMintingResponse {
  return GetCreatorMintingResponseFromJSONTyped(json, false);
}

export function GetCreatorMintingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorMintingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorMintingResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorMintingResponseToJSON(value?: GetCreatorMintingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorMintingResponseDataToJSON(value.data),
  };
}

