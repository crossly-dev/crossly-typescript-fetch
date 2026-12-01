import { exists, mapValues } from '../../runtime.ts';
export interface CreateEmailProviderRequest {
  provider: string;
  fromEmail: string;
  label?: string;
  fromName?: string | null;
  replyTo?: string | null;
  config?: { [key: string]: any; };
  makeDefault?: boolean;
}

export function CreateEmailProviderRequestFromJSON(json: any): CreateEmailProviderRequest {
  return CreateEmailProviderRequestFromJSONTyped(json, false);
}

export function CreateEmailProviderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': json['provider'],
    'fromEmail': json['fromEmail'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'fromName': !exists(json, 'fromName') ? undefined : json['fromName'],
    'replyTo': !exists(json, 'replyTo') ? undefined : json['replyTo'],
    'config': !exists(json, 'config') ? undefined : json['config'],
    'makeDefault': !exists(json, 'makeDefault') ? undefined : json['makeDefault'],
  };
}

export function CreateEmailProviderRequestToJSON(value?: CreateEmailProviderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provider': value.provider,
    'fromEmail': value.fromEmail,
    'label': value.label,
    'fromName': value.fromName,
    'replyTo': value.replyTo,
    'config': value.config,
    'makeDefault': value.makeDefault,
  };
}

