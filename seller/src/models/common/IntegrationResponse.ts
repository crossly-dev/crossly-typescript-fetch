import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceGalleryTrailerUrlRequest,
  UpdateWorldExperienceGalleryTrailerUrlRequestFromJSON,
  UpdateWorldExperienceGalleryTrailerUrlRequestFromJSONTyped,
  UpdateWorldExperienceGalleryTrailerUrlRequestToJSON,
} from '../world/UpdateWorldExperienceGalleryTrailerUrlRequest.ts';

export interface IntegrationResponse {
  data: UpdateWorldExperienceGalleryTrailerUrlRequest;
}

export function IntegrationResponseFromJSON(json: any): IntegrationResponse {
  return IntegrationResponseFromJSONTyped(json, false);
}

export function IntegrationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldExperienceGalleryTrailerUrlRequestFromJSON(json['data']),
  };
}

export function IntegrationResponseToJSON(value?: IntegrationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldExperienceGalleryTrailerUrlRequestToJSON(value.data),
  };
}

