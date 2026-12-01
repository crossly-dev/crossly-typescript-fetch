import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingEventMessageResponseData {
  recipients: number;
}

export function CreateBrandingEventMessageResponseDataFromJSON(json: any): CreateBrandingEventMessageResponseData {
  return CreateBrandingEventMessageResponseDataFromJSONTyped(json, false);
}

export function CreateBrandingEventMessageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventMessageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recipients': json['recipients'],
  };
}

export function CreateBrandingEventMessageResponseDataToJSON(value?: CreateBrandingEventMessageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recipients': value.recipients,
  };
}

