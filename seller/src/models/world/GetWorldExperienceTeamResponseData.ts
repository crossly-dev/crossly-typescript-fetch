import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceCollaboratorResponseData,
  CreateWorldExperienceCollaboratorResponseDataFromJSON,
  CreateWorldExperienceCollaboratorResponseDataFromJSONTyped,
  CreateWorldExperienceCollaboratorResponseDataToJSON,
} from './CreateWorldExperienceCollaboratorResponseData.ts';
import {
  GetWorldExperienceTeamResponseDataLimit,
  GetWorldExperienceTeamResponseDataLimitFromJSON,
  GetWorldExperienceTeamResponseDataLimitFromJSONTyped,
  GetWorldExperienceTeamResponseDataLimitToJSON,
} from './GetWorldExperienceTeamResponseDataLimit.ts';
import {
  GetWorldExperienceTeamResponseDataYou,
  GetWorldExperienceTeamResponseDataYouFromJSON,
  GetWorldExperienceTeamResponseDataYouFromJSONTyped,
  GetWorldExperienceTeamResponseDataYouToJSON,
} from './GetWorldExperienceTeamResponseDataYou.ts';

export interface GetWorldExperienceTeamResponseData {
  you: GetWorldExperienceTeamResponseDataYou;
  owner: CreateWorldExperienceCollaboratorResponseData;
  collaborators: Array<CreateWorldExperienceCollaboratorResponseData>;
  limit: GetWorldExperienceTeamResponseDataLimit;
}

export function GetWorldExperienceTeamResponseDataFromJSON(json: any): GetWorldExperienceTeamResponseData {
  return GetWorldExperienceTeamResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceTeamResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceTeamResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'you': GetWorldExperienceTeamResponseDataYouFromJSON(json['you']),
    'owner': CreateWorldExperienceCollaboratorResponseDataFromJSON(json['owner']),
    'collaborators': ((json['collaborators'] as Array<any>).map(CreateWorldExperienceCollaboratorResponseDataFromJSON)),
    'limit': GetWorldExperienceTeamResponseDataLimitFromJSON(json['limit']),
  };
}

export function GetWorldExperienceTeamResponseDataToJSON(value?: GetWorldExperienceTeamResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'you': GetWorldExperienceTeamResponseDataYouToJSON(value.you),
    'owner': CreateWorldExperienceCollaboratorResponseDataToJSON(value.owner),
    'collaborators': ((value.collaborators as Array<any>).map(CreateWorldExperienceCollaboratorResponseDataToJSON)),
    'limit': GetWorldExperienceTeamResponseDataLimitToJSON(value.limit),
  };
}

