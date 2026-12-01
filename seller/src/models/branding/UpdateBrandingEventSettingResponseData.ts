import { exists, mapValues } from '../../runtime.ts';
import {
  PathMessage,
  PathMessageFromJSON,
  PathMessageFromJSONTyped,
  PathMessageToJSON,
} from '../common/PathMessage.ts';

export interface UpdateBrandingEventSettingResponseData {
  problems: Array<PathMessage>;
}

export function UpdateBrandingEventSettingResponseDataFromJSON(json: any): UpdateBrandingEventSettingResponseData {
  return UpdateBrandingEventSettingResponseDataFromJSONTyped(json, false);
}

export function UpdateBrandingEventSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingEventSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'problems': ((json['problems'] as Array<any>).map(PathMessageFromJSON)),
  };
}

export function UpdateBrandingEventSettingResponseDataToJSON(value?: UpdateBrandingEventSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'problems': ((value.problems as Array<any>).map(PathMessageToJSON)),
  };
}

