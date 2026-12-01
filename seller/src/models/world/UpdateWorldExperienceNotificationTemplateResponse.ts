import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceNotificationTemplatesItem,
  ListWorldExperienceNotificationTemplatesItemFromJSON,
  ListWorldExperienceNotificationTemplatesItemFromJSONTyped,
  ListWorldExperienceNotificationTemplatesItemToJSON,
} from './ListWorldExperienceNotificationTemplatesItem.ts';

export interface UpdateWorldExperienceNotificationTemplateResponse {
  data: ListWorldExperienceNotificationTemplatesItem;
}

export function UpdateWorldExperienceNotificationTemplateResponseFromJSON(json: any): UpdateWorldExperienceNotificationTemplateResponse {
  return UpdateWorldExperienceNotificationTemplateResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperienceNotificationTemplateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceNotificationTemplateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperienceNotificationTemplatesItemFromJSON(json['data']),
  };
}

export function UpdateWorldExperienceNotificationTemplateResponseToJSON(value?: UpdateWorldExperienceNotificationTemplateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperienceNotificationTemplatesItemToJSON(value.data),
  };
}

