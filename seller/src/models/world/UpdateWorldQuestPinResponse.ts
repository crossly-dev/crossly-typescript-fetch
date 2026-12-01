import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldQuestPinResponseData,
  UpdateWorldQuestPinResponseDataFromJSON,
  UpdateWorldQuestPinResponseDataFromJSONTyped,
  UpdateWorldQuestPinResponseDataToJSON,
} from './UpdateWorldQuestPinResponseData.ts';

export interface UpdateWorldQuestPinResponse {
  data: UpdateWorldQuestPinResponseData;
}

export function UpdateWorldQuestPinResponseFromJSON(json: any): UpdateWorldQuestPinResponse {
  return UpdateWorldQuestPinResponseFromJSONTyped(json, false);
}

export function UpdateWorldQuestPinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldQuestPinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldQuestPinResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldQuestPinResponseToJSON(value?: UpdateWorldQuestPinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldQuestPinResponseDataToJSON(value.data),
  };
}

