import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperiencePlaceCollabOpResponseDataFramesBy {
  userId: string;
  name: string;
}

export function GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSON(json: any): GetWorldExperiencePlaceCollabOpResponseDataFramesBy {
  return GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceCollabOpResponseDataFramesByFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabOpResponseDataFramesBy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
  };
}

export function GetWorldExperiencePlaceCollabOpResponseDataFramesByToJSON(value?: GetWorldExperiencePlaceCollabOpResponseDataFramesBy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
  };
}

