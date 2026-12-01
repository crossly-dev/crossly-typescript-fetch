import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingEventMessageRequest {
  body: string;
  audience?: CreateBrandingEventMessageRequestAudienceEnum;
}

export enum CreateBrandingEventMessageRequestAudienceEnum {
  All = 'all',
  Going = 'going',
  Ticketed = 'ticketed'
}

export function CreateBrandingEventMessageRequestFromJSON(json: any): CreateBrandingEventMessageRequest {
  return CreateBrandingEventMessageRequestFromJSONTyped(json, false);
}

export function CreateBrandingEventMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventMessageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
    'audience': !exists(json, 'audience') ? undefined : json['audience'],
  };
}

export function CreateBrandingEventMessageRequestToJSON(value?: CreateBrandingEventMessageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
    'audience': value.audience,
  };
}

