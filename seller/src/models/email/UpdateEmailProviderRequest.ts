import { exists, mapValues } from '../../runtime.ts';
export interface UpdateEmailProviderRequest {
  provider?: string;
  label?: string;
  fromEmail?: string;
  fromName?: string | null;
  replyTo?: string | null;
  config?: { [key: string]: any; };
  makeDefault?: boolean;
}

export function UpdateEmailProviderRequestFromJSON(json: any): UpdateEmailProviderRequest {
  return UpdateEmailProviderRequestFromJSONTyped(json, false);
}

export function UpdateEmailProviderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': !exists(json, 'provider') ? undefined : json['provider'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'fromEmail': !exists(json, 'fromEmail') ? undefined : json['fromEmail'],
    'fromName': !exists(json, 'fromName') ? undefined : json['fromName'],
    'replyTo': !exists(json, 'replyTo') ? undefined : json['replyTo'],
    'config': !exists(json, 'config') ? undefined : json['config'],
    'makeDefault': !exists(json, 'makeDefault') ? undefined : json['makeDefault'],
  };
}

export function UpdateEmailProviderRequestToJSON(value?: UpdateEmailProviderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provider': value.provider,
    'label': value.label,
    'fromEmail': value.fromEmail,
    'fromName': value.fromName,
    'replyTo': value.replyTo,
    'config': value.config,
    'makeDefault': value.makeDefault,
  };
}

