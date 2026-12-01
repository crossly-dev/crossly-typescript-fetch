import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStoryRequestSlides,
  CreateStoryRequestSlidesFromJSON,
  CreateStoryRequestSlidesFromJSONTyped,
  CreateStoryRequestSlidesToJSON,
} from './CreateStoryRequestSlides.ts';

export interface CreateStoryRequest {
  slides: Array<CreateStoryRequestSlides>;
  audience?: CreateStoryRequestAudienceEnum;
  expiresInHours?: number;
  /**
   * Schedule the run (ISO date-time, up to 30 days ahead); absent = post now.
   */
  publishAt?: string;
}

export enum CreateStoryRequestAudienceEnum {
  Followers = 'followers',
  Everyone = 'everyone'
}

export function CreateStoryRequestFromJSON(json: any): CreateStoryRequest {
  return CreateStoryRequestFromJSONTyped(json, false);
}

export function CreateStoryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slides': ((json['slides'] as Array<any>).map(CreateStoryRequestSlidesFromJSON)),
    'audience': !exists(json, 'audience') ? undefined : json['audience'],
    'expiresInHours': !exists(json, 'expiresInHours') ? undefined : json['expiresInHours'],
    'publishAt': !exists(json, 'publishAt') ? undefined : json['publishAt'],
  };
}

export function CreateStoryRequestToJSON(value?: CreateStoryRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slides': ((value.slides as Array<any>).map(CreateStoryRequestSlidesToJSON)),
    'audience': value.audience,
    'expiresInHours': value.expiresInHours,
    'publishAt': value.publishAt,
  };
}

