import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceStudioPublishRequestDetails,
  CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSON,
  CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSONTyped,
  CreateWorldExperiencePlaceStudioPublishRequestDetailsToJSON,
} from './CreateWorldExperiencePlaceStudioPublishRequestDetails.ts';

export interface CreateWorldExperiencePlaceStudioPublishRequest {
  notes?: string;
  details?: CreateWorldExperiencePlaceStudioPublishRequestDetails;
  ratingAnswers?: { [key: string]: any; };
  access?: CreateWorldExperiencePlaceStudioPublishRequestAccessEnum;
}

export enum CreateWorldExperiencePlaceStudioPublishRequestAccessEnum {
  Private = 'private',
  Unlisted = 'unlisted',
  Public = 'public',
  Friends = 'friends'
}

export function CreateWorldExperiencePlaceStudioPublishRequestFromJSON(json: any): CreateWorldExperiencePlaceStudioPublishRequest {
  return CreateWorldExperiencePlaceStudioPublishRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioPublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPublishRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'details': !exists(json, 'details') ? undefined : CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSON(json['details']),
    'ratingAnswers': !exists(json, 'ratingAnswers') ? undefined : json['ratingAnswers'],
    'access': !exists(json, 'access') ? undefined : json['access'],
  };
}

export function CreateWorldExperiencePlaceStudioPublishRequestToJSON(value?: CreateWorldExperiencePlaceStudioPublishRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'notes': value.notes,
    'details': CreateWorldExperiencePlaceStudioPublishRequestDetailsToJSON(value.details),
    'ratingAnswers': value.ratingAnswers,
    'access': value.access,
  };
}

