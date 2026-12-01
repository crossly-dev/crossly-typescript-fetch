import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioSnapshotResponseData,
  GetWorldExperiencePlaceStudioSnapshotResponseDataFromJSON,
  GetWorldExperiencePlaceStudioSnapshotResponseDataFromJSONTyped,
  GetWorldExperiencePlaceStudioSnapshotResponseDataToJSON,
} from './GetWorldExperiencePlaceStudioSnapshotResponseData.ts';

export interface GetWorldExperiencePlaceStudioSnapshotResponse {
  data: GetWorldExperiencePlaceStudioSnapshotResponseData;
}

export function GetWorldExperiencePlaceStudioSnapshotResponseFromJSON(json: any): GetWorldExperiencePlaceStudioSnapshotResponse {
  return GetWorldExperiencePlaceStudioSnapshotResponseFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioSnapshotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioSnapshotResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioSnapshotResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperiencePlaceStudioSnapshotResponseToJSON(value?: GetWorldExperiencePlaceStudioSnapshotResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioSnapshotResponseDataToJSON(value.data),
  };
}

