import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceTestResponseDataJoin,
  CreateWorldExperiencePlaceTestResponseDataJoinFromJSON,
  CreateWorldExperiencePlaceTestResponseDataJoinFromJSONTyped,
  CreateWorldExperiencePlaceTestResponseDataJoinToJSON,
} from './CreateWorldExperiencePlaceTestResponseDataJoin.ts';
import {
  ListWorldExperiencePlaceVersionsItem,
  ListWorldExperiencePlaceVersionsItemFromJSON,
  ListWorldExperiencePlaceVersionsItemFromJSONTyped,
  ListWorldExperiencePlaceVersionsItemToJSON,
} from './ListWorldExperiencePlaceVersionsItem.ts';

export interface CreateWorldExperiencePlaceTestResponseData {
  version: ListWorldExperiencePlaceVersionsItem;
  join: CreateWorldExperiencePlaceTestResponseDataJoin;
}

export function CreateWorldExperiencePlaceTestResponseDataFromJSON(json: any): CreateWorldExperiencePlaceTestResponseData {
  return CreateWorldExperiencePlaceTestResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceTestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceTestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': ListWorldExperiencePlaceVersionsItemFromJSON(json['version']),
    'join': CreateWorldExperiencePlaceTestResponseDataJoinFromJSON(json['join']),
  };
}

export function CreateWorldExperiencePlaceTestResponseDataToJSON(value?: CreateWorldExperiencePlaceTestResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': ListWorldExperiencePlaceVersionsItemToJSON(value.version),
    'join': CreateWorldExperiencePlaceTestResponseDataJoinToJSON(value.join),
  };
}

