import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProfileMilestoneCelebrateResponseData,
  CreateProfileMilestoneCelebrateResponseDataFromJSON,
  CreateProfileMilestoneCelebrateResponseDataFromJSONTyped,
  CreateProfileMilestoneCelebrateResponseDataToJSON,
} from './CreateProfileMilestoneCelebrateResponseData.ts';

export interface CreateProfileMilestoneCelebrateResponse {
  data: CreateProfileMilestoneCelebrateResponseData;
}

export function CreateProfileMilestoneCelebrateResponseFromJSON(json: any): CreateProfileMilestoneCelebrateResponse {
  return CreateProfileMilestoneCelebrateResponseFromJSONTyped(json, false);
}

export function CreateProfileMilestoneCelebrateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileMilestoneCelebrateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateProfileMilestoneCelebrateResponseDataFromJSON(json['data']),
  };
}

export function CreateProfileMilestoneCelebrateResponseToJSON(value?: CreateProfileMilestoneCelebrateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateProfileMilestoneCelebrateResponseDataToJSON(value.data),
  };
}

