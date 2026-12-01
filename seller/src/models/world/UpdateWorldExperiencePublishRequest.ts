import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperiencePublishRequestDetails,
  UpdateWorldExperiencePublishRequestDetailsFromJSON,
  UpdateWorldExperiencePublishRequestDetailsFromJSONTyped,
  UpdateWorldExperiencePublishRequestDetailsToJSON,
} from './UpdateWorldExperiencePublishRequestDetails.ts';

export interface UpdateWorldExperiencePublishRequest {
  details?: UpdateWorldExperiencePublishRequestDetails;
  ratingAnswers?: { [key: string]: any; };
  access?: string;
  moneyAcknowledged?: boolean;
}

export function UpdateWorldExperiencePublishRequestFromJSON(json: any): UpdateWorldExperiencePublishRequest {
  return UpdateWorldExperiencePublishRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperiencePublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePublishRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'details': !exists(json, 'details') ? undefined : UpdateWorldExperiencePublishRequestDetailsFromJSON(json['details']),
    'ratingAnswers': !exists(json, 'ratingAnswers') ? undefined : json['ratingAnswers'],
    'access': !exists(json, 'access') ? undefined : json['access'],
    'moneyAcknowledged': !exists(json, 'moneyAcknowledged') ? undefined : json['moneyAcknowledged'],
  };
}

export function UpdateWorldExperiencePublishRequestToJSON(value?: UpdateWorldExperiencePublishRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'details': UpdateWorldExperiencePublishRequestDetailsToJSON(value.details),
    'ratingAnswers': value.ratingAnswers,
    'access': value.access,
    'moneyAcknowledged': value.moneyAcknowledged,
  };
}

